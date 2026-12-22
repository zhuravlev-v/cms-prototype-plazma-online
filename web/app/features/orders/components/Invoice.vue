<script setup lang="ts">
  import type { Order } from '@cms-prototype/api-client';

  defineProps<{
    invoice: Order['invoice'];
    processingStatus: Order['processingStatus'];
    isPending: boolean;
  }>();

  defineEmits<{
    download: [];
  }>();
</script>

<template>
  <UCard class="border-primary/30">
    <div
      class="flex flex-col justify-between gap-5 sm:flex-row sm:items-center"
    >
      <div>
        <div class="flex items-center gap-2">
          <UIcon name="i-lucide-file-text" class="size-5 text-primary" />
          <h2 class="text-lg font-semibold text-highlighted">Счёт на оплату</h2>
        </div>
        <p class="mt-2 text-sm text-muted">
          {{ invoice.number }} · {{ invoice.filename }}
        </p>
        <p v-if="!invoice.isAvailable" class="mt-1 text-xs text-dimmed">
          {{
            processingStatus === 'cancelled'
              ? 'Счёт недоступен для отменённой заявки.'
              : 'Счёт появится после подбора всех позиций заявки.'
          }}
        </p>
      </div>
      <UButton
        label="Скачать PDF"
        icon="i-lucide-download"
        :loading="isPending"
        :disabled="!invoice.isAvailable"
        @click="$emit('download')"
      />
    </div>
  </UCard>
</template>
