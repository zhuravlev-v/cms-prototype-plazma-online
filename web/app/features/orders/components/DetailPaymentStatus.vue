<script setup lang="ts">
  import type { OrderSummary } from '@cms-prototype/api-client';
  import { formatMoney } from '~/shared/format';

  defineProps<{
    order: Pick<OrderSummary, 'paymentStatus' | 'currency'>;
    subtotalKopecks: number;
    hasPendingItems: boolean;
  }>();
</script>

<template>
  <UCard>
    <div class="flex items-start justify-between gap-3">
      <div>
        <h2 class="text-lg font-semibold text-highlighted">Оплата</h2>
        <p class="mt-1 text-sm text-muted">Статус оплаты заявки</p>
      </div>
      <OrdersStatusBadge type="payment" :status="order.paymentStatus" />
    </div>
    <div class="mt-6 rounded-xl bg-muted p-4">
      <div class="flex items-center gap-1.5">
        <p class="text-sm text-muted">
          {{ hasPendingItems ? 'Промежуточный итог' : 'Итог' }}
        </p>
        <UTooltip
          :text="
            hasPendingItems
              ? 'Итог рассчитан только по подобранным позициям и может измениться после завершения подбора.'
              : 'Итог рассчитан по подобранным позициям.'
          "
        >
          <UIcon
            name="i-lucide-circle-help"
            class="size-4 cursor-help text-muted"
            aria-label="Информация об итоговой сумме"
          />
        </UTooltip>
      </div>
      <p class="mt-1 text-2xl font-semibold text-highlighted">
        {{ formatMoney(subtotalKopecks, order.currency) }}
      </p>
    </div>
  </UCard>
</template>
