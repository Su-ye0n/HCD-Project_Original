import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
  // GitHub Pages를 사용하는 경우, 저장소 이름으로 base 경로 설정
  // 예: 저장소 이름이 "travel-app"이면 base: '/travel-app/'
  // 루트 도메인을 사용하는 경우 (예: username.github.io) base: '/' 로 설정
  base: process.env.VITE_BASE_PATH || '/',
});
