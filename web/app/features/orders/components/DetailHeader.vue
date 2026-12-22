<script setup lang="ts">
  import type { OrderSummary } from '@cms-prototype/api-client';

  defineProps<{ order: OrderSummary }>();
  const demoState = defineModel<string>({ default: 'actual' });
</script>

<template>
  <div class="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
    <div>
      <div class="flex flex-wrap items-center gap-3">
        <h1 class="text-3xl font-semibold tracking-tight text-highlighted">
          Заявка №{{ order.number }}
        </h1>
        <OrdersStatusBadge type="processing" :status="order.processingStatus" />
      </div>
      <p class="mt-2 text-muted">
        {{ order.processedCount }} из {{ order.totalCount }} позиций обработано
      </p>
    </div>
    <OrdersDemoStateSwitcher v-model="demoState" />
  </div>
</template>
