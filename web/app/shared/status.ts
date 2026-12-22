import type {
  OrderPaymentStatus,
  OrderProcessingStatus,
} from '@cms-prototype/api-client';

export const processingStatusLabels: Record<OrderProcessingStatus, string> = {
  processing: 'В обработке',
  completed: 'Обработка завершена',
  cancelled: 'Отменена',
};

export const paymentStatusLabels: Record<string, string> = {
  unpaid: 'Ожидается оплата',
  paid: 'Оплачено',
  refunded: 'Оплата возвращена',
};

export function processingStatusColor(
  status: OrderProcessingStatus,
): 'primary' | 'success' | 'error' {
  if (status === 'completed') return 'success';
  if (status === 'cancelled') return 'error';
  return 'primary';
}

export function paymentStatusColor(
  status: OrderPaymentStatus,
): 'success' | 'warning' | 'neutral' {
  if (status === 'paid') return 'success';
  if (status === 'refunded') return 'neutral';
  return 'warning';
}
