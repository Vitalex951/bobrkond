const LIMIT_PERIOD_MS = 10 * 60 * 1000
const MAX_REQUESTS_PER_PERIOD = 5

const requestTimesByIp = new Map<string, number[]>()

const removeExpiredTimes = (now: number) => {
  requestTimesByIp.forEach((times, ip) => {
    const recentTimes = times.filter((time) => now - time < LIMIT_PERIOD_MS)

    if (recentTimes.length) {
      requestTimesByIp.set(ip, recentTimes)
    } else {
      requestTimesByIp.delete(ip)
    }
  })
}

export const registerRequestIfAllowed = (ip: string) => {
  const now = Date.now()

  removeExpiredTimes(now)

  const times = requestTimesByIp.get(ip) ?? []
  const isAllowed = times.length < MAX_REQUESTS_PER_PERIOD

  if (isAllowed) {
    requestTimesByIp.set(ip, [...times, now])
  }

  return isAllowed
}
