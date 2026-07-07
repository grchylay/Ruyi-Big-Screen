<p align="center">
  <h1 align="center">🖥️ RuyiBigScreen</h1>
  <h3 align="center">如意数据大屏 · DataCanvas</h3>
  <p align="center">
    <strong>从 0 到 1，手把手教你构建一个专业的数据可视化大屏</strong>
  </p>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Vue-3.4-4FC08D?logo=vue.js&logoColor=white" alt="Vue" />
  <img src="https://img.shields.io/badge/TypeScript-5.5-3178C6?logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/ECharts-5.5-AA344D?logo=apacheecharts&logoColor=white" alt="ECharts" />
  <img src="https://img.shields.io/badge/Vite-5.3-646CFF?logo=vite&logoColor=white" alt="Vite" />
  <img src="https://img.shields.io/badge/Pinia-2.1-F7D336?logo=vue.js&logoColor=white" alt="Pinia" />
  <img src="https://img.shields.io/badge/License-MIT-green.svg" alt="License" />
</p>

<p align="center">
  <img src="docs/images/screenshot.png" alt="如意数据大屏截图" width="100%" />
</p>

---

## 📖 项目简介 | About

**RuyiBigScreen（如意数据大屏）** 是一个面向学习者的大屏数据可视化项目。

无论你是前端初学者，还是想进阶数据可视化领域的开发者，这个项目都能帮助你：
- 🎯 **从 0 到 1** 理解数据大屏的完整开发流程
- 🧱 学习**模块化架构**设计——组件拆分、适配器模式、状态管理
- 📊 掌握 **ECharts** 图表配置与自定义主题
- 🔄 理解 **Mock → API** 的无缝切换方案
- 🧪 建立**测试驱动、代码质量优先**的开发习惯

> **RuyiBigScreen (DataCanvas)** is an educational data visualization dashboard project.
> Learn how to build professional big-screen dashboards from scratch — modular architecture, mock-to-API switching, ECharts theming, and more.

---

## ✨ 功能特性 | Features

- 🎨 **暗色主题大屏** — 专业数据大屏风格，自适应屏幕缩放（1920×1080 → 任意分辨率）
- 📈 **销售数据看板** — KPI 卡片、营收趋势图、品类占比饼图、区域对比柱状图
- 🔍 **实时监控看板** — 6 项系统指标卡片 + 迷你趋势图 + 实时告警列表
- 🔌 **适配器模式** — 一键切换 Mock 数据 / 真实 API，零业务代码侵入
- 📋 **分级日志系统** — DEBUG / INFO / WARN / ERROR，模块级标签
- 🧩 **高度模块化** — 30+ 源文件，每个文件职责单一，不超过 300 行
- 🧪 **单元测试** — Vitest + Vue Test Utils，保证代码质量
- ✅ **代码规范** — ESLint + Prettier + Husky + lint-staged，提交即检查

---

## 🏗️ 技术架构 | Architecture

```
┌─────────────────────────────────────────────────────┐
│                    Vue 3 (Composition API)           │
├──────────┬──────────┬──────────┬────────────────────┤
│  Router  │  Pinia   │  Logger  │  Data Adapter      │
│  (hash)  │ (stores) │ (4 lvl)  │  Mock ⇄ HTTP       │
├──────────┴──────────┴──────────┴────────────────────┤
│               Reusable Chart Components              │
│         LineChart · BarChart · PieChart              │
├─────────────────────────────────────────────────────┤
│              ECharts 5 · Axios · Vite 5              │
└─────────────────────────────────────────────────────┘
```

| 层级 | 技术选型 | 说明 |
|------|---------|------|
| 框架 | Vue 3.4 + Composition API + `<script setup>` | Composition API 模式，TypeScript 严格模式 |
| 构建 | Vite 5 | 秒级热更新，开发体验极佳 |
| 图表 | ECharts 5 | 国内数据大屏事实标准 |
| 状态管理 | Pinia 2 | Vue 官方推荐，Setup Store 语法 |
| 路由 | Vue Router 4 | Hash 模式，懒加载 |
| HTTP | Axios + 适配器模式 | 环境变量一键切换 Mock/API |
| 测试 | Vitest + happy-dom | 与 Vite 同生态，速度快 |
| 代码质量 | ESLint + Prettier + Husky | 提交即检查，自动格式化 |
| 样式 | Scoped CSS + CSS Variables | 样式隔离，主题变量 |

---

## 📁 项目结构 | Project Structure

```
ruyi-big-screen/
├── src/
│   ├── adapters/           # 🔌 数据适配器（Mock ⇄ HTTP）
│   │   ├── DataAdapter.ts      # 适配器接口
│   │   ├── mockAdapter.ts      # Mock 实现
│   │   ├── httpAdapter.ts      # HTTP 实现
│   │   └── useAdapter.ts       # 单例获取适配器
│   ├── components/
│   │   ├── charts/             # 📊 可复用图表组件
│   │   │   ├── BaseLineChart.vue
│   │   │   ├── BaseBarChart.vue
│   │   │   └── BasePieChart.vue
│   │   └── common/             # 🧩 通用 UI 组件
│   │       ├── DataCard.vue        # KPI 指标卡片
│   │       ├── BorderBox.vue       # 装饰边框容器
│   │       ├── SectionTitle.vue    # 区块标题
│   │       └── RankingList.vue     # 排名列表
│   ├── composables/          # 🪝 组合式函数
│   │   ├── useChart.ts           # ECharts 生命周期管理
│   │   ├── usePolling.ts         # 定时轮询
│   │   ├── useResponsive.ts      # 屏幕自适应缩放
│   │   └── useLogger.ts          # 日志记录
│   ├── layouts/              # 🖼️ 布局组件
│   │   └── DashboardLayout.vue   # 大屏布局（标题栏 + 自适应）
│   ├── mock/                 # 📦 Mock 数据
│   │   ├── salesData.ts
│   │   └── monitorData.ts
│   ├── router/               # 🧭 路由配置
│   ├── stores/               # 🗄️ Pinia 状态管理
│   │   ├── useDataStore.ts
│   │   └── useThemeStore.ts
│   ├── types/                # 📝 TypeScript 类型定义
│   ├── utils/                # 🔧 工具函数
│   │   ├── logger.ts             # 分级日志系统
│   │   ├── format.ts             # 数据格式化
│   │   └── echartsTheme.ts       # ECharts 暗色主题
│   ├── views/                # 📄 页面视图
│   │   ├── SalesDashboard/       # 销售数据大屏
│   │   └── MonitorDashboard/     # 实时监控大屏
│   ├── App.vue
│   └── main.ts
├── __tests__/                # 🧪 单元测试
├── .env                      # 环境变量
├── .eslintrc.cjs             # ESLint 配置
├── .prettierrc               # Prettier 配置
├── vitest.config.ts          # Vitest 配置
├── tsconfig.json             # TypeScript 配置
├── vite.config.ts            # Vite 配置
└── package.json
```

---

## 🚀 快速开始 | Quick Start

### 环境要求

- **Node.js** >= 18
- **npm** >= 9

### 安装与运行

```bash
# 1. 克隆项目
git clone https://github.com/YOUR_USERNAME/ruyi-big-screen.git
cd ruyi-big-screen

# 2. 安装依赖
npm install

# 3. 启动开发服务器
npm run dev
# → 浏览器自动打开 http://localhost:3000

# 4. 运行测试
npm run test

# 5. 生产构建
npm run build
```

### 切换 Mock / 真实 API

编辑 `.env` 文件：

```bash
# 使用 Mock 数据（默认）
VITE_USE_MOCK=true

# 切换到真实 API
VITE_USE_MOCK=false
VITE_API_BASE_URL=https://your-api-server.com/api
```

切换后**无需修改任何业务代码**——适配器模式会自动接管。

---

## 🧪 测试 | Testing

```bash
# 运行所有测试
npm run test

# 生成覆盖率报告
npm run test:coverage

# 监听模式
npm run test -- --watch
```

---

## 📋 可用命令 | Scripts

| 命令 | 说明 |
|------|------|
| `npm run dev` | 启动开发服务器 (port 3000) |
| `npm run build` | 生产构建（含 TypeScript 类型检查） |
| `npm run preview` | 预览生产构建 |
| `npm run test` | 运行单元测试 |
| `npm run test:run` | 单次运行测试（CI 模式） |
| `npm run lint` | ESLint 检查并自动修复 |
| `npm run format` | Prettier 格式化 |

---

## 🎓 学习路线 | Learning Path

这个项目是为学习者设计的。建议按以下顺序阅读代码：

| 阶段 | 文件/目录 | 你将学到 |
|------|----------|---------|
| 1 | `package.json` · `vite.config.ts` · `tsconfig.json` | 项目工程化配置 |
| 2 | `src/main.ts` · `src/App.vue` | Vue 3 应用启动流程 |
| 3 | `src/router/` · `src/layouts/` | 路由与布局 |
| 4 | `src/utils/logger.ts` | 分级日志系统设计 |
| 5 | `src/adapters/` | **适配器模式**：Mock/API 无缝切换 |
| 6 | `src/mock/` · `src/types/` | Mock 数据 + TypeScript 类型 |
| 7 | `src/stores/` | Pinia 状态管理 |
| 8 | `src/components/common/` | KPI 卡片、边框装饰等通用组件 |
| 9 | `src/composables/useChart.ts` | ECharts 生命周期封装 |
| 10 | `src/components/charts/` | 可复用图表组件 |
| 11 | `src/views/SalesDashboard/` | 完整的销售大屏页面 |
| 12 | `src/views/MonitorDashboard/` | 实时监控大屏 + 轮询 |
| 13 | `__tests__/` | 单元测试编写 |

---

## 🤝 贡献 | Contributing

欢迎提交 Issue 和 Pull Request！

本项目旨在帮助更多人学习数据大屏开发，任何形式的贡献都是受欢迎的：

- 🐛 报告 Bug
- 💡 提出新功能建议
- 📝 改进文档
- 🧪 补充测试
- 🎨 优化 UI

---

## 📄 开源协议 | License

[MIT](./LICENSE) © 2025 RuyiBigScreen Contributors

---

<p align="center">
  <sub>Built with ❤️ for learners everywhere</sub>
</p>
