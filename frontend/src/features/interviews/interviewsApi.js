import { API_BASE_URL, readApiResponse } from '@/lib/apiClient'

export async function getInterviews(token) {
  const response = await fetch(`${API_BASE_URL}/interviews`, {
    headers: { Authorization: `Bearer ${token}` },
  })
  const result = await readApiResponse(response)
  return result.data
}

export async function createInterview(interview, token) {
  const response = await fetch(`${API_BASE_URL}/interviews`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(interview),
  })
  const result = await readApiResponse(response)
  return result.data
}

export async function cancelInterviewRequest(id, token) {
  const response = await fetch(`${API_BASE_URL}/interviews/${id}/cancel`, {
    method: 'PATCH',
    headers: { Authorization: `Bearer ${token}` },
  })
  const result = await readApiResponse(response)
  return result.data
}
export async function completeInterviewRequest(id, details, token) {
  const response = await fetch(`${API_BASE_URL}/interviews/${id}/complete`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(details),
  })
  const result = await readApiResponse(response)
  return result.data
}
