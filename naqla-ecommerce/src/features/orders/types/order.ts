export type PaymentMethod = "cod" | "card";
export type OrderStatus = "pending";

export interface OrderItem {
  id: number;
  title: string;
  price: number;
  quantity: number;
  thumbnail: string;
  category: string;
}

export interface OrderCustomer {
  fullName: string;
  email: string;
  phone: string;
}

export interface OrderShippingAddress {
  street: string;
  apartment?: string;
  city: string;
  state: string;
  postalCode: string;
}

export interface OrderRecord {
  orderId: string;
  createdAt: string;
  status: string;
  customer: OrderCustomer;
  shippingAddress: OrderShippingAddress;
  paymentMethod: PaymentMethod;
  cardLast4?: string;
  orderNotes?: string;
  items: OrderItem[];
  subtotal: number;
  shipping: number;
  discountSavings: number;
  total: number;
}

export interface CreateOrderPayload {
  items: Array<{
    productId: number;
    title: string;
    price: number;
    quantity: number;
    thumbnail: string;
    category: string;
  }>;
  customer: OrderCustomer;
  shippingAddress: OrderShippingAddress;
  paymentMethod: PaymentMethod;
  cardLast4?: string;
  orderNotes?: string;
}

export interface BackendOrderDto {
  id: string;
  items: Array<{
    productId: number;
    title: string;
    price: number;
    quantity: number;
    thumbnail: string;
    category: string;
  }>;
  customer: OrderCustomer;
  shippingAddress: OrderShippingAddress;
  paymentMethod: PaymentMethod;
  cardLast4?: string;
  orderNotes?: string;
  subtotal: number;
  shipping: number;
  discount: number;
  total: number;
  status: OrderStatus;
  createdAt: string;
  updatedAt: string;
}

export interface OrderResponse {
  success: true;
  message?: string;
  data: {
    order: BackendOrderDto;
  };
}

export interface OrdersPagination {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface OrdersListResponse {
  success: true;
  data: {
    orders: BackendOrderDto[];
    pagination: OrdersPagination;
  };
}

export interface MyOrdersResult {
  orders: OrderRecord[];
  pagination: OrdersPagination;
}
