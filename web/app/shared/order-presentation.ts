import type { Order } from '@cms-prototype/api-client';

export const processingStages = [
  { key: 'received', label: 'Заявка получена' },
  { key: 'matching', label: 'Подбираем товары' },
  { key: 'partially_matched', label: 'Часть товаров подобрана' },
  { key: 'ready_for_payment', label: 'Предложение сформировано' },
  { key: 'fulfilled', label: 'Передано в отгрузку' },
] as const;

export function getProcessingStage(
  order: Pick<Order, 'processingStatus' | 'processedCount' | 'totalCount'>,
) {
  if (order.processingStatus === 'cancelled') return -1;
  if (order.processingStatus === 'completed')
    return processingStages.length - 1;
  if (order.processedCount === 0) return 1;
  if (order.processedCount < order.totalCount) return 2;
  return 3;
}

// TODO: delete
export function applyDemoState(order: Order, state: string): Order {
  if (state === 'actual') return order;

  if (state === 'matching') {
    return {
      ...order,
      processedCount: 0,
      processingStatus: 'processing',
      items: order.items.map((item) => ({
        ...item,
        status: 'pending',
        supplierName: null,
        supplierSku: null,
        unitPriceKopecks: null,
        lineTotalKopecks: null,
        shippingEta: null,
      })),
    };
  }

  if (state === 'completed') {
    return { ...order, processingStatus: 'completed' };
  }

  if (state === 'paid') {
    return { ...order, paymentStatus: 'paid' };
  }

  return { ...order, processingStatus: 'cancelled' };
}
