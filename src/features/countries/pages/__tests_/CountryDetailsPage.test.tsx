import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import CountryDetailsPage from '../CountryDetailsPage'
import * as useCountriesHook from '@/features/countries/hooks/useCountries'
import type { UseQueryResult } from '@tanstack/react-query'
import type { Country } from '@/features/countries/types'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import React from 'react'

vi.mock('@/features/countries/hooks/useCountries')
vi.mock('@/hooks/useDarkMode', () => ({
  default: () => [false, vi.fn()],
}))

const mockCountry: Country = {
  cca3: 'BGD',
  name: { common: 'Bangladesh', official: "People's Republic of Bangladesh" },
  region: 'Asia',
  subregion: 'South Asia',
  capital: ['Dhaka'],
  flags: { svg: 'https://flagcdn.com/bd.svg' },
  population: 164689383,
  languages: { ben: 'Bengali' },
  currencies: { BDT: { name: 'Bangladeshi taka', symbol: '৳' } },
  borders: ['IND', 'MMR'],
}

const mockBorderCountries: Country[] = [
  {
    cca3: 'IND',
    name: { common: 'India', official: 'Republic of India' },
    region: 'Asia',
    subregion: 'South Asia',
    capital: ['New Delhi'],
    flags: { svg: 'https://flagcdn.com/in.svg' },
    population: 1380004385,
    languages: { hin: 'Hindi', eng: 'English' },
    currencies: { INR: { name: 'Indian rupee', symbol: '₹' } },
    borders: ['BGD', 'CHN', 'PAK'],
  },
  {
    cca3: 'MMR',
    name: { common: 'Myanmar', official: 'Republic of the Union of Myanmar' },
    region: 'Asia',
    subregion: 'South-Eastern Asia',
    capital: ['Naypyidaw'],
    flags: { svg: 'https://flagcdn.com/mm.svg' },
    population: 54409794,
    languages: { mya: 'Burmese' },
    currencies: { MMK: { name: 'Myanmar kyat', symbol: 'K' } },
    borders: ['BGD', 'CHN', 'IND', 'LAO', 'THA'],
  },
]

function renderWithProviders(route: string) {
  render(
    <MemoryRouter initialEntries={[route]}>
      <Routes>
        <Route path="/country/:code" element={<CountryDetailsPage />} />
      </Routes>
    </MemoryRouter>
  )
}

describe('CountryDetailsPage', () => {
  beforeEach(() => {
    vi.resetAllMocks()
  })

  const renderWithRouter = (component: React.ReactNode) => {
    return render(<MemoryRouter>{component}</MemoryRouter>)
  }

  it('displays border countries when available', async () => {
    vi.spyOn(useCountriesHook, 'useCountry').mockReturnValue({
      data: mockCountry,
      isLoading: false,
      isError: false,
      isSuccess: true,
    } as UseQueryResult<Country, Error>)

    vi.spyOn(useCountriesHook, 'useBorderCountries').mockReturnValue({
      data: mockBorderCountries,
      isLoading: false,
      isError: false,
      isSuccess: true,
    } as UseQueryResult<Country[], Error>)

    renderWithRouter(<CountryDetailsPage />)

    await waitFor(() => {
      expect(screen.getByText(/India/i)).toBeInTheDocument()
    })

    expect(screen.getByText(/Myanmar/i)).toBeInTheDocument()
    expect(screen.getByTestId('border-countries')).toBeInTheDocument()
  })

  it('displays "None" when no border countries', async () => {
    const countryWithNoBorders = {
      ...mockCountry,
      borders: undefined,
    }

    vi.spyOn(useCountriesHook, 'useCountry').mockReturnValue({
      data: countryWithNoBorders,
      isLoading: false,
      isError: false,
      isSuccess: true,
    } as UseQueryResult<Country, Error>)

    vi.spyOn(useCountriesHook, 'useBorderCountries').mockReturnValue({
      data: [],
      isLoading: false,
      isError: false,
      isSuccess: true,
    } as unknown as UseQueryResult<Country[], Error>)

    renderWithRouter(<CountryDetailsPage />)

    await waitFor(() => {
      expect(screen.getByText('None')).toBeInTheDocument()
    })
  })

  it('renders loading state', () => {
    vi.spyOn(useCountriesHook, 'useCountry').mockReturnValue({
      data: undefined,
      isLoading: true,
      isError: false,
    } as UseQueryResult<Country, Error>)

    vi.spyOn(useCountriesHook, 'useBorderCountries').mockReturnValue({
      data: undefined,
      isLoading: false,
      isError: false,
    } as UseQueryResult<Country[], Error>)

    renderWithProviders('/country/BGD')

    expect(screen.getByText(/Loading.../i)).toBeInTheDocument()
  })

  it('renders error state', () => {
    vi.spyOn(useCountriesHook, 'useCountry').mockReturnValue({
      data: undefined,
      isLoading: false,
      isError: true,
    } as UseQueryResult<Country, Error>)

    vi.spyOn(useCountriesHook, 'useBorderCountries').mockReturnValue({
      data: undefined,
      isLoading: false,
      isError: false,
    } as UseQueryResult<Country[], Error>)

    renderWithProviders('/country/XYZ')

    expect(screen.getByText(/Country not found/i)).toBeInTheDocument()
  })
})
