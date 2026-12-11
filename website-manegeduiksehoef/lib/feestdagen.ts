export function isFeestdagenPeriode(date = new Date()) {
  const year = date.getFullYear()
  const start = new Date(year, 11, 1, 0, 0, 0, 0)
  const end = new Date(year, 11, 26, 23, 59, 59, 999)
  return date >= start && date <= end
}

/** Pagina's zonder feestdagen-thema (juridisch / leesbaarheid) */
export function isJuridischePagina(pathname?: string | null) {
  if (!pathname) return false
  return (
    pathname === '/privacy' ||
    pathname === '/cookies' ||
    pathname === '/algemene-voorwaarden' ||
    pathname.startsWith('/privacy/') ||
    pathname.startsWith('/cookies/') ||
    pathname.startsWith('/algemene-voorwaarden/')
  )
}
