import type { Order } from '@cms-prototype/api-client';

export const processingStages = [
  { key: 'received', label: 'Заявка получена' },
  { key: 'matching', label: 'Подбираем товары' },
  { key: 'partially_matched', label: 'Часть товаров подобрана' },
  { key: 'ready_for_payment', label: 'Предложение сформировано' },
  { key: 'fulfilled', label: 'Передано в отгрузку' },
] as const;

export function getProcessingStage(order: Pick<Order, 'processingStage'>) {
  return processingStages.findIndex(
    (stage) => stage.key === order.processingStage,
  );
}
