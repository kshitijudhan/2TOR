const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

async function readResponse(response) {
  const result = await response.json()
  if (!response.ok) {
    throw new Error(result.message || 'The request could not be completed.')
  }
  return result.data
}

export async function getInterviews() {
  const response = await fetch(`${API_BASE_URL}/interviews`)
  return readResponse(response)
}

export async function createInterview(interview) {
  const response = await fetch(`${API_BASE_URL}/interviews`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(interview),
  })
  return readResponse(response)
}

export async function cancelInterviewRequest(id) {
  const response = await fetch(`${API_BASE_URL}/interviews/${id}/cancel`, {
    method: 'PATCH',
  })
  return readResponse(response)
}
