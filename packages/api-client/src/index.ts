import { customFetch } from './fetcher.js';
import type {
  LoginDto,
  OrderResponseDto,
  OrderItemResponseDto,
  OrderSummaryResponseDto,
  OrderSummaryResponseDtoPaymentStatus,
  OrderSummaryResponseDtoProcessingStatus,
  OrderSummaryResponseDtoProcessingStage,
  OrdersListResponseDto,
  RegisterDto,
  UserResponseDto,
} from './generated.js';

export * from './generated.js';

export type User = UserResponseDto;
export type OrderItem = OrderItemResponseDto;
export type OrderSummary = OrderSummaryResponseDto;
export type Order = OrderResponseDto;
export type OrdersList = OrdersListResponseDto;
export type OrderPaymentStatus = OrderSummaryResponseDtoPaymentStatus;
export type OrderProcessingStatus = OrderSummaryResponseDtoProcessingStatus;
export type OrderProcessingStage = OrderSummaryResponseDtoProcessingStage;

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
