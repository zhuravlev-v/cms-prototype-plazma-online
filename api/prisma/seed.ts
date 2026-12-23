import { PrismaPg } from '@prisma/adapter-pg';
import { config } from 'dotenv';
import { scrypt } from 'node:crypto';
import { promisify } from 'node:util';
import { fileURLToPath } from 'node:url';
import { Prisma, PrismaClient } from '../src/generated/prisma/client.js';

config({ path: fileURLToPath(new URL('../../.env', import.meta.url)) });

const databaseUrl = process.env.DATABASE_URL;
if (!databaseUrl) {
  throw new Error('DATABASE_URL is required to seed PostgreSQL');
}

const prisma = new PrismaClient({
  adapter: new PrismaPg({ connectionString: databaseUrl })
});
const scryptAsync = promisify(scrypt);

const payer = {
  payerName: 'ООО Учебный покупатель',
  payerInn: '0000000000',
  payerKpp: '000000000',
  payerAddress: 'Учебный адрес, дом 0',
  payerEmail: 'buyer@example.com'
};

const partialItems: Prisma.OrderItemCreateWithoutOrderInput[] = [
  {
    clientName: 'Труба НПВХ для наружной канализации SN4 Ду110, 3 м',
    supplierName: 'Труба ПВХ Sinikon DN110×3,2 SN4, 3000 мм',
    supplierSku: 'DEMO-001',
    quantity: 8,
    unit: 'шт.',
    unitPriceKopecks: 203_800,
    lineTotalKopecks: 1_630_400,
    shippingEta: '2-3 рабочих дня после оплаты',
    status: 'matched'
  },
  {
    clientName: 'Труба НПВХ SN4 Ду110, 2 м',
    supplierName: 'Труба ПВХ для наружной канализации DN110 SN4, 2000 мм',
    supplierSku: 'DEMO-002',
    quantity: 32,
    unit: 'шт.',
    unitPriceKopecks: 90_500,
    lineTotalKopecks: 2_896_000,
    shippingEta: '2-3 рабочих дня после оплаты',
    status: 'matched'
  },
  {
    clientName: 'Отвод DN110 45°',
    supplierName: 'Отвод ПВХ для наружной канализации DN110, 45°',
    supplierSku: 'DEMO-003',
    quantity: 12,
    unit: 'шт.',
    unitPriceKopecks: 41_000,
    lineTotalKopecks: 492_000,
    shippingEta: '2-3 рабочих дня после оплаты',
    status: 'matched'
  },
  {
    clientName: 'Отвод DN110 87°',
    supplierName: 'Отвод ПВХ для наружной канализации DN110, 87°',
    supplierSku: 'DEMO-004',
    quantity: 10,
    unit: 'шт.',
    unitPriceKopecks: 45_500,
    lineTotalKopecks: 455_000,
    shippingEta: '2-3 рабочих дня после оплаты',
    status: 'matched'
  },
  {
    clientName: 'Тройник DN110 45°',
    supplierName: 'Тройник ПВХ для наружной канализации DN110, 45°',
    supplierSku: 'DEMO-005',
    quantity: 6,
    unit: 'шт.',
    unitPriceKopecks: 98_000,
    lineTotalKopecks: 588_000,
    shippingEta: '2-3 рабочих дня после оплаты',
    status: 'matched'
  },
  {
    clientName: 'Муфта DN110',
    supplierName: 'Муфта ПВХ соединительная для наружной канализации DN110',
    supplierSku: 'DEMO-006',
    quantity: 14,
    unit: 'шт.',
    unitPriceKopecks: 26_500,
    lineTotalKopecks: 371_000,
    shippingEta: '2-3 рабочих дня после оплаты',
    status: 'matched'
  },
  {
    clientName: 'Заглушка DN110',
    supplierName: 'Заглушка ПВХ для наружной канализации DN110',
    supplierSku: 'DEMO-007',
    quantity: 8,
    unit: 'шт.',
    unitPriceKopecks: 19_000,
    lineTotalKopecks: 152_000,
    shippingEta: '2-3 рабочих дня после оплаты',
    status: 'matched'
  },
  {
    clientName: 'Труба DN160, 3 м',
    supplierName: 'Труба ПВХ для наружной канализации DN160 SN4, 3000 мм',
    supplierSku: 'DEMO-008',
    quantity: 10,
    unit: 'шт.',
    unitPriceKopecks: 487_000,
    lineTotalKopecks: 4_870_000,
    shippingEta: '5-7 рабочих дней после оплаты',
    status: 'matched'
  },
  {
    clientName: 'Клапан обратный DN110',
    supplierName: 'Клапан обратный канализационный DN110',
    supplierSku: 'DEMO-009',
    quantity: 2,
    unit: 'шт.',
    unitPriceKopecks: 862_100,
    lineTotalKopecks: 1_724_200,
    shippingEta: '5-7 рабочих дней после оплаты',
    status: 'matched'
  },
  {
    clientName: 'Тройник DN160/110 45°',
    quantity: 4,
    unit: 'шт.',
    status: 'pending'
  }
];

const pendingItem = (
  clientName: string,
  quantity: number
): Prisma.OrderItemCreateWithoutOrderInput => ({
  clientName,
  quantity,
  unit: 'шт.',
  status: 'pending'
});

const matchedItem = (
  clientName: string,
  supplierName: string,
  supplierSku: string,
  quantity: number,
  unitPriceKopecks: number,
  shippingEta: string
): Prisma.OrderItemCreateWithoutOrderInput => ({
  clientName,
  supplierName,
  supplierSku,
  quantity,
  unit: 'шт.',
  unitPriceKopecks,
  lineTotalKopecks: quantity * unitPriceKopecks,
  shippingEta,
  status: 'matched'
});

type DemoOrder = Omit<Prisma.OrderUncheckedCreateInput, 'ownerId' | 'items'> & {
  items: Prisma.OrderItemCreateWithoutOrderInput[];
};

const orders: DemoOrder[] = [
  {
    id: 853933,
    number: '853933',
    processingStatus: 'processing',
    processingStage: 'partially_matched',
    paymentStatus: 'unpaid',
    currency: 'RUB',
    ...payer,
    items: partialItems
  },
  {
    id: 853934,
    number: '853934',
    processingStatus: 'processing',
    processingStage: 'received',
    paymentStatus: 'unpaid',
    currency: 'RUB',
    ...payer,
    items: [
      pendingItem('Труба НПВХ SN4 Ду160, 2 м', 12),
      pendingItem('Отвод DN160 45°', 8)
    ]
  },
  {
    id: 853935,
    number: '853935',
    processingStatus: 'processing',
    processingStage: 'matching',
    paymentStatus: 'unpaid',
    currency: 'RUB',
    ...payer,
    items: [
      pendingItem('Муфта ремонтная DN110', 20),
      pendingItem('Ревизия наружная DN110', 6)
    ]
  },
  {
    id: 853936,
    number: '853936',
    processingStatus: 'processing',
    processingStage: 'ready_for_payment',
    paymentStatus: 'unpaid',
    currency: 'RUB',
    ...payer,
    items: [
      matchedItem(
        'Труба НПВХ SN4 Ду110, 3 м',
        'Труба ПВХ DN110 SN4, 3000 мм',
        'DEMO-101',
        12,
        203_800,
        '2-3 рабочих дня после оплаты'
      ),
      matchedItem(
        'Отвод DN110 45°',
        'Отвод ПВХ DN110, 45°',
        'DEMO-102',
        16,
        41_000,
        '2-3 рабочих дня после оплаты'
      ),
      matchedItem(
        'Муфта DN110',
        'Муфта ПВХ DN110',
        'DEMO-103',
        10,
        26_500,
        '2-3 рабочих дня после оплаты'
      )
    ]
  },
  {
    id: 853937,
    number: '853937',
    processingStatus: 'completed',
    processingStage: 'fulfilled',
    paymentStatus: 'paid',
    currency: 'RUB',
    ...payer,
    items: [
      matchedItem(
        'Труба НПВХ SN4 Ду160, 3 м',
        'Труба ПВХ DN160 SN4, 3000 мм',
        'DEMO-201',
        8,
        487_000,
        'Отгружено'
      ),
      matchedItem(
        'Клапан обратный DN110',
        'Клапан обратный канализационный DN110',
        'DEMO-202',
        2,
        862_100,
        'Отгружено'
      )
    ]
  },
  {
    id: 853938,
    number: '853938',
    processingStatus: 'cancelled',
    processingStage: 'partially_matched',
    paymentStatus: 'refunded',
    currency: 'RUB',
    ...payer,
    items: [
      matchedItem(
        'Заглушка DN110',
        'Заглушка ПВХ DN110',
        'DEMO-301',
        8,
        19_000,
        'Заявка отменена'
      ),
      pendingItem('Тройник DN160/110 45°', 4)
    ]
  }
];

async function main(): Promise<void> {
  const salt = 'cms-prototype-seed-salt';
  const passwordHash = (
    (await scryptAsync('user123', salt, 64)) as Buffer
  ).toString('hex');

  await prisma.user.createMany({
    data: [
      {
        name: 'user',
        email: 'user@user.com',
        inn: '0000000000',
        kpp: '000000000',
        passwordHash,
        passwordSalt: salt
      }
    ],
    skipDuplicates: true
  });

  const user = await prisma.user.findUniqueOrThrow({
    where: { email: 'user@user.com' }
  });

  for (const order of orders) {
    const { items, ...data } = order;
    try {
      await prisma.order.create({
        data: {
          ...data,
          ownerId: user.id,
          items: { create: items }
        }
      });
    } catch (error) {
      if (
        !(error instanceof Prisma.PrismaClientKnownRequestError) ||
        error.code !== 'P2002' ||
        !(await prisma.order.findUnique({ where: { number: order.number } }))
      ) {
        throw error;
      }
    }
  }
}

try {
  await main();
} finally {
  await prisma.$disconnect();
}
