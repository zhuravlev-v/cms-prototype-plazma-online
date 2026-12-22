import { Injectable } from '@nestjs/common';
import type {
  Order as DatabaseOrder,
  OrderItem as DatabaseOrderItem
} from '../../../generated/prisma/client.js';
import { PrismaService } from '../../../database/prisma.service.js';
import type { Order } from '../../domain/order.types.js';

function toOrder(order: DatabaseOrder & { items: DatabaseOrderItem[] }): Order {
  const processedCount = order.items.filter(
    (item) => item.status === 'matched'
  ).length;
  const isAvailable =
    order.processingStatus !== 'cancelled' &&
    order.items.length > 0 &&
    order.items.every(
      (item) =>
        item.status === 'matched' &&
        item.unitPriceKopecks !== null &&
        item.lineTotalKopecks !== null
    );

  return {
    id: order.id,
    number: order.number,
    ownerId: order.ownerId,
    processingStatus: order.processingStatus,
    processingStage: order.processingStage,
    paymentStatus: order.paymentStatus,
    processedCount,
    totalCount: order.items.length,
    currency: order.currency,
    totalKopecks: order.items.reduce(
      (total, item) => total + (item.lineTotalKopecks ?? 0),
      0
    ),
    payer: {
      name: order.payerName,
      inn: order.payerInn,
      kpp: order.payerKpp,
      address: order.payerAddress,
      email: order.payerEmail
    },
    invoice: {
      number: order.number,
      filename: `invoice-${order.number.replaceAll(/[^a-zA-Z0-9_-]/g, '_')}.pdf`,
      url: `/orders/${order.id}/invoice`,
      isAvailable
    },
    items: order.items.map((item) => ({
      id: item.id,
      clientName: item.clientName,
      supplierName: item.supplierName,
      supplierSku: item.supplierSku,
      quantity: item.quantity,
      unit: item.unit,
      unitPriceKopecks: item.unitPriceKopecks,
      lineTotalKopecks: item.lineTotalKopecks,
      shippingEta: item.shippingEta,
      status: item.status
    }))
  };
}

@Injectable()
export class OrdersRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findByOwnerId(ownerId: number): Promise<Order[]> {
    const orders = await this.prisma.order.findMany({
      where: { ownerId },
      include: { items: { orderBy: { id: 'asc' } } },
      orderBy: { id: 'desc' }
    });
    return orders.map(toOrder);
  }

  async findByIdAndOwnerId(
    id: number,
    ownerId: number
  ): Promise<Order | undefined> {
    const order = await this.prisma.order.findFirst({
      where: { id, ownerId },
      include: { items: { orderBy: { id: 'asc' } } }
    });
    return order ? toOrder(order) : undefined;
  }
}
