export function formatMoney(kopecks: number | null, currency = 'RUB'): string {
  if (kopecks === null) {
    return '—';
  }

  return new Intl.NumberFormat('ru-RU', {
    style: 'currency',
    currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(kopecks / 100);
}

export function formatCount(value: number, unit = 'шт.') {
  return `${value} ${unit}`;
}
