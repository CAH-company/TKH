export const NEWS_PER_PAGE = 9
export const pageCount = (n: number) => Math.max(1, Math.ceil(n / NEWS_PER_PAGE))

/** Static export requires at least one param; a placeholder renders notFound(). */
export const atLeastOne = <T>(params: T[], placeholder: T): T[] =>
  params.length ? params : [placeholder]
export const PLACEHOLDER = '__brak__'
