import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
// import { defineConfig } from 'vite'
import VueSetupExtend from 'vite-plugin-vue-setup-extend'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    vue(),
    VueSetupExtend()
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    }
  },
  server:{
    port: 5173,
    proxy: {
    '/api': {
      // 前缀替换成代理地址： 5173 -> 8080 后端tomcat服务器端口号
      target: 'http://localhost:8080/admin',
      ws: false,
      secure: false,
      //open: true → Vite 会自动打开你的默认浏览器，并访问 http://localhost:5174 false 则为不打开
      changeOrigin: true,
      // /api去掉，变成空串，因为它只是一个标识而已，并不是路径 替换路径
      rewrite: (path) => path.replace(/^\/api/, '')
      }
    }
  }
})
