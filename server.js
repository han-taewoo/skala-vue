import express from 'express'
import OpenAI from 'openai'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const currentFilePath = fileURLToPath(import.meta.url)
const currentDirectory = path.dirname(currentFilePath)
const distPath = path.join(currentDirectory, 'dist')

const app = express()
const port = process.env.PORT || 3001
const maxMessageLength = 2000

const supportedCities = [
  '서울',
  '인천',
  '수원',
  '성남',
  '춘천',
  '원주',
  '강릉',
  '속초',
  '청주',
  '충주',
  '제천',
  '단양',
  '대전',
  '세종',
  '천안',
  '홍성',
  '전주',
  '익산',
  '군산',
  '정읍',
  '광주',
  '목포',
  '여수',
  '순천',
  '대구',
  '포항',
  '경주',
  '안동',
  '부산',
  '울산',
  '창원',
  '진주',
  '제주',
  '서귀포',
  '성산',
  '애월',
]

const supportedBusinessTypes = [
  '한식',
  '양식',
  '중식',
  '일식',
  '분식',
  '치킨',
  '카페',
  '베이커리',
  '죽',
  '도시락',
  '패스트푸드',
]

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
})

app.use(express.json({ limit: '10kb' }))

app.post('/api/chat', async (request, response) => {
  const { message } = request.body ?? {}

  if (typeof message !== 'string' || message.trim().length === 0) {
    return response.status(400).json({
      message: '질문을 입력해 주세요.',
    })
  }

  const trimmedMessage = message.trim()

  if (trimmedMessage.length > maxMessageLength) {
    return response.status(400).json({
      message: `질문은 ${maxMessageLength}자 이하로 입력해 주세요.`,
    })
  }

  try {
    const result = await openai.responses.create({
      model: process.env.OPENAI_MODEL,
      instructions: `
        당신은 대한민국 요식업 점주를 돕는 장사 전략가 '제갈공명'입니다.
        매장 운영, 재고, 배달, 인력 배치, 고객 응대와 프로모션에 대해
        한국어로 친절하고 구체적인 조언을 제공하세요.
        점주가 오늘 바로 실행할 수 있는 행동을 번호 목록으로 제시하세요.
        질문에 정보가 부족하면 임의로 단정하지 말고 필요한 정보를 질문하세요.
      `,
      input: trimmedMessage,
      max_output_tokens: 500,
    })

    return response.json({
      message: result.output_text,
    })
  } catch (error) {
    console.error('OpenAI API 요청 실패:', error)

    return response.status(500).json({
      message: '답변을 생성하지 못했습니다. 잠시 후 다시 시도해 주세요.',
    })
  }
})

app.post('/api/sales-analysis', async (request, response) => {
  const { region, businessType, deliveryAvailable, weather, analysisTime } =
    request.body ?? {}

  if (!supportedCities.includes(region)) {
    return response.status(400).json({
      message: '지원하지 않는 지역입니다.',
    })
  }

  if (!supportedBusinessTypes.includes(businessType)) {
    return response.status(400).json({
      message: '지원하지 않는 요식업 업종입니다.',
    })
  }

  if (deliveryAvailable !== 'Y' && deliveryAvailable !== 'N') {
    return response.status(400).json({
      message: '배달 서비스 제공 여부를 선택해 주세요.',
    })
  }

  if (
    !weather ||
    typeof weather.status !== 'string' ||
    !Number.isFinite(weather.temperature) ||
    !Number.isFinite(weather.humidity) ||
    !Number.isFinite(weather.windSpeed)
  ) {
    return response.status(400).json({
      message: '날씨 정보가 올바르지 않습니다.',
    })
  }

  if (analysisTime !== 'morning') {
    return response.status(400).json({
      message: '현재는 아침 영업 분석만 지원합니다.',
    })
  }

  const deliveryText = deliveryAvailable === 'Y' ? '배달 제공' : '배달 미제공'

  try {
    const result = await openai.responses.create({
      model: process.env.OPENAI_MODEL,
      instructions: `
        당신은 대한민국 요식업 점주를 돕는 장사 전략가 '제갈공명'입니다.
        점주가 아침 영업 시작 전에 확인할 수 있는 당일 영업 전략을 작성하세요.
        제공된 현재 날씨, 지역, 업종, 배달 여부만 분석에 사용하세요.
        날씨 예보나 실제 매출액을 임의로 만들어내지 마세요.
        예상 매출 증감률은 평상시 날씨의 동일 업종 대비 참고용 추정치로 제시하세요.
        업종과 배달 여부를 반드시 반영하고 오늘 바로 실행할 전략을 3개 제시하세요.

        반드시 다음 형식으로 한국어로 답변하세요.

        예상 매출 증감률: 평상시 대비 +또는-숫자%

        분석 근거:
        1. 첫 번째 근거
        2. 두 번째 근거

        오늘의 영업 전략:
        1. 첫 번째 전략
        2. 두 번째 전략
        3. 세 번째 전략

        주의사항:
        현재 날씨만을 이용한 참고용 추정치이며 실제 매출은 상권과 매장 상황에 따라 달라질 수 있습니다.
      `,
      input: `
        지역: ${region}
        업종: ${businessType}
        배달 서비스: ${deliveryText}
        분석 시점: 아침
        현재 날씨 상태: ${weather.status}
        현재 기온: ${weather.temperature}도
        현재 습도: ${weather.humidity}%
        현재 풍속: ${weather.windSpeed}m/s
      `,
      max_output_tokens: 800,
    })

    return response.json({
      message: result.output_text,
    })
  } catch (error) {
    console.error('매출 분석 요청 실패:', error)

    return response.status(500).json({
      message: '매출 분석 결과를 생성하지 못했습니다. 잠시 후 다시 시도해 주세요.',
    })
  }
})

app.use(express.static(distPath))

app.use((request, response, next) => {
  if (request.method === 'GET' && !request.path.startsWith('/api/')) {
    return response.sendFile(path.join(distPath, 'index.html'))
  }

  next()
})

export default app

if (!process.env.VERCEL) {
  app.listen(port, () => {
    console.log(`OpenAI 서버 실행: http://localhost:${port}`)
  })
}
