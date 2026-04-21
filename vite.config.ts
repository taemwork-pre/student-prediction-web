import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

export default defineConfig({
  plugins: [react()],
  // 配置 GitHub Pages 路径，创建仓库后替换为你的仓库名
  // 例如：/student-prediction-web/
  // base: '/你的仓库名/',
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
})
