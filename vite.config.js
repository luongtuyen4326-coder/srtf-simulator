import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Tên repo GitHub của nhóm (khớp từng ký tự, phân biệt hoa thường).
const REPO_NAME = 'srtf-cpu-simulator';

export default defineConfig(({ command }) => ({
  plugins: [react()],
  base: command === 'build' ? `/${REPO_NAME}/` : '/',
  test: { environment: 'node' },
}));
