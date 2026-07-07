import { createApp } from 'vue'
import { createPinia } from 'pinia'
import * as echarts from 'echarts'
import App from './App.vue'
import router from './router'
import { initLogger } from './utils/logger'
import { darkTheme } from './utils/echartsTheme'

// Register ECharts theme with 如意国风科技蓝 palette
echarts.registerTheme('datacanvas-dark', darkTheme)

// Initialize the logger system
const logger = initLogger({
  level: import.meta.env.DEV ? 'DEBUG' : 'WARN',
  prefix: '[RuyiBigScreen]',
})

logger.info('如意数据大屏 starting...')

const app = createApp(App)

app.use(createPinia())
app.use(router)

app.mount('#app')

logger.info('如意数据大屏 ready.')
