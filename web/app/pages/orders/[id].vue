<script setup lang="ts">
  import {
    useInvoiceDownload,
    useOrder,
  } from '~/features/orders/composables/useOrders';
  import { formatCount, formatMoney } from '~/shared/format';
  import {
    getProcessingStage,
    applyDemoState,
    processingStages,
  } from '~/shared/order-presentation';

  definePageMeta({ middleware: 'auth' });

  const route = useRoute();
  const orderId = computed(() => Number(route.params.id));
  const orderQuery = useOrder(orderId);
  const invoiceMutation = useInvoiceDownload();
  const demoState = ref('actual');
  const isLoading = computed(() => orderQuery.isPending.value);
  const hasError = computed(() => orderQuery.isError.value);
  const isInvoicePending = computed(() => invoiceMutation.isPending.value);

  const order = computed(() =>
    orderQuery.data.value
      ? applyDemoState(orderQuery.data.value, demoState.value)
      : undefined,
  );

  const matchedItems = computed(
    () => order.value?.items.filter((item) => item.status === 'matched') ?? [],
  );
  const pendingItems = computed(
    () => order.value?.items.filter((item) => item.status === 'pending') ?? [],
  );
  const subtotalKopecks = computed(() =>
    matchedItems.value.reduce(
      (total, item) => total + (item.lineTotalKopecks ?? 0),
      0,
    ),
  );
  const currentStage = computed(() =>
    order.value ? getProcessingStage(order.value) : -1,
  );

  async function downloadInvoice() {
    if (!order.value) return;

    const blob = await invoiceMutation.mutateAsync(order.value.id);
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = order.value.invoice.filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  }
</script>

<template>
  <section class="space-y-6">
    <NuxtLink
      to="/orders"
      class="inline-flex items-center gap-2 text-sm font-medium text-muted hover:text-highlighted"
    >
      <UIcon name="i-lucide-arrow-left" />
      Все заявки
    </NuxtLink>

    <UAlert
      v-if="hasError"
      color="error"
      title="Заявка не найдена"
      description="Проверьте ссылку или вернитесь к списку заявок."
    />

    <div v-else-if="isLoading" class="space-y-6">
      <USkeleton class="h-10 w-72" />
      <UCard><USkeleton class="h-48 w-full" /></UCard>
      <UCard><USkeleton class="h-64 w-full" /></UCard>
    </div>

    <template v-else-if="order">
      <div class="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
        <div>
          <div class="flex flex-wrap items-center gap-3">
            <h1 class="text-3xl font-semibold tracking-tight text-highlighted">
              Заявка №{{ order.number }}
            </h1>
            <OrdersStatusBadge
              type="processing"
              :status="order.processingStatus"
            />
          </div>
          <p class="mt-2 text-muted">
            {{ order.processedCount }} из {{ order.totalCount }} позиций
            обработано
          </p>
        </div>
        <OrdersDemoStateSwitcher v-model="demoState" />
      </div>

      <div class="grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
        <UCard>
          <div class="flex items-start justify-between gap-4">
            <div>
              <h2 class="text-lg font-semibold text-highlighted">
                Обработка заявки
              </h2>
              <p class="mt-1 text-sm text-muted">
                Текущий этап подбора товаров
              </p>
            </div>
            <UBadge
              v-if="order.processingStatus === 'cancelled'"
              color="error"
              variant="subtle"
            >
              Заявка отменена
            </UBadge>
          </div>

          <div class="mt-8 grid gap-4 sm:grid-cols-5">
            <div
              v-for="(stage, index) in processingStages"
              :key="stage.key"
              class="relative flex gap-3 sm:block"
            >
              <div
                class="relative z-10 flex size-8 shrink-0 items-center justify-center rounded-full border-2 text-sm font-semibold sm:mb-3"
                :class="
                  index <= currentStage
                    ? 'border-primary bg-primary text-white'
                    : 'border-default bg-default text-muted'
                "
              >
                <UIcon
                  v-if="index < currentStage"
                  name="i-lucide-check"
                  class="size-4"
                />
                <span v-else>{{ index + 1 }}</span>
              </div>
              <div class="pt-1 sm:pt-0">
                <p
                  class="text-sm font-medium"
                  :class="
                    index <= currentStage ? 'text-highlighted' : 'text-muted'
                  "
                >
                  {{ stage.label }}
                </p>
                <p
                  v-if="index === currentStage"
                  class="mt-1 text-xs text-primary"
                >
                  Текущий этап
                </p>
              </div>
              <div
                v-if="index < processingStages.length - 1"
                class="absolute left-4 top-8 hidden h-px w-[calc(100%-1rem)] bg-default sm:block"
              />
            </div>
          </div>
        </UCard>

        <UCard>
          <div class="flex items-start justify-between gap-3">
            <div>
              <h2 class="text-lg font-semibold text-highlighted">Оплата</h2>
              <p class="mt-1 text-sm text-muted">Статус оплаты заявки</p>
            </div>
            <OrdersStatusBadge type="payment" :status="order.paymentStatus" />
          </div>
          <div class="mt-6 rounded-xl bg-muted p-4">
            <p class="text-sm text-muted">Промежуточный итог</p>
            <p class="mt-1 text-2xl font-semibold text-highlighted">
              {{ formatMoney(subtotalKopecks, order.currency) }}
            </p>
            <p class="mt-2 text-xs leading-5 text-muted">
              Итог рассчитан только по подобранным позициям и может измениться
              после завершения подбора.
            </p>
          </div>
        </UCard>
      </div>

      <UCard>
        <h2 class="text-lg font-semibold text-highlighted">
          Реквизиты покупателя
        </h2>
        <dl class="mt-5 grid gap-x-6 gap-y-4 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <dt class="text-xs uppercase tracking-wide text-dimmed">
              Организация
            </dt>
            <dd class="mt-1 text-sm text-highlighted">
              {{ order.payer.name }}
            </dd>
          </div>
          <div>
            <dt class="text-xs uppercase tracking-wide text-dimmed">
              ИНН / КПП
            </dt>
            <dd class="mt-1 text-sm text-highlighted">
              {{ order.payer.inn }} / {{ order.payer.kpp }}
            </dd>
          </div>
          <div>
            <dt class="text-xs uppercase tracking-wide text-dimmed">Email</dt>
            <dd class="mt-1 break-all text-sm text-highlighted">
              {{ order.payer.email }}
            </dd>
          </div>
          <div class="sm:col-span-2 lg:col-span-3">
            <dt class="text-xs uppercase tracking-wide text-dimmed">Адрес</dt>
            <dd class="mt-1 text-sm text-highlighted">
              {{ order.payer.address }}
            </dd>
          </div>
        </dl>
        <UAlert
          v-if="order.payer.isFictional"
          color="warning"
          variant="subtle"
          :description="order.payer.note"
          class="mt-5"
        />
      </UCard>

      <UCard>
        <div
          class="flex flex-col justify-between gap-2 sm:flex-row sm:items-center"
        >
          <div>
            <h2 class="text-lg font-semibold text-highlighted">
              Подобранные товары
            </h2>
            <p class="mt-1 text-sm text-muted">
              {{ matchedItems.length }}
              {{ matchedItems.length === 1 ? 'позиция' : 'позиций' }} с
              подтверждённой ценой
            </p>
          </div>
          <UBadge color="success" variant="subtle">
            {{ formatMoney(subtotalKopecks, order.currency) }}
          </UBadge>
        </div>

        <div v-if="matchedItems.length" class="mt-5 overflow-x-auto">
          <table class="w-full min-w-[860px] text-left text-sm">
            <thead
              class="border-b border-default text-xs uppercase tracking-wide text-dimmed"
            >
              <tr>
                <th class="px-3 py-3">Товар клиента</th>
                <th class="px-3 py-3">Предложение поставщика</th>
                <th class="px-3 py-3">Количество</th>
                <th class="px-3 py-3">Цена</th>
                <th class="px-3 py-3">Сумма</th>
                <th class="px-3 py-3">Отгрузка</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-default">
              <tr v-for="item in matchedItems" :key="item.id" class="align-top">
                <td
                  class="max-w-[230px] px-3 py-4 font-medium text-highlighted"
                >
                  {{ item.clientName }}
                </td>
                <td class="max-w-[250px] px-3 py-4 text-muted">
                  <p>{{ item.supplierName || '—' }}</p>
                  <p v-if="item.supplierSku" class="mt-1 text-xs text-dimmed">
                    SKU {{ item.supplierSku }}
                  </p>
                </td>
                <td class="whitespace-nowrap px-3 py-4 text-muted">
                  {{ formatCount(item.quantity, item.unit) }}
                </td>
                <td class="whitespace-nowrap px-3 py-4 text-muted">
                  {{ formatMoney(item.unitPriceKopecks, order.currency) }}
                </td>
                <td
                  class="whitespace-nowrap px-3 py-4 font-medium text-highlighted"
                >
                  {{ formatMoney(item.lineTotalKopecks, order.currency) }}
                </td>
                <td class="min-w-[150px] px-3 py-4 text-muted">
                  {{ item.shippingEta || '—' }}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <p
          v-else
          class="mt-5 rounded-xl bg-muted px-4 py-6 text-center text-sm text-muted"
        >
          Подобранных позиций пока нет.
        </p>
      </UCard>

      <UCard>
        <div>
          <h2 class="text-lg font-semibold text-highlighted">
            Ожидают подбора
          </h2>
          <p class="mt-1 text-sm text-muted">
            По этим позициям цена и срок отгрузки появятся после подбора.
          </p>
        </div>

        <div v-if="pendingItems.length" class="mt-5 overflow-x-auto">
          <table class="w-full min-w-[620px] text-left text-sm">
            <thead
              class="border-b border-default text-xs uppercase tracking-wide text-dimmed"
            >
              <tr>
                <th class="px-3 py-3">Исходный товар клиента</th>
                <th class="px-3 py-3">Количество</th>
                <th class="px-3 py-3">Статус</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-default">
              <tr v-for="item in pendingItems" :key="item.id">
                <td class="px-3 py-4 font-medium text-highlighted">
                  {{ item.clientName }}
                </td>
                <td class="whitespace-nowrap px-3 py-4 text-muted">
                  {{ formatCount(item.quantity, item.unit) }}
                </td>
                <td class="px-3 py-4">
                  <UBadge color="warning" variant="subtle">
                    Ожидает подбора
                  </UBadge>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <p
          v-else
          class="mt-5 rounded-xl bg-muted px-4 py-6 text-center text-sm text-muted"
        >
          Все позиции обработаны.
        </p>
      </UCard>

      <UCard class="border-primary/30">
        <div
          class="flex flex-col justify-between gap-5 sm:flex-row sm:items-center"
        >
          <div>
            <div class="flex items-center gap-2">
              <UIcon name="i-lucide-file-text" class="size-5 text-primary" />
              <h2 class="text-lg font-semibold text-highlighted">
                Счёт на оплату
              </h2>
            </div>
            <p class="mt-2 text-sm text-muted">
              {{ order.invoice.number }} · {{ order.invoice.filename }}
            </p>
            <p class="mt-1 text-xs text-dimmed">
              {{ order.invoice.note }}
            </p>
          </div>
          <UButton
            label="Скачать PDF"
            icon="i-lucide-download"
            :loading="isInvoicePending"
            @click="downloadInvoice"
          />
        </div>
      </UCard>
    </template>
  </section>
</template>
