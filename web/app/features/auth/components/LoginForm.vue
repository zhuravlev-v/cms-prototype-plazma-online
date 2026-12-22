<script setup lang="ts">
  import type { LoginDto } from '@cms-prototype/api-client';

  defineProps<{ loading: boolean }>();

  const emit = defineEmits<{ submit: [form: LoginDto] }>();

  const form = reactive<LoginDto>({
    email: 'user@user.com',
    password: 'user123',
  });
</script>

<template>
  <form class="space-y-4" @submit.prevent="emit('submit', { ...form })">
    <label class="block space-y-1.5">
      <span class="text-sm font-medium text-highlighted">Email</span>
      <UInput
        v-model="form.email"
        type="email"
        autocomplete="email"
        size="lg"
        class="w-full"
      />
    </label>
    <label class="block space-y-1.5">
      <span class="text-sm font-medium text-highlighted">Пароль</span>
      <UInput
        v-model="form.password"
        type="password"
        autocomplete="current-password"
        size="lg"
        class="w-full"
      />
    </label>
    <UAlert
      color="primary"
      variant="subtle"
      title="Демо-доступ"
      description="user@user.com / user123"
    />
    <UButton
      type="submit"
      label="Войти"
      block
      size="lg"
      :loading="loading"
    />
  </form>
</template>
