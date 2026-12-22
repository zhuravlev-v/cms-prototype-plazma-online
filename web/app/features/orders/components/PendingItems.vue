<script setup lang="ts">
  import type { OrderItem } from '@cms-prototype/api-client';
  import { formatCount } from '~/shared/format';

  defineProps<{ items: OrderItem[] }>();
</script>

<template>
  <UCard>
    <div>
      <h2 class="text-lg font-semibold text-highlighted">Ожидают подбора</h2>
      <p class="mt-1 text-sm text-muted">
        По этим позициям цена и срок отгрузки появятся после подбора.
      </p>
    </div>

    <div v-if="items.length" class="mt-5 overflow-x-auto">
      <table class="w-full min-w-[620px] text-left text-sm">
        <thead
          class="border-b border-default text-xs uppercase tracking-wide text-dimmed"
        >
          <tr>
            <th class="px-3 py-3">Исходный товар клиента</th>
            <th class="px-3 py-3">Количество</th>
            <th class="px-3 py-3">Статус</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-default">
          <tr v-for="item in items" :key="item.id">
            <td class="px-3 py-4 font-medium text-highlighted">
              {{ item.clientName }}
            </td>
            <td class="whitespace-nowrap px-3 py-4 text-muted">
              {{ formatCount(item.quantity, item.unit) }}
            </td>
            <td class="px-3 py-4">
              <UBadge color="warning" variant="subtle">
                Ожидает подбора
              </UBadge>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
    <p
      v-else
      class="mt-5 rounded-xl bg-muted px-4 py-6 text-center text-sm text-muted"
    >
      Все позиции обработаны.
    </p>
  </UCard>
</template>
