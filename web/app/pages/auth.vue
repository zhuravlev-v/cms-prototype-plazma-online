<script setup lang="ts">
  import type { ApiError, LoginDto, RegisterDto } from '@cms-prototype/api-client';
  import {
    useAuthActions,
    useCurrentUser,
  } from '~/features/auth/composables/useAuth';

  const userQuery = useCurrentUser();
  const { loginMutation, registerMutation } = useAuthActions();
  const mode = ref<'login' | 'register'>('login');
  const errorMessage = ref('');

  const isPending = computed(
    () => loginMutation.isPending.value || registerMutation.isPending.value,
  );

  function getErrorMessage(error: unknown) {
    if (error && typeof error === 'object' && 'message' in error) {
      return String((error as ApiError).message);
    }
    return 'Не удалось выполнить запрос. Попробуйте ещё раз.';
  }

  async function submitLogin(form: LoginDto) {
    errorMessage.value = '';
    try {
      await loginMutation.mutateAsync(form);
      await userQuery.refetch();
      await navigateTo('/orders');
    } catch (error) {
      errorMessage.value = getErrorMessage(error);
    }
  }

  async function submitRegister(form: RegisterDto) {
    errorMessage.value = '';
    try {
      await registerMutation.mutateAsync(form);
      await userQuery.refetch();
      await navigateTo('/orders');
    } catch (error) {
      errorMessage.value = getErrorMessage(error);
    }
  }

  watch(
    () => userQuery.data.value,
    (user) => {
      if (user) navigateTo('/orders');
    },
    { immediate: true },
  );
</script>

<template>
  <div class="flex min-h-screen items-center justify-center px-4 py-10">
    <AuthCard>
      <AuthDomainSwitcher
        v-model="mode"
        class="mb-6"
        @update:model-value="errorMessage = ''"
      />
      <UAlert
        v-if="errorMessage"
        color="error"
        variant="subtle"
        title="Ошибка запроса"
        :description="errorMessage"
        class="mb-5"
      />

      <AuthLoginForm
        v-if="mode === 'login'"
        :loading="isPending"
        @submit="submitLogin"
      />
      <AuthRegisterForm
        v-else
        :loading="isPending"
        @submit="submitRegister"
      />
    </AuthCard>
  </div>
</template>
