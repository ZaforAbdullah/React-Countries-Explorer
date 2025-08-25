import { describe, it, expect, vi, beforeAll } from 'vitest'
import React from 'react'

// Mock react-dom/client with proper default export
vi.mock('react-dom/client', () => ({
  default: {
    createRoot: vi.fn(() => ({
      render: vi.fn(),
    })),
  },
  createRoot: vi.fn(() => ({
    render: vi.fn(),
  })),
}))

// Mock the App component
vi.mock('@/App', () => ({
  default: () => 'App',
}))

// Mock React
vi.mock('react', () => ({
  default: {
    StrictMode: ({ children }: { children: React.ReactNode }) => children,
  },
  StrictMode: ({ children }: { children: React.ReactNode }) => children,
}))

// Mock CSS import
vi.mock('@/index.css', () => ({}))

describe('main.tsx', () => {
  beforeAll(() => {
    // Mock DOM element - only spy, don't redefine
    const mockElement = document.createElement('div')
    mockElement.id = 'root'
    vi.spyOn(document, 'getElementById').mockReturnValue(mockElement)
  })

  it('should render without crashing', async () => {
    // Import main to execute the code
    await import('@/main')

    // If we get here, the module loaded successfully
    expect(true).toBe(true)
  })
})
