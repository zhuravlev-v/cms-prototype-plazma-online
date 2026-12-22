<script setup lang="ts">
  import type {
    OrderPaymentStatus,
    OrderProcessingStatus,
  } from '@cms-prototype/api-client';
  import {
    paymentStatusColor,
    paymentStatusLabels,
    processingStatusColor,
    processingStatusLabels,
  } from '~/shared/status';

  const props = defineProps<{
    type: 'processing' | 'payment';
    status: OrderProcessingStatus | OrderPaymentStatus;
  }>();

  const label = computed(() =>
    props.type === 'processing'
      ? processingStatusLabels[props.status as OrderProcessingStatus]
      : paymentStatusLabels[props.status],
  );

  const color = computed(() =>
    props.type === 'processing'
      ? processingStatusColor(props.status as OrderProcessingStatus)
      : paymentStatusColor(props.status as OrderPaymentStatus),
  );
</script>

<template>
  <UBadge :color="color" variant="subtle" size="lg">
    {{ label }}
  </UBadge>
</template>
