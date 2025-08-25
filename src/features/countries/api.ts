import axios from 'axios'
import type { Country } from '@/features/countries/types'

const BASE_URL = 'https://restcountries.com/v3.1'

export const fetchCountries = async (): Promise<Country[]> => {
  const response = await axios.get(
    `${BASE_URL}/independent?status=true&fields=name,population,region,capital,flags,cca3`
  )
  return response.data
}

export const fetchCountryByCode = async (code: string): Promise<Country> => {
  const response = await axios.get(`${BASE_URL}/alpha/${code}`)
  return response.data[0]
}

export const fetchBorderCountries = async (borders: string[]): Promise<Country[]> => {
  if (!borders.length) return []
  const response = await axios.get(`${BASE_URL}/alpha?codes=${borders.join(',')}&fields=name,cca3`)
  return response.data
}
