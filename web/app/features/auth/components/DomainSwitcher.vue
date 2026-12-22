<script setup lang="ts">
  type AuthMode = 'login' | 'register';

  const mode = defineModel<AuthMode>({ required: true });
</script>

<template>
  <div class="grid grid-cols-2 rounded-lg bg-muted p-1">
    <button
      type="button"
      class="rounded-md px-3 py-2 text-sm font-medium transition"
      :class="
        mode === 'login'
          ? 'bg-default text-highlighted shadow-sm'
          : 'text-muted'
      "
      @click="mode = 'login'"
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
      @click="mode = 'register'"
    >
      Регистрация
    </button>
  </div>
</template>
