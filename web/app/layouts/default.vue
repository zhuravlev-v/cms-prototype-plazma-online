<script setup lang="ts">
  const route = useRoute();
  const isAuthPage = computed(() => route.path === '/auth');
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
  </div>
</template>
