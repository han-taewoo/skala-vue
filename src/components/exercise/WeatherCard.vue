<script setup>
import { computed } from 'vue'
import { useConfigStore } from '@/stores/configStore'
const props = defineProps({
  cityItem: {
    type: Object,
    required: true,
  },
})

const emit = defineEmits(['select-card', 'click-detail'])

const configStore = useConfigStore()

const displayTemp = computed(() => {
  const rawTemp = props.cityItem.temp

  if (configStore.unit === 'fahrenheit') {
    return Math.round((rawTemp * 9) / 5 + 32)
  }

  return rawTemp
})
</script>

<template>
  <div class="weather-card" @click="emit('select-card', `${cityItem.name}이 선택되었습니다.`)">
    <h4>
      {{ cityItem.name }} ({{ cityItem.status }})
    </h4>
    <p>현재 기온: {{ displayTemp }}{{ configStore.unitSymbol }}</p>
    <p v-if="cityItem.humidity !== undefined">습도: {{ cityItem.humidity }}%</p>

    <p v-if="cityItem.wind !== undefined">풍속: {{ cityItem.wind }}m/s</p>

    <span v-if="cityItem.temp >= 25" class="badge hot">🔥 더움</span>
    <span v-else class="badge cool">❄️ 선선함</span>

    <button class="btn-detail" @click.stop="emit('click-detail', cityItem.name, cityItem.status)">
      장사 전황 보기
    </button>
  </div>
</template>

<style scoped>
.weather-card {
  background: var(--paper);
  border: 1px solid rgba(184, 146, 69, 0.55);
  padding: 12px;
  margin-bottom: 10px;
  border-radius: 6px;
  cursor: pointer;
  position: relative;
  box-shadow: 0 2px 7px rgba(31, 36, 32, 0.08);
  transition:
    transform 0.2s ease,
    box-shadow 0.2s ease;
}
.weather-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 5px 12px rgba(31, 36, 32, 0.14);
}
.badge {
  display: inline-block;
  padding: 4px 8px;
  font-size: 12px;
  border-radius: 4px;
  color: #fff;
}
.hot {
  background-color: #ff7675;
}
.cool {
  background-color: #74b9ff;
}
.btn-detail {
  position: absolute;
  right: 12px;
  top: 15px;
  padding: 6px 10px;
  cursor: pointer;
  color: white;
  background: var(--deep-green);
  border: 1px solid var(--gold);
  border-radius: 4px;
}
</style>
