<template>
  <router-view />
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { useLogger } from '@/composables/useLogger'

const logger = useLogger('App')

onMounted(() => {
  logger.info('App component mounted.')
})
</script>

<style>
#app {
  width: 100%;
  height: 100%;
}
</style>
