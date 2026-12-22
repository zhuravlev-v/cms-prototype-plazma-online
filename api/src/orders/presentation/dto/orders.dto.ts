import { Expose, Type } from 'class-transformer';
import { ApiProperty } from '@nestjs/swagger';
import { IsInt, Min } from 'class-validator';
import type {
  OrderPaymentStatus,
  OrderProcessingStage,
  OrderProcessingStatus
} from '../../domain/order.types.js';

export class OrderIdParamsDto {
  @ApiProperty({ example: 853933 })
  @Type(() => Number)
  @IsInt()
  @Min(1)
  id!: number;
}

export class OrderPayerResponseDto {
  @Expose()
  @ApiProperty({ example: 'ООО Учебный покупатель' })
  name!: string;

  @Expose()
  @ApiProperty({ example: '0000000000' })
  inn!: string;

  @Expose()
  @ApiProperty({ example: '000000000' })
  kpp!: string;

  @Expose()
  @ApiProperty({ example: 'Учебный адрес, дом 0' })
  address!: string;

  @Expose()
  @ApiProperty({ example: 'buyer@example.com' })
  email!: string;

  @Expose()
  @ApiProperty({
    example: 'Вымышленные учебные реквизиты. Не для реальных платежей.'
  })
  note!: string;
}

export class OrderInvoiceResponseDto {
  @Expose()
  @ApiProperty({ example: 'DEMO-853933' })
  number!: string;

  @Expose()
  @ApiProperty({ example: 'invoice-demo.pdf' })
  filename!: string;

  @Expose()
  @ApiProperty({ example: '/orders/853933/invoice' })
  url!: string;

  @Expose()
  @ApiProperty({ example: true })
  isTraining!: boolean;

  @Expose()
  @ApiProperty({ example: 'Учебный счёт. Не для реальных платежей.' })
  note!: string;
}

export class OrderItemResponseDto {
  @Expose()
  @ApiProperty({ example: 1 })
  id!: number;

  @Expose()
  @ApiProperty({
    example: 'Труба НПВХ для наружной канализации SN4 Ду110, 3 м'
  })
  clientName!: string;

  @Expose()
  @ApiProperty({
    example: 'Труба ПВХ Sinikon DN110×3,2 SN4, 3000 мм',
    nullable: true
  })
  supplierName!: string | null;

  @Expose()
  @ApiProperty({ example: 'DEMO-001', nullable: true })
  supplierSku!: string | null;

  @Expose()
  @ApiProperty({ example: 8 })
  quantity!: number;

  @Expose()
  @ApiProperty({ example: 'шт.' })
  unit!: string;

  @Expose()
  @ApiProperty({ example: 203800, nullable: true })
  unitPriceKopecks!: number | null;

  @Expose()
  @ApiProperty({ example: 1630400, nullable: true })
  lineTotalKopecks!: number | null;

  @Expose()
  @ApiProperty({ example: '2-3 рабочих дня после оплаты', nullable: true })
  shippingEta!: string | null;

  @Expose()
  @ApiProperty({ enum: ['matched', 'pending'], example: 'matched' })
  status!: 'matched' | 'pending';
}

export class OrderSummaryResponseDto {
  @Expose()
  @ApiProperty({ example: 853933 })
  id!: number;

  @Expose()
  @ApiProperty({ example: '853933' })
  number!: string;

  @Expose()
  @ApiProperty({
    enum: ['processing', 'completed', 'cancelled'],
    example: 'processing'
  })
  processingStatus!: OrderProcessingStatus;

  @Expose()
  @ApiProperty({
    enum: [
      'received',
      'matching',
      'partially_matched',
      'ready_for_payment',
      'fulfilled'
    ],
    example: 'partially_matched'
  })
  processingStage!: OrderProcessingStage;

  @Expose()
  @ApiProperty({ enum: ['unpaid', 'paid', 'refunded'], example: 'unpaid' })
  paymentStatus!: OrderPaymentStatus;

  @Expose()
  @ApiProperty({ example: 9 })
  processedCount!: number;

  @Expose()
  @ApiProperty({ example: 10 })
  totalCount!: number;

  @Expose()
  @ApiProperty({ example: 'RUB' })
  currency!: string;

  @Expose()
  @ApiProperty({ example: 13178600 })
  totalKopecks!: number;

  @Expose()
  @ApiProperty({ type: () => OrderInvoiceResponseDto })
  @Type(() => OrderInvoiceResponseDto)
  invoice!: OrderInvoiceResponseDto;
}

export class OrderResponseDto extends OrderSummaryResponseDto {
  @Expose()
  @ApiProperty({ type: () => OrderPayerResponseDto })
  @Type(() => OrderPayerResponseDto)
  payer!: OrderPayerResponseDto;

  @Expose()
  @ApiProperty({ type: () => [OrderItemResponseDto] })
  @Type(() => OrderItemResponseDto)
  items!: OrderItemResponseDto[];
}

export class OrdersListResponseDto {
  @Expose()
  @ApiProperty({ type: () => [OrderSummaryResponseDto] })
  @Type(() => OrderSummaryResponseDto)
  items!: OrderSummaryResponseDto[];

  @Expose()
  @ApiProperty({ example: 1 })
  total!: number;
}
