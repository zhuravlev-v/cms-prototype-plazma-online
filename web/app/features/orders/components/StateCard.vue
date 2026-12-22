<script setup lang="ts">
  defineProps<{
    state: 'loading' | 'empty' | 'error';
  }>();
</script>

<template>
  <UAlert
    v-if="state === 'error'"
    color="error"
    title="Не удалось загрузить заявки"
    description="Обновите страницу или попробуйте войти снова."
  />

  <div v-else-if="state === 'loading'" class="grid gap-4">
    <UCard v-for="index in 2" :key="index">
      <div class="space-y-4">
        <USkeleton class="h-6 w-40" />
        <USkeleton class="h-4 w-72" />
        <USkeleton class="h-10 w-full" />
      </div>
    </UCard>
  </div>

  <UCard v-else class="py-10 text-center">
    <p class="text-lg font-medium text-highlighted">Заявок пока нет</p>
    <p class="mt-2 text-sm text-muted">
      Когда заявки появятся, они будут доступны в этом разделе.
    </p>
  </UCard>
</template>
