import {
  ordersFindAll,
  ordersFindOne,
  ordersGetInvoice,
  type Order,
  type OrdersList,
} from '@cms-prototype/api-client';
import { useMutation, useQuery } from '@tanstack/vue-query';
import { computed, toValue, type MaybeRefOrGetter } from 'vue';

export const ordersQueryKey = ['orders'] as const;

export function useOrders() {
  return useQuery<OrdersList>({
    queryKey: ordersQueryKey,
    queryFn: ordersFindAll,
  });
}

export function useOrder(id: MaybeRefOrGetter<number>) {
  const orderId = computed(() => toValue(id));

  return useQuery<Order>({
    queryKey: ['orders', 'detail', orderId],
    queryFn: () => ordersFindOne(orderId.value),
    enabled: () => Number.isInteger(orderId.value) && orderId.value > 0,
  });
}

export function useInvoiceDownload() {
  return useMutation({
    mutationFn: (id: number) => ordersGetInvoice(id),
  });
}
