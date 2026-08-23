<script setup>
import { useConfigStore } from '@/stores/configStore'
const configStore = useConfigStore()
</script>

<template>
  <div class="unit-toggler">
    <span
      >기온 단위: <strong>{{ configStore.unit === 'celsius' ? '섭씨(℃)' : '화씨(℉)' }}</strong></span
    >
    <button @click="configStore.toggleUnit" class="toggle-btn">단위 변경</button>
  </div>
</template>

<style scoped>
.unit-toggler {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin-left: auto;
  color: #f5ecd7;
  text-align: center;
}

.toggle-btn {
  padding: 6px 10px;
  background-color: var(--jade-green);
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-weight: bold;
  border: 1px solid var(--gold);
}

@media (max-width: 820px) {
  .unit-toggler {
    width: 100%;
    justify-content: center;
    margin-left: 0;
  }
}
</style>
