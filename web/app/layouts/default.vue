<script setup lang="ts">
  const route = useRoute();
  const isAuthPage = computed(() => route.path === '/auth');
  const colorMode = useColorMode();

  const toggleColorMode = () => {
    colorMode.preference = colorMode.value === 'dark' ? 'light' : 'dark';
  };
</script>

<template>
  <div class="min-h-screen bg-muted/30">
    <AppHeader v-if="!isAuthPage" />

    <main
      :class="
        isAuthPage
          ? 'min-h-screen'
          : 'mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:py-10'
      "
    >
      <slot />
    </main>

    <UButton
      class="fixed bottom-5 right-5 z-50 rounded-full shadow-lg"
      :icon="colorMode.value === 'dark' ? 'i-lucide-sun' : 'i-lucide-moon'"
      :aria-label="
        colorMode.value === 'dark'
          ? 'Включить светлую тему'
          : 'Включить тёмную тему'
      "
      color="neutral"
      size="lg"
      @click="toggleColorMode"
    />
  </div>
</template>
