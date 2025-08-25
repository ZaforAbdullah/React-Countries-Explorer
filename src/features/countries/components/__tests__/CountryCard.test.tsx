import { render, screen, fireEvent } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { vi } from 'vitest'
import CountryCard from '@/features/countries/components/CountryCard'

// Mock react-router-dom to spy on navigation
const mockNavigate = vi.fn()
vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom')
  return {
    ...actual,
    useNavigate: () => mockNavigate,
  }
})

const country = {
  cca3: 'BGD',
  name: { common: 'Bangladesh', official: "People's Republic of Bangladesh" },
  region: 'Asia',
  capital: ['Dhaka'],
  flags: { svg: 'flag.svg' },
  population: 160000000,
}

describe('CountryCard', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('renders country info', () => {
    render(<CountryCard country={country} />, { wrapper: MemoryRouter })

    expect(screen.getByText(/Bangladesh/i)).toBeInTheDocument()
    expect(screen.getByText(/People's Republic of Bangladesh/i)).toBeInTheDocument()
    expect(screen.getByText(/Asia/i)).toBeInTheDocument()
    expect(screen.getByAltText(/Flag of/i)).toBeInTheDocument()
  })

  it('navigates to country details on click', () => {
    render(<CountryCard country={country} />, { wrapper: MemoryRouter })

    fireEvent.click(screen.getByRole('button'))

    expect(mockNavigate).toHaveBeenCalledWith('/country/BGD')
  })

  describe('CountryCard edge cases', () => {
    it('handles missing population gracefully', () => {
      const countryWithoutPop = { ...country, population: 0 }
      render(<CountryCard country={countryWithoutPop} />, { wrapper: MemoryRouter })

      expect(screen.getByText(/0/)).toBeInTheDocument()
    })
  })
  describe('CountryCard error handling', () => {
    it('handles image loading errors', () => {
      render(<CountryCard country={country} />, { wrapper: MemoryRouter })

      const image = screen.getByAltText(/Flag of/i)
      fireEvent.error(image)

      // Should still render country info even if image fails
      expect(screen.getByText(/Bangladesh/i)).toBeInTheDocument()
    })

    it('handles very long country names', () => {
      const longNameCountry = {
        ...country,
        name: {
          common: 'Very Long Country Name That Might Break Layout',
          official: 'The Very Long Official Name of This Test Country',
        },
      }

      render(<CountryCard country={longNameCountry} />, { wrapper: MemoryRouter })
      expect(
        screen.getByText(/The Very Long Official Name of This Test Country/i)
      ).toBeInTheDocument()
    })
  })
})
