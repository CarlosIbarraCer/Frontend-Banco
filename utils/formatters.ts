export const formatCurrency = (value: number, currency = 'MXN') => {
  const formatter = new Intl.NumberFormat('es-MX', {
    style: 'currency',
    currency,
    minimumFractionDigits: 2,
  });
  return formatter.format(value);
};

export const formatDateTime = (isoDate: string) => {
  const date = new Date(isoDate);
  return date.toLocaleString('es-MX', {
    day: '2-digit',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
  });
};

export const formatShortDate = (isoDate: string) => {
  const date = new Date(isoDate);
  return date.toLocaleDateString('es-MX', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  });
};
