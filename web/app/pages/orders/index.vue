<script setup lang="ts">
  import { useOrders } from '~/features/orders/composables/useOrders';
  import { formatMoney } from '~/shared/format';
  import {
    paymentStatusColor,
    paymentStatusLabels,
    processingStatusColor,
    processingStatusLabels,
  } from '~/shared/status';

  definePageMeta({ middleware: 'auth' });

  const ordersQuery = useOrders();
  const isLoading = computed(() => ordersQuery.isPending.value);
  const hasError = computed(() => ordersQuery.isError.value);
  const orders = computed(() => ordersQuery.data.value?.items ?? []);
  const total = computed(() => ordersQuery.data.value?.total ?? 0);
</script>

<template>
  <section class="space-y-6">
    <div class="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
      <div>
        <p class="text-sm font-medium text-primary">Рабочий кабинет</p>
        <h1 class="mt-1 text-3xl font-semibold tracking-tight text-highlighted">
          Мои заявки
        </h1>
        <p class="mt-2 text-muted">
          Здесь отображаются заявки и документы, доступные вашему аккаунту.
        </p>
      </div>
      <UBadge v-if="orders.length" color="neutral" variant="subtle" size="lg">
        {{ total }} {{ total === 1 ? 'заявка' : 'заявок' }}
      </UBadge>
    </div>

    <UAlert
      v-if="hasError"
      color="error"
      title="Не удалось загрузить заявки"
      description="Обновите страницу или попробуйте войти снова."
    />

    <div v-else-if="isLoading" class="grid gap-4">
      <UCard v-for="index in 2" :key="index">
        <div class="space-y-4">
          <USkeleton class="h-6 w-40" />
          <USkeleton class="h-4 w-72" />
          <USkeleton class="h-10 w-full" />
        </div>
      </UCard>
    </div>

    <UCard v-else-if="!orders.length" class="py-10 text-center">
      <p class="text-lg font-medium text-highlighted">Заявок пока нет</p>
      <p class="mt-2 text-sm text-muted">
        Когда заявка появится, она будет доступна в этом разделе.
      </p>
    </UCard>

    <div v-else class="grid gap-4">
      <UCard v-for="order in orders" :key="order.id">
        <div
          class="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between"
        >
          <div class="min-w-0">
            <div class="flex flex-wrap items-center gap-3">
              <NuxtLink
                :to="`/orders/${order.id}`"
                class="text-xl font-semibold text-highlighted hover:text-primary"
              >
                Заявка №{{ order.number }}
              </NuxtLink>
              <UBadge
                :color="processingStatusColor(order.processingStatus)"
                variant="subtle"
              >
                {{ processingStatusLabels[order.processingStatus] }}
              </UBadge>
            </div>
            <p class="mt-2 text-sm text-muted">
              Обработано {{ order.processedCount }} из
              {{ order.totalCount }} позиций
            </p>
          </div>

          <div
            class="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:min-w-[440px] lg:grid-cols-[1fr_1fr_auto] lg:items-center"
          >
            <div>
              <p class="text-xs uppercase tracking-wide text-dimmed">Оплата</p>
              <UBadge
                :color="paymentStatusColor(order.paymentStatus)"
                variant="subtle"
                class="mt-1"
              >
                {{ paymentStatusLabels[order.paymentStatus] }}
              </UBadge>
            </div>
            <div>
              <p class="text-xs uppercase tracking-wide text-dimmed">Сумма</p>
              <p class="mt-1 font-semibold text-highlighted">
                {{ formatMoney(order.totalKopecks, order.currency) }}
              </p>
            </div>
            <UButton
              :to="`/orders/${order.id}`"
              label="Открыть"
              trailing-icon="i-lucide-arrow-right"
              class="col-span-2 sm:col-span-1"
            />
          </div>
        </div>
      </UCard>
    </div>
  </section>
</template>
