import { Module } from '@nestjs/common';
import { AuthModule } from '../auth/auth.module.js';
import { OrdersService } from './application/orders.service.js';
import { OrdersRepository } from './infrastructure/repositories/orders.repository.js';
import { OrdersController } from './orders.controller.js';

@Module({
  imports: [AuthModule],
  controllers: [OrdersController],
  providers: [OrdersService, OrdersRepository],
})
export class OrdersModule {}
