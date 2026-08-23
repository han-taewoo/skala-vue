<script setup>
import { useRouter } from 'vue-router'

const router = useRouter()

const handleGoHome = () => {
  router.push('/')
}
</script>

<template>
  <section class="about-view">
    <p class="about-kicker">ABOUT THE SERVICE</p>
    <h2>📜 장사王 제갈공명</h2>
    <p class="about-slogan">날씨를 읽고, 장사의 승기를 잡다</p>

    <div class="description-box">
      <p>
        <strong>장사王 제갈공명</strong>은 전국 주요 도시의 현재 날씨와 요식업 업종,
        배달 서비스 제공 여부를 AI가 분석하여 예상 매출 증감률과 당일 실행 가능한 영업
        전략을 제공하는 서비스입니다.
      </p>

      <div class="feature-grid">
        <article>
          <strong>36개 지역</strong>
          <span>전국 주요 도시의 현재 날씨 제공</span>
        </article>
        <article>
          <strong>11개 업종</strong>
          <span>한식부터 카페와 베이커리까지 지원</span>
        </article>
        <article>
          <strong>배달 여부 반영</strong>
          <span>배달 제공 여부에 따른 맞춤 전략</span>
        </article>
        <article>
          <strong>아침 AI 분석</strong>
          <span>예상 매출 증감률과 일일 전략 제공</span>
        </article>
      </div>

      <h3>지원 업종</h3>
      <p>한식, 양식, 중식, 일식, 분식, 치킨, 카페, 베이커리, 죽, 도시락, 패스트푸드</p>

      <h3>공명의 장사 상담</h3>
      <p>매장 운영, 재고, 배달, 인력과 프로모션에 관한 고민을 AI에게 자유롭게 질문할 수 있습니다.</p>
    </div>

    <p class="notice">
      AI 분석 결과는 현재 날씨와 입력한 점포 정보를 기반으로 한 참고용 추정치입니다. 실제
      매출은 상권과 매장 상황에 따라 달라질 수 있습니다.
    </p>

    <button class="home-btn" @click="handleGoHome">지역별 장사 전황으로 이동</button>
  </section>
</template>

<style scoped>
.about-view {
  padding: 28px;
  border: 1px solid rgba(184, 146, 69, 0.6);
  border-radius: 10px;
  background: rgba(248, 241, 223, 0.94);
  box-shadow: 0 5px 18px rgba(31, 36, 32, 0.1);
}

.about-kicker {
  color: var(--red-seal);
  font-size: 12px;
  font-weight: bold;
  letter-spacing: 0.18em;
}

.about-view h2,
.about-view h3 {
  color: var(--deep-green);
  font-family: Georgia, 'Times New Roman', serif;
}

.about-slogan {
  margin: 4px 0 24px;
  color: #746a56;
}

.description-box {
  padding: 20px;
  border-radius: 8px;
  background: rgba(255, 252, 242, 0.8);
  line-height: 1.7;
}

.feature-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
  margin: 22px 0;
}

.feature-grid article {
  display: flex;
  flex-direction: column;
  padding: 16px;
  border-left: 4px solid var(--gold);
  background: var(--parchment);
}

.feature-grid strong {
  color: var(--deep-green);
}

.feature-grid span {
  color: #665f50;
  font-size: 14px;
}

.notice {
  margin-top: 18px;
  padding: 14px;
  color: #6f2925;
  border: 1px solid rgba(158, 47, 40, 0.35);
  border-radius: 6px;
  background: rgba(158, 47, 40, 0.06);
}

.home-btn {
  width: 100%;
  margin-top: 15px;
  padding: 10px;
  color: white;
  background: var(--deep-green);
  border: 1px solid var(--gold);
  border-radius: 4px;
  font-weight: bold;
  cursor: pointer;
}

@media (max-width: 650px) {
  .feature-grid {
    grid-template-columns: 1fr;
  }
}
</style>
