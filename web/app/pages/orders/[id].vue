<script setup lang="ts">
  import {
    useInvoiceDownload,
    useOrder,
  } from '~/features/orders/composables/useOrders';
  import { applyDemoState } from '~/shared/order-presentation';

  definePageMeta({ middleware: 'auth' });

  const route = useRoute();
  const orderId = computed(() => Number(route.params.id));
  const orderQuery = useOrder(orderId);
  const invoiceMutation = useInvoiceDownload();
  const demoState = ref('actual');
  const isLoading = computed(() => orderQuery.isPending.value);
  const hasError = computed(() => orderQuery.isError.value);
  const isInvoicePending = computed(() => invoiceMutation.isPending.value);

  const order = computed(() =>
    orderQuery.data.value
      ? applyDemoState(orderQuery.data.value, demoState.value)
      : undefined,
  );

  const matchedItems = computed(
    () => order.value?.items.filter((item) => item.status === 'matched') ?? [],
  );
  const pendingItems = computed(
    () => order.value?.items.filter((item) => item.status === 'pending') ?? [],
  );
  const subtotalKopecks = computed(() =>
    matchedItems.value.reduce(
      (total, item) => total + (item.lineTotalKopecks ?? 0),
      0,
    ),
  );
  async function downloadInvoice() {
    if (!order.value) return;

    const blob = await invoiceMutation.mutateAsync(order.value.id);
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = order.value.invoice.filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  }
</script>

<template>
  <section class="space-y-6">
    <NuxtLink
      to="/orders"
      class="inline-flex items-center gap-2 text-sm font-medium text-muted hover:text-highlighted"
    >
      <UIcon name="i-lucide-arrow-left" />
      Все заявки
    </NuxtLink>

    <UAlert
      v-if="hasError"
      color="error"
      title="Заявка не найдена"
      description="Проверьте ссылку или вернитесь к списку заявок."
    />

    <div v-else-if="isLoading" class="space-y-6">
      <USkeleton class="h-10 w-72" />
      <UCard><USkeleton class="h-48 w-full" /></UCard>
      <UCard><USkeleton class="h-64 w-full" /></UCard>
    </div>

    <template v-else-if="order">
      <OrdersDetailHeader v-model="demoState" :order="order" />

      <div class="grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
        <OrdersDetailStage :order="order" />

        <OrdersDetailPaymentStatus
          :order="order"
          :subtotal-kopecks="subtotalKopecks"
          :has-pending-items="pendingItems.length > 0"
        />
      </div>

      <OrdersBuyerDetails :payer="order.payer" />

      <OrdersMatchedItems
        :items="matchedItems"
        :currency="order.currency"
        :subtotal-kopecks="subtotalKopecks"
      />

      <OrdersPendingItems :items="pendingItems" />

      <OrdersInvoice
        :invoice="order.invoice"
        :is-pending="isInvoicePending"
        @download="downloadInvoice"
      />
    </template>
  </section>
</template>
