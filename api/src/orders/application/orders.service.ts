import {
  ConflictException,
  Injectable,
  NotFoundException
} from '@nestjs/common';
import { plainToInstance } from 'class-transformer';
import { createInvoicePdf } from '../infrastructure/documents/invoice-pdf.js';
import { OrdersRepository } from '../infrastructure/repositories/orders.repository.js';
import type { Order } from '../domain/order.types.js';
import {
  OrderResponseDto,
  OrderSummaryResponseDto,
  OrdersListResponseDto
} from '../presentation/dto/orders.dto.js';

@Injectable()
export class OrdersService {
  constructor(private readonly ordersRepository: OrdersRepository) {}

  async findForUser(userId: number): Promise<OrdersListResponseDto> {
    const orders = await this.ordersRepository.findByOwnerId(userId);
    return plainToInstance(
      OrdersListResponseDto,
      {
        items: orders.map((order) => this.toSummary(order)),
        total: orders.length
      },
      { excludeExtraneousValues: true }
    );
  }

  async findOneForUser(
    userId: number,
    orderId: number
  ): Promise<OrderResponseDto> {
    return plainToInstance(
      OrderResponseDto,
      await this.getOrderOrThrow(userId, orderId),
      {
        excludeExtraneousValues: true
      }
    );
  }

  async getInvoiceForUser(
    userId: number,
    orderId: number
  ): Promise<{ filename: string; contentType: string; content: Buffer }> {
    const order = await this.getOrderOrThrow(userId, orderId);
    if (!order.invoice.isAvailable) {
      throw new ConflictException('Счёт пока недоступен для этой заявки');
    }

    return {
      filename: order.invoice.filename,
      contentType: 'application/pdf',
      content: await createInvoicePdf(order)
    };
  }

  private async getOrderOrThrow(
    userId: number,
    orderId: number
  ): Promise<Order> {
    const order = await this.ordersRepository.findByIdAndOwnerId(
      orderId,
      userId
    );
    if (!order) {
      throw new NotFoundException('Order not found');
    }

    return order;
  }

  private toSummary(order: Order): OrderSummaryResponseDto {
    return plainToInstance(OrderSummaryResponseDto, order, {
      excludeExtraneousValues: true
    });
  }
}
