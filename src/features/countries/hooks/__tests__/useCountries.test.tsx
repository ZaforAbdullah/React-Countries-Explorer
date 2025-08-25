import { renderHook, waitFor } from '@testing-library/react'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { vi } from 'vitest'
import { useCountry, useBorderCountries } from '../useCountries'
import * as api from '@/features/countries/api'
import React from 'react'

vi.mock('@/features/countries/api')

const createWrapper = () => {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  })

  return ({ children }: { children: React.ReactNode }) => (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  )
}

describe('useCountry', () => {
  it('fetches country when code is provided', async () => {
    const mockCountry = {
      name: { common: 'Test', official: 'Testland' },
      population: 123456,
      region: 'TestRegion',
      flags: { svg: 'test.svg' },
      cca3: 'TST',
    }
    vi.spyOn(api, 'fetchCountryByCode').mockResolvedValue(mockCountry)

    const { result } = renderHook(() => useCountry('TST'), {
      wrapper: createWrapper(),
    })

    await waitFor(() => {
      expect(result.current.isSuccess).toBe(true)
    })

    expect(result.current.data).toEqual(mockCountry)
  })

  it('does not fetch when code is undefined', () => {
    const fetchSpy = vi.spyOn(api, 'fetchCountryByCode')

    renderHook(() => useCountry(undefined), {
      wrapper: createWrapper(),
    })

    expect(fetchSpy).not.toHaveBeenCalled()
  })
})

describe('useBorderCountries', () => {
  it('fetches border countries when borders array provided', async () => {
    const mockBorders = [
      {
        name: { common: 'Border', official: 'Borderland' },
        cca3: 'BOR',
        population: 1000,
        region: 'TestRegion',
        flags: { svg: 'border.svg' },
      },
    ]
    vi.spyOn(api, 'fetchBorderCountries').mockResolvedValue(mockBorders)

    const { result } = renderHook(() => useBorderCountries(['BOR']), {
      wrapper: createWrapper(),
    })

    await waitFor(() => {
      expect(result.current.isSuccess).toBe(true)
    })

    expect(result.current.data).toEqual(mockBorders)
  })

  it('does not fetch when no borders provided', () => {
    const fetchSpy = vi.spyOn(api, 'fetchBorderCountries')

    renderHook(() => useBorderCountries([]), {
      wrapper: createWrapper(),
    })

    expect(fetchSpy).not.toHaveBeenCalled()
  })
})
