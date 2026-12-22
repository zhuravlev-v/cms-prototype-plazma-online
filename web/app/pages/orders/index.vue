<script setup lang="ts">
  import { useOrders } from '~/features/orders/composables/useOrders';

  definePageMeta({ middleware: 'auth' });

  const ordersQuery = useOrders();
  const isLoading = computed(() => ordersQuery.isPending.value);
  const hasError = computed(() => ordersQuery.isError.value);
  const orders = computed(() => ordersQuery.data.value?.items ?? []);
  const total = computed(() => ordersQuery.data.value?.total ?? 0);
  const state = computed(() => {
    if (hasError.value) return 'error';
    if (isLoading.value) return 'loading';
    if (!orders.value.length) return 'empty';
    return undefined;
  });
</script>

<template>
  <section class="space-y-6">
    <div class="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
      <div>
        <p class="text-sm font-medium text-primary">Рабочий кабинет</p>
        <h1 class="mt-1 text-3xl font-semibold tracking-tight text-highlighted">
          Мои заявки
        </h1>
        <p class="mt-2 text-muted">
          Здесь отображаются доступные вам заявки.
        </p>
      </div>
      <UBadge v-if="orders.length" color="neutral" variant="subtle" size="lg">
        {{ total }} {{ total === 1 ? 'заявка' : 'заявок' }}
      </UBadge>
    </div>

    <OrdersStateCard v-if="state" :state="state" />

    <div v-else class="grid gap-4">
      <OrdersOrderItem v-for="order in orders" :key="order.id" :order="order" />
    </div>
  </section>
</template>
