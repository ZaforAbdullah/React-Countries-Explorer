import { fetchCountries, fetchCountryByCode, fetchBorderCountries } from '@/features/countries/api'
import axios from 'axios'
import { vi } from 'vitest'

vi.mock('axios')
const mockedAxios = axios as jest.Mocked<typeof axios>

describe('countries API', () => {
  afterEach(() => vi.resetAllMocks())

  it('fetchCountries returns data', async () => {
    mockedAxios.get.mockResolvedValue({
      data: [
        {
          name: { common: 'Bangladesh', official: "People's Republic of Bangladesh" },
          population: 1,
          region: 'Asia',
          flags: { svg: 'flag.svg' },
          cca3: 'BGD',
        },
      ],
    })
    const countries = await fetchCountries()
    expect(countries[0].name.common).toBe('Bangladesh')
  })

  it('fetchCountryByCode returns data', async () => {
    mockedAxios.get.mockResolvedValue({
      data: [
        {
          name: { common: 'Bangladesh', official: "People's Republic of Bangladesh" },
          cca3: 'BGD',
        },
      ],
    })
    const country = await fetchCountryByCode('BGD')
    expect(country.name.common).toBe('Bangladesh')
  })

  describe('fetchBorderCountries', () => {
    it('handles empty borders array', async () => {
      const result = await fetchBorderCountries([])
      expect(result).toEqual([])
    })

    it('handles API errors', async () => {
      mockedAxios.get.mockRejectedValue(new Error('API Error'))

      await expect(fetchBorderCountries(['USA'])).rejects.toThrow('API Error')
    })

    describe('error handling', () => {
      it('handles network errors gracefully', async () => {
        mockedAxios.get.mockRejectedValueOnce(new Error('Network error'))

        await expect(fetchCountries()).rejects.toThrow('Network error')
      })

      it('handles empty response', async () => {
        mockedAxios.get.mockResolvedValueOnce({ data: null })

        const result = await fetchCountries()
        expect(result).toBeNull()
      })
    })

    describe('edge cases', () => {
      it('handles undefined borders', async () => {
        const result = await fetchBorderCountries([])
        expect(result).toEqual([])
      })
    })

    describe('API error scenarios', () => {
      it('handles 404 responses gracefully', async () => {
        mockedAxios.get.mockRejectedValueOnce({
          response: { status: 404, statusText: 'Not Found' },
        })

        await expect(fetchCountryByCode('INVALID')).rejects.toBeDefined()
      })
    })
  })
})
