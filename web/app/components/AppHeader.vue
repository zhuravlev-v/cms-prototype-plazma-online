<script setup lang="ts">
  import {
    useAuthActions,
    useCurrentUser,
  } from '~/features/auth/composables/useAuth';

  const userQuery = useCurrentUser();
  const { logoutMutation } = useAuthActions();

  const userName = computed(() => userQuery.data.value?.name ?? 'Покупатель');
  const isLogoutPending = computed(() => logoutMutation.isPending.value);

  async function logout() {
    await logoutMutation.mutateAsync();
    await navigateTo('/auth');
  }
</script>

<template>
  <header class="border-b border-default bg-default">
    <div
      class="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4 sm:px-6"
    >
      <NuxtLink
        to="/orders"
        class="flex items-center gap-3 font-semibold text-highlighted"
      >
        <span
          class="flex size-9 items-center justify-center rounded-xl bg-primary text-white"
          >П</span
        >
        <span>Кабинет покупателя</span>
      </NuxtLink>

      <div class="flex items-center gap-3">
        <span class="hidden text-sm text-muted sm:inline">{{ userName }}</span>
        <UButton
          label="Выйти"
          color="neutral"
          variant="ghost"
          :loading="isLogoutPending"
          @click="logout"
        />
      </div>
    </div>
  </header>
</template>
