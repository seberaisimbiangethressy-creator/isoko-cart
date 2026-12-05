const RATE = 1300 // fixed demo rate, USD to RWF

export const formatRWF = (usd) => `RWF ${Math.round(usd * RATE).toLocaleString("en-US")}`
