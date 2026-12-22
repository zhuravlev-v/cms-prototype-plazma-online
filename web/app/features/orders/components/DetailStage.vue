<script setup lang="ts">
  import type { Order } from '@cms-prototype/api-client';
  import {
    getProcessingStage,
    processingStages,
  } from '~/shared/order-presentation';

  const props = defineProps<{
    order: Pick<Order, 'processingStatus' | 'processedCount' | 'totalCount'>;
  }>();

  const currentStage = computed(() => getProcessingStage(props.order));
</script>

<template>
  <UCard>
    <div class="flex items-start justify-between gap-4">
      <div>
        <h2 class="text-lg font-semibold text-highlighted">Обработка заявки</h2>
        <p class="mt-1 text-sm text-muted">Текущий этап подбора товаров</p>
      </div>
      <UBadge
        v-if="order.processingStatus === 'cancelled'"
        color="error"
        variant="subtle"
      >
        Заявка отменена
      </UBadge>
    </div>

    <div class="mt-8 grid gap-4 sm:grid-cols-5">
      <div
        v-for="(stage, index) in processingStages"
        :key="stage.key"
        class="relative flex gap-3 sm:block"
      >
        <div
          class="relative z-10 flex size-8 shrink-0 items-center justify-center rounded-full border-2 text-sm font-semibold sm:mb-3"
          :class="
            index <= currentStage
              ? 'border-primary bg-primary text-white'
              : 'border-default bg-default text-muted'
          "
        >
          <UIcon
            v-if="index < currentStage"
            name="i-lucide-check"
            class="size-4"
          />
          <span v-else>{{ index + 1 }}</span>
        </div>
        <div class="pt-1 sm:pt-0">
          <p
            class="text-sm font-medium"
            :class="index <= currentStage ? 'text-highlighted' : 'text-muted'"
          >
            {{ stage.label }}
          </p>
        </div>
        <div
          v-if="index < processingStages.length - 1"
          class="absolute left-4 top-8 hidden h-px w-[calc(100%-1rem)] bg-default sm:block"
        />
      </div>
    </div>
  </UCard>
</template>
