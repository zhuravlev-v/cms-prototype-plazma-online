<script setup lang="ts">
  import type { RegisterDto } from '@cms-prototype/api-client';

  defineProps<{ loading: boolean }>();

  const emit = defineEmits<{ submit: [form: RegisterDto] }>();
  const form = reactive<RegisterDto>({
    name: '',
    email: '',
    inn: '',
    kpp: '',
    address: '',
    password: '',
  });
</script>

<template>
  <form class="space-y-4" @submit.prevent="emit('submit', { ...form })">
    <label class="block space-y-1.5">
      <span class="text-sm font-medium text-highlighted"
        >Название организации</span
      >
      <UInput
        v-model="form.name"
        autocomplete="organization"
        size="lg"
        class="w-full"
        required
      />
    </label>
    <label class="block space-y-1.5">
      <span class="text-sm font-medium text-highlighted">Email</span>
      <UInput
        v-model="form.email"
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
          v-model="form.inn"
          inputmode="numeric"
          size="lg"
          class="w-full"
          required
        />
      </label>
      <label class="block space-y-1.5">
        <span class="text-sm font-medium text-highlighted">КПП</span>
        <UInput
          v-model="form.kpp"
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
        v-model="form.address"
        autocomplete="street-address"
        size="lg"
        class="w-full"
      />
    </label>
    <label class="block space-y-1.5">
      <span class="text-sm font-medium text-highlighted">Пароль</span>
      <UInput
        v-model="form.password"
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
      :loading="loading"
    />
  </form>
</template>
