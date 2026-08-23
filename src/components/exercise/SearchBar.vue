<script setup>
defineEmits(['update-query'])

defineProps({
  currentQuery: {
    type: String,
    default: '',
  },
})
</script>

<template>
  <div class="search-inner">
    <h3>🔍 지역 전황 검색</h3>
    <input
      type="text"
      :value="currentQuery"
      @input="$emit('update-query', $event.target.value)"
      placeholder="확인할 도시 이름을 입력하세요"
    />
    <p>
      찾는 지역: <strong>{{ currentQuery }}</strong>
    </p>
  </div>
</template>
