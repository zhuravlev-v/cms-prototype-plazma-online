<script setup lang="ts">
  const model = defineModel<string>({ default: 'actual' });
  const isDevelopment = import.meta.dev;

  const items = [
    { label: 'Текущее', value: 'actual' },
    { label: 'Подбор начат', value: 'matching' },
    { label: 'Завершена', value: 'completed' },
    { label: 'Оплачена', value: 'paid' },
    { label: 'Отменена', value: 'cancelled' },
  ];
</script>

<template>
  <div v-if="isDevelopment" class="flex flex-wrap items-center gap-2">
    <span class="text-xs text-muted">Демо-состояние</span>
    <USelect v-model="model" :items="items" value-key="value" class="w-40" />
  </div>
</template>
