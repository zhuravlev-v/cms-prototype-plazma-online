<script setup lang="ts">
  import type { OrderItem } from '@cms-prototype/api-client';
  import { formatCount, formatMoney } from '~/shared/format';
  import { pluralize } from '~/shared/pluralize';

  defineProps<{
    items: OrderItem[];
    currency: string;
    subtotalKopecks: number;
  }>();
</script>

<template>
  <UCard>
    <div
      class="flex flex-col justify-between gap-2 sm:flex-row sm:items-center"
    >
      <div>
        <h2 class="text-lg font-semibold text-highlighted">
          Подобранные товары
        </h2>
        <p class="mt-1 text-sm text-muted">
          {{ items.length }}
          {{ pluralize(items.length, ['позиция', 'позиции', 'позиций']) }}
          с подтверждённой ценой
        </p>
      </div>
      <UBadge color="success" variant="subtle">
        {{ formatMoney(subtotalKopecks, currency) }}
      </UBadge>
    </div>

    <div v-if="items.length" class="mt-5 overflow-x-auto">
      <table class="w-full min-w-[860px] text-left text-sm">
        <thead
          class="border-b border-default text-xs uppercase tracking-wide text-dimmed"
        >
          <tr>
            <th class="px-3 py-3">Товар клиента</th>
            <th class="px-3 py-3">Предложение поставщика</th>
            <th class="px-3 py-3">Количество</th>
            <th class="px-3 py-3">Цена</th>
            <th class="px-3 py-3">Сумма</th>
            <th class="px-3 py-3">Отгрузка</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-default">
          <tr v-for="item in items" :key="item.id" class="align-top">
            <td class="max-w-[230px] px-3 py-4 font-medium text-highlighted">
              {{ item.clientName }}
            </td>
            <td class="max-w-[250px] px-3 py-4 text-muted">
              <p>{{ item.supplierName || '—' }}</p>
              <p v-if="item.supplierSku" class="mt-1 text-xs text-dimmed">
                SKU {{ item.supplierSku }}
              </p>
            </td>
            <td class="whitespace-nowrap px-3 py-4 text-muted">
              {{ formatCount(item.quantity, item.unit) }}
            </td>
            <td class="whitespace-nowrap px-3 py-4 text-muted">
              {{ formatMoney(item.unitPriceKopecks, currency) }}
            </td>
            <td
              class="whitespace-nowrap px-3 py-4 font-medium text-highlighted"
            >
              {{ formatMoney(item.lineTotalKopecks, currency) }}
            </td>
            <td class="min-w-[150px] px-3 py-4 text-muted">
              {{ item.shippingEta || '—' }}
            </td>
          </tr>
        </tbody>
      </table>
    </div>
    <p
      v-else
      class="mt-5 rounded-xl bg-muted px-4 py-6 text-center text-sm text-muted"
    >
      Подобранных позиций пока нет.
    </p>
  </UCard>
</template>
