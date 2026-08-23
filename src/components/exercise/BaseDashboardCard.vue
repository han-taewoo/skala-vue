<template>
  <div class="base-dashboard-card">
    <slot></slot>
  </div>
</template>

<style scoped>
.base-dashboard-card {
  background: rgba(248, 241, 223, 0.88);
  padding: 15px;
  border-radius: 8px;
  margin-bottom: 15px;
  border: 1px solid rgba(184, 146, 69, 0.48);
  box-shadow: 0 3px 10px rgba(31, 36, 32, 0.07);
}
</style>
