<script setup lang="ts">
  import type {
    ApiError,
    LoginDto,
    RegisterDto,
  } from '@cms-prototype/api-client';
  import {
    useAuthActions,
    useCurrentUser,
  } from '~/features/auth/composables/useAuth';

  const userQuery = useCurrentUser();
  const { loginMutation, registerMutation } = useAuthActions();
  const mode = ref<'login' | 'register'>('login');
  const errorMessage = ref('');

  const loginForm = reactive<LoginDto>({
    email: 'demo@example.com',
    password: 'demo1234',
  });

  const registerForm = reactive<RegisterDto>({
    name: '',
    email: '',
    inn: '',
    kpp: '',
    address: '',
    password: '',
  });

  const isPending = computed(
    () => loginMutation.isPending.value || registerMutation.isPending.value,
  );

  function getErrorMessage(error: unknown) {
    if (error && typeof error === 'object' && 'message' in error) {
      return String((error as ApiError).message);
    }
    return 'Не удалось выполнить запрос. Попробуйте ещё раз.';
  }

  async function submitLogin() {
    errorMessage.value = '';
    try {
      await loginMutation.mutateAsync({ ...loginForm });
      await userQuery.refetch();
      await navigateTo('/orders');
    } catch (error) {
      errorMessage.value = getErrorMessage(error);
    }
  }

  async function submitRegister() {
    errorMessage.value = '';
    try {
      await registerMutation.mutateAsync({ ...registerForm });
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
    <UCard class="w-full max-w-md">
      <div class="mb-8">
        <div
          class="mb-4 flex size-11 items-center justify-center rounded-2xl bg-primary text-lg font-bold text-white"
        >
          П
        </div>
        <h1 class="text-2xl font-semibold tracking-tight text-highlighted">
          Кабинет покупателя
        </h1>
        <p class="mt-2 text-sm text-muted">
          Войдите, чтобы увидеть заявки и документы.
        </p>
      </div>

      <div class="mb-6 grid grid-cols-2 rounded-lg bg-muted p-1">
        <button
          type="button"
          class="rounded-md px-3 py-2 text-sm font-medium transition"
          :class="
            mode === 'login'
              ? 'bg-default text-highlighted shadow-sm'
              : 'text-muted'
          "
          @click="
            mode = 'login';
            errorMessage = '';
          "
        >
          Вход
        </button>
        <button
          type="button"
          class="rounded-md px-3 py-2 text-sm font-medium transition"
          :class="
            mode === 'register'
              ? 'bg-default text-highlighted shadow-sm'
              : 'text-muted'
          "
          @click="
            mode = 'register';
            errorMessage = '';
          "
        >
          Регистрация
        </button>
      </div>

      <UAlert
        v-if="errorMessage"
        color="error"
        variant="subtle"
        title="Не удалось выполнить запрос"
        :description="errorMessage"
        class="mb-5"
      />

      <form
        v-if="mode === 'login'"
        class="space-y-4"
        @submit.prevent="submitLogin"
      >
        <label class="block space-y-1.5">
          <span class="text-sm font-medium text-highlighted">Email</span>
          <UInput
            v-model="loginForm.email"
            type="email"
            autocomplete="email"
            size="lg"
            class="w-full"
          />
        </label>
        <label class="block space-y-1.5">
          <span class="text-sm font-medium text-highlighted">Пароль</span>
          <UInput
            v-model="loginForm.password"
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
          :loading="isPending"
        />
      </form>

      <form v-else class="space-y-4" @submit.prevent="submitRegister">
        <label class="block space-y-1.5">
          <span class="text-sm font-medium text-highlighted"
            >Название организации</span
          >
          <UInput
            v-model="registerForm.name"
            autocomplete="organization"
            size="lg"
            class="w-full"
            required
          />
        </label>
        <label class="block space-y-1.5">
          <span class="text-sm font-medium text-highlighted">Email</span>
          <UInput
            v-model="registerForm.email"
            type="email"
            autocomplete="email"
            size="lg"
            class="w-full"
            required
          />
        </label>
        <div class="grid gap-4 sm:grid-cols-2">
          <label class="block space-y-1.5">
            <span class="text-sm font-medium text-highlighted">ИНН</span>
            <UInput
              v-model="registerForm.inn"
              inputmode="numeric"
              size="lg"
              class="w-full"
              required
            />
          </label>
          <label class="block space-y-1.5">
            <span class="text-sm font-medium text-highlighted">КПП</span>
            <UInput
              v-model="registerForm.kpp"
              inputmode="numeric"
              size="lg"
              class="w-full"
              required
            />
          </label>
        </div>
        <label class="block space-y-1.5">
          <span class="text-sm font-medium text-highlighted">Адрес</span>
          <UInput
            v-model="registerForm.address"
            autocomplete="street-address"
            size="lg"
            class="w-full"
          />
        </label>
        <label class="block space-y-1.5">
          <span class="text-sm font-medium text-highlighted">Пароль</span>
          <UInput
            v-model="registerForm.password"
            type="password"
            autocomplete="new-password"
            size="lg"
            class="w-full"
            minlength="6"
            required
          />
        </label>
        <UButton
          type="submit"
          label="Зарегистрироваться"
          block
          size="lg"
          :loading="isPending"
        />
      </form>
    </UCard>
  </div>
</template>
