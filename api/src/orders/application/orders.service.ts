import { Injectable, NotFoundException } from '@nestjs/common';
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

  findForUser(userId: number): OrdersListResponseDto {
    const orders = this.ordersRepository.findByOwnerId(userId);
    return plainToInstance(
      OrdersListResponseDto,
      {
        items: orders.map((order) => this.toSummary(order)),
        total: orders.length
      },
      { excludeExtraneousValues: true }
    );
  }

  findOneForUser(userId: number, orderId: number): OrderResponseDto {
    return plainToInstance(
      OrderResponseDto,
      this.getOrderOrThrow(userId, orderId),
      {
        excludeExtraneousValues: true
      }
    );
  }

  getInvoiceForUser(
    userId: number,
    orderId: number
  ): { filename: string; content: Buffer } {
    const order = this.getOrderOrThrow(userId, orderId);
    return {
      filename: order.invoice.filename,
      content: createInvoicePdf(order)
    };
  }

  private getOrderOrThrow(userId: number, orderId: number): Order {
    const order = this.ordersRepository.findByIdAndOwnerId(orderId, userId);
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
