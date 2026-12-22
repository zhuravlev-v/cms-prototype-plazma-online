<script setup lang="ts">
  import type { OrderSummary } from '@cms-prototype/api-client';
  import { formatMoney } from '~/shared/format';
  import {
    paymentStatusColor,
    paymentStatusLabels,
    processingStatusColor,
    processingStatusLabels,
  } from '~/shared/status';

  defineProps<{ order: OrderSummary }>();
</script>

<template>
  <UCard>
    <div
      class="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between"
    >
      <div class="min-w-0">
        <div class="flex flex-wrap items-center gap-3">
          <NuxtLink
            :to="`/orders/${order.id}`"
            class="text-xl font-semibold text-highlighted hover:text-primary"
          >
            Заявка №{{ order.number }}
          </NuxtLink>
          <UBadge
            :color="processingStatusColor(order.processingStatus)"
            variant="subtle"
          >
            {{ processingStatusLabels[order.processingStatus] }}
          </UBadge>
        </div>
        <p class="mt-2 text-sm text-muted">
          Обработано {{ order.processedCount }} из
          {{ order.totalCount }} позиций
        </p>
      </div>

      <div
        class="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:min-w-[440px] lg:grid-cols-[1fr_1fr_auto] lg:items-center"
      >
        <div>
          <p class="text-xs uppercase tracking-wide text-dimmed">Оплата</p>
          <UBadge
            :color="paymentStatusColor(order.paymentStatus)"
            variant="subtle"
            class="mt-1"
          >
            {{ paymentStatusLabels[order.paymentStatus] }}
          </UBadge>
        </div>
        <div>
          <p class="text-xs uppercase tracking-wide text-dimmed">Сумма</p>
          <p class="mt-1 font-semibold text-highlighted">
            {{ formatMoney(order.totalKopecks, order.currency) }}
          </p>
        </div>
        <UButton
          :to="`/orders/${order.id}`"
          label="Открыть"
          trailing-icon="i-lucide-arrow-right"
          class="col-span-2 sm:col-span-1"
        />
      </div>
    </div>
  </UCard>
</template>
