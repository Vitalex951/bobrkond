import type { TClientRequest } from '@/server/parseRequest'

const TELEGRAM_API_URL = 'https://api.telegram.org'
const TELEGRAM_TIMEOUT_MS = 8000

const getRequestMessage = ({ place, name, phone }: TClientRequest) =>
  ['Новая заявка с сайта', `Имя: ${name}`, `Телефон: ${phone}`, `Помещение: ${place || 'не указано'}`].join('\n')

export const postRequestToTelegram = async (clientRequest: TClientRequest) => {
  const { TELEGRAM_BOT_TOKEN: token, TELEGRAM_CHAT_ID: chatId } = process.env

  if (!token || !chatId) {
    throw new Error('Telegram is not configured: set TELEGRAM_BOT_TOKEN and TELEGRAM_CHAT_ID')
  }

  const response = await fetch(`${TELEGRAM_API_URL}/bot${token}/sendMessage`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ chat_id: chatId, text: getRequestMessage(clientRequest) }),
    signal: AbortSignal.timeout(TELEGRAM_TIMEOUT_MS),
  })

  if (!response.ok) {
    throw new Error(`Telegram answered with status ${response.status}`)
  }
}
