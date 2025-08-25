import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  base: process.env.VITE_BASE_PATH || '/',
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: ['./src/setupTests.ts'],
    coverage: {
      provider: 'v8',
      reporter: ['text', 'json', 'json-summary', 'html', 'lcov'],
      exclude: [
        'node_modules/',
        'src/test/',
        '**/*.d.ts',
        '**/*.config.*',
        '**/cypress/**',
        'cypress.config.ts',
        'eslint.config.ts',
        'vite.config.ts',
        'src/**/types.ts',
        'dist/',
        'coverage/',
        '**/*.cy.ts',
        '**/*.test.{ts,tsx,js,jsx}',
        '**/__tests__/**',
      ],
      include: ['src/**/*.{ts,tsx,js,jsx}'],
      all: true,
      thresholds: {
        global: {
          branches: 75,
          functions: 80,
          lines: 90,
          statements: 90,
        },
      },
    },
  },
})
