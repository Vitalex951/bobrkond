import { REQUEST_API_PATH } from '@/constants/request'

export const postRequest = async (form: FormData) => {
  const response = await fetch(REQUEST_API_PATH, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(Object.fromEntries(form)),
  })

  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`)
  }
}
