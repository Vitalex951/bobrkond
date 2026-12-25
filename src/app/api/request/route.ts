import { checkIsSpam, parseRequest } from '@/server/parseRequest'
import { registerRequestIfAllowed } from '@/server/requestLimit'
import { postRequestToTelegram } from '@/server/telegram'

const HTTP_STATUS = {
  noContent: 204,
  badRequest: 400,
  tooManyRequests: 429,
  badGateway: 502,
}

const IP_HEADER = 'x-forwarded-for'
const UNKNOWN_IP = 'unknown'

const respond = (status: number) => new Response(null, { status })

const getClientIp = ({ headers }: Request) => headers.get(IP_HEADER)?.split(',')[0].trim() || UNKNOWN_IP

const getErrorMessage = (error: unknown) => (error instanceof Error ? error.message : String(error))

export const POST = async (request: Request) => {
  const body: unknown = await request.json().catch(() => null)

  if (checkIsSpam(body)) {
    return respond(HTTP_STATUS.noContent)
  }

  const clientRequest = parseRequest(body)

  if (!clientRequest) {
    return respond(HTTP_STATUS.badRequest)
  }

  if (!registerRequestIfAllowed(getClientIp(request))) {
    return respond(HTTP_STATUS.tooManyRequests)
  }

  try {
    await postRequestToTelegram(clientRequest)

    return respond(HTTP_STATUS.noContent)
  } catch (error) {
    console.error('Request was not delivered:', getErrorMessage(error))

    return respond(HTTP_STATUS.badGateway)
  }
}
