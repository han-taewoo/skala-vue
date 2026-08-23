<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useConfigStore } from '@/stores/configStore'
import axios from 'axios'

const route = useRoute()
const router = useRouter()
const configStore = useConfigStore()

const cityData = ref(null)
const businessType = ref('')
const deliveryAvailable = ref('')
const analysisResult = ref('')
const analysisError = ref('')
const isAnalyzing = ref(false)

const businessTypes = [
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

const isFormComplete = computed(() => {
  return businessType.value !== '' && deliveryAvailable.value !== ''
})

const displayTemp = computed(() => {
  if (!cityData.value) {
    return ''
  }

  const rawTemp = cityData.value.temp

  if (configStore.unit === 'fahrenheit') {
    return Math.round((rawTemp * 9) / 5 + 32)
  }

  return rawTemp
})

const handleSalesAnalysis = async () => {
  if (!isFormComplete.value || !cityData.value || isAnalyzing.value) {
    return
  }

  isAnalyzing.value = true
  analysisResult.value = ''
  analysisError.value = ''

  try {
    const response = await axios.post('/api/sales-analysis', {
      region: cityData.value.name,
      businessType: businessType.value,
      deliveryAvailable: deliveryAvailable.value,
      weather: {
        status: cityData.value.status,
        temperature: cityData.value.temp,
        humidity: cityData.value.humidity,
        windSpeed: cityData.value.wind,
      },
      analysisTime: 'morning',
    })

    analysisResult.value = response.data.message
  } catch (error) {
    console.error('매출 분석 요청 실패:', error)
    analysisError.value =
      error.response?.data?.message || '매출 분석 결과를 불러오지 못했습니다.'
  } finally {
    isAnalyzing.value = false
  }
}

watch([businessType, deliveryAvailable], () => {
  analysisResult.value = ''
  analysisError.value = ''
})

onMounted(() => {
  if (route.query.name) {
    cityData.value = {
      region: route.query.region,
      name: route.query.name,
      temp: Number(route.query.temp),
      status: route.query.status,
      humidity: Number(route.query.humidity),
      wind: Number(route.query.wind),
    }
  }
})
</script>

<template>
  <div class="detail-container">
    <h3>📊 오늘의 천기와 장사 전황</h3>
    <hr />

    <div v-if="cityData" class="info-card">
      <h4>📍 선택 지역: {{ cityData.region }} {{ cityData.name }}</h4>
      <p>
        실시간 기온: <strong>{{ displayTemp }}{{ configStore.unitSymbol }}</strong>
      </p>
      <p>기상 현황: {{ cityData.status }}</p>
      <p>대기 습도: {{ cityData.humidity }}%</p>
      <p>현재 풍속: {{ cityData.wind }}m/s</p>
    </div>
    <div v-else>
      <p>해당 지역의 상세 데이터 장부가 존재하지 않습니다.</p>
    </div>

    <section v-if="cityData" class="business-form">
      <h4>🏪 점포의 진영을 알려주세요</h4>

      <div class="form-item">
        <label>요식업 업종</label>
        <el-select v-model="businessType" placeholder="업종을 선택하세요">
          <el-option
            v-for="type in businessTypes"
            :key="type"
            :label="type"
            :value="type"
          />
        </el-select>
      </div>

      <div class="form-item">
        <label>배달 서비스 제공 여부</label>
        <el-radio-group v-model="deliveryAvailable">
          <el-radio value="Y">배달 제공</el-radio>
          <el-radio value="N">배달 미제공</el-radio>
        </el-radio-group>
      </div>

      <el-button
        type="primary"
        :disabled="!isFormComplete || isAnalyzing"
        @click="handleSalesAnalysis"
      >
        {{ isAnalyzing ? '공명이 전황을 분석하고 있습니다...' : '공명에게 오늘의 계책 묻기' }}
      </el-button>

      <div v-if="analysisResult" class="analysis-result">
        <h4>📜 공명의 AI 영업 비책</h4>
        <p>{{ analysisResult }}</p>
        <small>
          AI 분석 결과는 현재 날씨와 업종 정보를 기반으로 한 참고용 추정치입니다. 실제
          매출은 상권과 매장 상황에 따라 달라질 수 있습니다.
        </small>
      </div>

      <p v-if="analysisError" class="analysis-error">
        {{ analysisError }}
      </p>
    </section>

    <button @click="router.push('/')" class="back-btn">← 지역별 장사 전황으로 돌아가기</button>
  </div>
</template>

<style scoped>
.detail-container {
  margin: 0 auto;
  background: rgba(248, 241, 223, 0.94);
  padding: 20px;
  border-radius: 8px;
  border: 1px solid rgba(184, 146, 69, 0.6);
  box-shadow: 0 5px 18px rgba(31, 36, 32, 0.1);
}
.info-card {
  background: rgba(238, 226, 198, 0.65);
  padding: 15px;
  border-radius: 6px;
  margin: 15px 0;
}
.business-form {
  margin: 20px 0;
  padding: 20px;
  border: 1px solid rgba(184, 146, 69, 0.55);
  border-radius: 8px;
  background: rgba(255, 252, 242, 0.82);
}
.form-item {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-bottom: 18px;
}
.form-item label {
  font-weight: bold;
}
.form-item .el-select {
  width: 100%;
}
.business-form .el-button {
  color: white;
  background: var(--deep-green);
  border-color: var(--gold);
}
.business-form .el-button:hover {
  background: var(--jade-green);
  border-color: var(--gold);
}
.analysis-result {
  margin-top: 20px;
  padding: 20px;
  border: 1px solid #b89245;
  border-radius: 8px;
  background: #f8f1df;
}
.analysis-result p {
  margin-bottom: 0;
  white-space: pre-wrap;
}
.analysis-result small {
  display: block;
  margin-top: 18px;
  color: #746a56;
  line-height: 1.6;
}
.analysis-error {
  margin-top: 16px;
  color: #c0392b;
}
.back-btn {
  padding: 8px 12px;
  background: var(--deep-green);
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  border: 1px solid var(--gold);
}
</style>
