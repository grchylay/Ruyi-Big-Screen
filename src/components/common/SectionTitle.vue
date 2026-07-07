<template>
  <div class="section-title">
    <span class="section-title__bar"></span>
    <span class="section-title__text">{{ title }}</span>
    <span class="section-title__dot"></span>
    <span class="section-title__line"></span>
  </div>
</template>

<script setup lang="ts">
defineProps<{ title: string }>()
</script>

<style scoped>
.section-title {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 14px;
  padding-left: 2px;
}

.section-title__bar {
  width: 3px;
  height: 20px;
  background: linear-gradient(180deg, #38bdf8, #0ea5e9);
  border-radius: 2px;
  flex-shrink: 0;
  box-shadow: 0 0 8px rgba(56, 189, 248, 0.3);
}

.section-title__text {
  font-size: 15px;
  font-weight: 700;
  color: #e2e8f0;
  white-space: nowrap;
  letter-spacing: 0.5px;
}

.section-title__dot {
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: #38bdf8;
  opacity: 0.7;
  flex-shrink: 0;
  box-shadow: 0 0 6px rgba(56, 189, 248, 0.4);
}

.section-title__line {
  flex: 1;
  height: 1px;
  background: linear-gradient(90deg, rgba(56, 189, 248, 0.2), transparent 80%);
}
</style>
