export type OrderItemStatus = 'matched' | 'pending';

export type OrderProcessingStatus = 'processing' | 'completed' | 'cancelled';

export type OrderProcessingStage =
  | 'received'
  | 'matching'
  | 'partially_matched'
  | 'ready_for_payment'
  | 'fulfilled';

export type OrderPaymentStatus = 'unpaid' | 'paid' | 'refunded';

export interface OrderItem {
  id: number;
  clientName: string;
  supplierName: string | null;
  supplierSku: string | null;
  quantity: number;
  unit: string;
  unitPriceKopecks: number | null;
  lineTotalKopecks: number | null;
  shippingEta: string | null;
  status: OrderItemStatus;
}

export interface OrderPayer {
  name: string;
  inn: string;
  kpp: string;
  address: string;
  email: string;
  note: string;
}

export interface OrderInvoice {
  number: string;
  filename: string;
  url: string;
  isTraining: boolean;
  note: string;
}

export interface Order {
  id: number;
  number: string;
  ownerId: number;
  processingStatus: OrderProcessingStatus;
  processingStage: OrderProcessingStage;
  paymentStatus: OrderPaymentStatus;
  processedCount: number;
  totalCount: number;
  currency: string;
  totalKopecks: number;
  payer: OrderPayer;
  invoice: OrderInvoice;
  items: OrderItem[];
}
