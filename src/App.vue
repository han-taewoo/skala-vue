<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import UnitToggler from './components/exercise/UnitToggler.vue'

const route = useRoute()

const showUnitToggler = computed(() => {
  return route.name === 'WeatherHome' || route.name === 'WeatherDetail'
})
</script>

<template>
  <div class="app-container">
    <header class="service-header">
      <p class="service-kicker">AI 요식업 영업 전략 서비스</p>
      <h1>장사王 제갈공명</h1>
      <p class="service-slogan">날씨를 읽고, 장사의 승기를 잡다</p>
    </header>
    <hr />

    <div class="dashboard-wrapper">
      <nav class="navigation-bar">
        <RouterLink to="/" class="nav-item"> 🗺️ 지역별 장사 전황 </RouterLink>

        <span class="divider">|</span>

        <RouterLink to="/about" class="nav-item"> 📜 장사王 소개 </RouterLink>

        <span class="divider">|</span>

        <RouterLink to="/chat" class="nav-item"> 🪶 공명의 장사 상담</RouterLink>

        <UnitToggler v-if="showUnitToggler" />
        <div v-else class="unit-placeholder"></div>
      </nav>

      <main>
        <RouterView />
      </main>
    </div>
  </div>
</template>

<style>
@import '@/assets/exercise.css';
</style>
