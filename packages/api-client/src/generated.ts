import { customFetch } from './fetcher.js';

export { ApiError } from './fetcher.js';

export type User = {
  id: number;
  name: string;
  email: string;
  inn: string;
  kpp: string;
  address?: string;
};

export type RegisterDto = {
  name: string;
  email: string;
  inn: string;
  kpp: string;
  address?: string;
  password: string;
};

export type LoginDto = {
  email: string;
  password: string;
};

export type OrderItemStatus = 'matched' | 'pending';
export type OrderProcessingStatus = 'processing' | 'completed' | 'cancelled';
export type OrderPaymentStatus = 'unpaid' | 'paid' | 'refunded';

export type OrderPayer = {
  name: string;
  inn: string;
  kpp: string;
  address: string;
  email: string;
  isFictional: boolean;
  note: string;
};

export type OrderInvoice = {
  number: string;
  filename: string;
  url: string;
  isTraining: boolean;
  note: string;
};

export type OrderItem = {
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
};

export type OrderSummary = {
  id: number;
  number: string;
  processingStatus: OrderProcessingStatus;
  paymentStatus: OrderPaymentStatus;
  processedCount: number;
  totalCount: number;
  currency: string;
  totalKopecks: number;
  invoice: OrderInvoice;
};

export type Order = OrderSummary & {
  payer: OrderPayer;
  items: OrderItem[];
};

export type OrdersList = {
  items: OrderSummary[];
  total: number;
};

export const authRegister = (body: RegisterDto) =>
  customFetch<void>('/auth/register', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    skipAuthRedirect: true,
    body: JSON.stringify(body),
  });

export const authLogin = (body: LoginDto) =>
  customFetch<void>('/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    skipAuthRedirect: true,
    body: JSON.stringify(body),
  });

export const authLogout = () =>
  customFetch<void>('/auth/logout', { method: 'POST' });

export const authMe = () => customFetch<User>('/auth/me');

export const ordersFindAll = () => customFetch<OrdersList>('/orders');

export const ordersFindOne = (id: number) =>
  customFetch<Order>(`/orders/${id}`);

export const ordersGetInvoice = (id: number) =>
  customFetch<Blob>(`/orders/${id}/invoice`);
