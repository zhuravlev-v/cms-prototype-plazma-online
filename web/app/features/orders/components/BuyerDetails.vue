<script setup lang="ts">
  import type { Order } from '@cms-prototype/api-client';

  defineProps<{ payer: Order['payer'] }>();
</script>

<template>
  <UCard>
    <h2 class="text-lg font-semibold text-highlighted">Реквизиты покупателя</h2>
    <dl class="mt-5 grid gap-x-6 gap-y-4 sm:grid-cols-2 lg:grid-cols-3">
      <div>
        <dt class="text-xs uppercase tracking-wide text-dimmed">Организация</dt>
        <dd class="mt-1 text-sm text-highlighted">
          {{ payer.name }}
        </dd>
      </div>
      <div>
        <dt class="text-xs uppercase tracking-wide text-dimmed">ИНН / КПП</dt>
        <dd class="mt-1 text-sm text-highlighted">
          {{ payer.inn }} / {{ payer.kpp }}
        </dd>
      </div>
      <div>
        <dt class="text-xs uppercase tracking-wide text-dimmed">Email</dt>
        <dd class="mt-1 break-all text-sm text-highlighted">
          {{ payer.email }}
        </dd>
      </div>
      <div class="sm:col-span-2 lg:col-span-3">
        <dt class="text-xs uppercase tracking-wide text-dimmed">Адрес</dt>
        <dd class="mt-1 text-sm text-highlighted">
          {{ payer.address }}
        </dd>
      </div>
    </dl>
    <UAlert
      v-if="payer.note"
      color="warning"
      variant="subtle"
      :description="payer.note"
      class="mt-5"
    />
  </UCard>
</template>
