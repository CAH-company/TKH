/** Polish plural of "zdjęcie": 1 zdjęcie, 2–4 zdjęcia, 5+ zdjęć (12–14 take "zdjęć"). */
export function photoCount(n: number): string {
  const mod10 = n % 10
  const mod100 = n % 100
  if (n === 1) return '1 zdjęcie'
  if (mod10 >= 2 && mod10 <= 4 && !(mod100 >= 12 && mod100 <= 14)) return `${n} zdjęcia`
  return `${n} zdjęć`
}
