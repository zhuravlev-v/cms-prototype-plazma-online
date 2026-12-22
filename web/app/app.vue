<script setup lang="ts">
  import {
    useAuthActions,
    useCurrentUser,
  } from '~/features/auth/composables/useAuth';

  useHead({
    meta: [
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
    ],
    link: [{ rel: 'icon', href: '/favicon.ico' }],
    htmlAttrs: { lang: 'ru' },
  });

  const title = 'Кабинет покупателя';
  const description = 'Отслеживание заявок, подбор товаров и учебные счета.';
  const route = useRoute();
  const userQuery = useCurrentUser();
  const { logoutMutation } = useAuthActions();

  useSeoMeta({
    title,
    description,
    ogTitle: title,
    ogDescription: description,
  });

  const isAuthPage = computed(() => route.path === '/auth');
  const userName = computed(() => userQuery.data.value?.name ?? 'Покупатель');
  const isLogoutPending = computed(() => logoutMutation.isPending.value);

  async function logout() {
    await logoutMutation.mutateAsync();
    await navigateTo('/auth');
  }
</script>

<template>
  <UApp>
    <div class="min-h-screen bg-muted/30">
      <header v-if="!isAuthPage" class="border-b border-default bg-default">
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
            <span class="hidden text-sm text-muted sm:inline">{{
              userName
            }}</span>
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

      <main
        :class="
          isAuthPage
            ? 'min-h-screen'
            : 'mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:py-10'
        "
      >
        <NuxtPage />
      </main>
    </div>
  </UApp>
</template>
