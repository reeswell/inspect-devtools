export type DemoLocale = 'en' | 'zh'

export interface InstallFrameworkTab {
  id: string
  label: string
  installCmd: string
  configTitle: string
  configCode: string
}

export const INSTALL_TABS: InstallFrameworkTab[] = [
  {
    id: 'react',
    label: 'Vite + React',
    installCmd: 'pnpm add -D @inspect-devtools/vite-react',
    configTitle: 'vite.config.ts',
    configCode: `import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { inspectDevtoolsReact } from '@inspect-devtools/vite-react'

export default defineConfig({
  plugins: [react(), ...inspectDevtoolsReact()],
})`,
  },
  {
    id: 'vue',
    label: 'Vite + Vue 3',
    installCmd: 'pnpm add -D @inspect-devtools/vite-vue',
    configTitle: 'vite.config.ts',
    configCode: `import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vite'
import { inspectDevtoolsVue } from '@inspect-devtools/vite-vue'

export default defineConfig({
  plugins: [vue(), ...inspectDevtoolsVue()],
})`,
  },
  {
    id: 'next',
    label: 'Next.js',
    installCmd: 'pnpm add -D @inspect-devtools/next',
    configTitle: 'next.config.mjs + app/layout.tsx',
    configCode: `// next.config.mjs (run with next dev --webpack)
import { withInspectDevtools } from '@inspect-devtools/next'
export default withInspectDevtools({})

// app/layout.tsx
import { InspectDevtools } from '@inspect-devtools/next/component'
// Render <InspectDevtools /> inside <body>`,
  },
  {
    id: 'nuxt',
    label: 'Nuxt 3',
    installCmd: 'pnpm add -D @inspect-devtools/nuxt',
    configTitle: 'nuxt.config.ts',
    configCode: `export default defineNuxtConfig({
  modules: ['@inspect-devtools/nuxt'],
})`,
  },
  {
    id: 'svelte',
    label: 'Svelte',
    installCmd: 'pnpm add -D @inspect-devtools/vite-svelte',
    configTitle: 'vite.config.ts',
    configCode: `import { svelte } from '@sveltejs/vite-plugin-svelte'
import { defineConfig } from 'vite'
import { inspectDevtoolsSvelte } from '@inspect-devtools/vite-svelte'

export default defineConfig({
  plugins: [svelte(), ...inspectDevtoolsSvelte()],
})`,
  },
]

export const COPY = {
  en: {
    badge: 'Live Interactive Sandbox · Zero Install',
    heroTitle: 'Stop describing UI bugs to AI.',
    heroSub:
      'Click or marquee-select any component on the left. Copy exact @file:line:col, hierarchy breadcrumbs, and background-aware screenshots straight into Cursor or Claude Code.',
    startInspectBtn: 'Start Inspecting (Alt+Shift+I)',
    simulateFixBtn: 'Simulate AI Polish ✨',
    resetFixBtn: 'Reset UI',
    quickStepsTitle: 'Try these 3 gestures right now:',
    quickSteps: [
      'Click the target button on the bottom dock (or press Alt+Shift+I), then click any card.',
      'Hold Shift and drag/click multiple cards, then press Cmd+Alt+C (or click ✨) for Batch AI Context.',
      'Press Cmd+Shift+C (or click 📷) to capture a Visual Crop PNG with inherited background color.',
    ],
    previewTitle: 'Live Clipboard & AI Context Output',
    previewEmpty: 'Select any component on the canvas, then click ✨ or press Cmd+Alt+C to see the exact Cursor / Claude Code context.',
    cropTitle: 'Visual Crop PNG Preview',
    cropEmpty: 'Click 📷 on the floating badge (or press Cmd+Shift+C) to preview the captured component image.',
    installTitle: '1-Minute Setup in Your Repo',
    copyCmd: 'Copy',
    copied: 'Copied!',
    github: 'GitHub',
  },
  zh: {
    badge: '在线交互沙盒 · 无需安装即点即玩',
    heroTitle: '别再用文字向 AI 描述页面 Bug 了',
    heroSub:
      '在左侧界面直接点击或框选任意组件，一键复制精确的 @file:line:col、组件层级树和自适应底色截图，直接喂给 Cursor / Claude Code。',
    startInspectBtn: '开启审查模式 (Alt+Shift+I)',
    simulateFixBtn: '模拟 AI 一键改版 ✨',
    resetFixBtn: '恢复原状',
    quickStepsTitle: '立即体验 3 个核心操作：',
    quickSteps: [
      '点击底部悬浮条的瞄准图标（或按 Alt+Shift+I），点击左侧任意卡片或按钮。',
      '按住 Shift 框选/加选多个组件，按 Cmd+Alt+C（或点 ✨）批量生成 AI 上下文。',
      '按 Cmd+Shift+C（或点 📷）截取组件 PNG，自动继承页面真实底色不发黑。',
    ],
    previewTitle: '实时剪贴板 & AI 上下文预览',
    previewEmpty: '选中左侧任意组件后，点击浮动徽章上的 ✨ 或按 Cmd+Alt+C，这里会实时展示复制给 Cursor 的完整内容。',
    cropTitle: '智能组件截图（Visual Crop）预览',
    cropEmpty: '点击浮动徽章上的 📷（或按 Cmd+Shift+C），这里会实时显示截取到的组件 PNG。',
    installTitle: '1 分钟接入你的项目',
    copyCmd: '复制',
    copied: '已复制',
    github: 'GitHub 仓库',
  },
} as const
