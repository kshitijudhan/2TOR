const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

export async function readApiResponse(response) {
  const result = await response.json()
  if (!response.ok) {
    throw new Error(result.message || 'The request could not be completed.')
  }
  return result
}

export { API_BASE_URL }
