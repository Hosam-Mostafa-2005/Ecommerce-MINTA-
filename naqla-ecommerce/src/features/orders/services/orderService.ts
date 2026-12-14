import { backendFetchJson } from "../../../lib/api/backendClient";
import { BACKEND_ENDPOINTS } from "../../../lib/api/config";
import type { CartItem } from "../../cart/store/useCartStore";
import type { CheckoutFormValues } from "../../checkout/schemas/checkoutSchema";
import type {
  BackendOrderDto,
  CreateOrderPayload,
  MyOrdersResult,
  OrderRecord,
  OrderResponse,
  OrdersListResponse,
} from "../types/order";

function mapBackendOrderToRecord(dto: BackendOrderDto): OrderRecord {
  return {
    orderId: dto.id,
    createdAt: dto.createdAt,
    status: dto.status,
    customer: dto.customer,
    shippingAddress: dto.shippingAddress,
    paymentMethod: dto.paymentMethod,
    cardLast4: dto.cardLast4,
    orderNotes: dto.orderNotes,
    items: dto.items.map((item) => ({
      id: item.productId,
      title: item.title,
      price: item.price,
      quantity: item.quantity,
      thumbnail: item.thumbnail,
      category: item.category,
    })),
    subtotal: dto.subtotal,
    shipping: dto.shipping,
    discountSavings: dto.discount,
    total: dto.total,
  };
}

function buildCreateOrderPayload(
  formValues: CheckoutFormValues,
  items: CartItem[]
): CreateOrderPayload {
  const cardDigits = (formValues.cardNumber ?? "").replace(/\s+/g, "");
  const cardLast4 =
    formValues.paymentMethod === "card" && cardDigits.length >= 4
      ? cardDigits.slice(-4)
      : undefined;

  return {
    items: items.map((item) => ({
      productId: item.id,
      title: item.title,
      price: item.price,
      quantity: item.quantity,
      thumbnail: item.thumbnail,
      category: item.category,
    })),
    customer: {
      fullName: formValues.fullName.trim(),
      email: formValues.email.trim(),
      phone: formValues.phone.trim(),
    },
    shippingAddress: {
      street: formValues.street.trim(),
      ...(formValues.apartment?.trim()
        ? { apartment: formValues.apartment.trim() }
        : {}),
      city: formValues.city.trim(),
      state: formValues.state.trim(),
      postalCode: formValues.postalCode.trim(),
    },
    paymentMethod: formValues.paymentMethod,
    ...(cardLast4 ? { cardLast4 } : {}),
    ...(formValues.orderNotes?.trim()
      ? { orderNotes: formValues.orderNotes.trim() }
      : {}),
  };
}

export const orderService = {
  createOrder: async (params: {
    formValues: CheckoutFormValues;
    items: CartItem[];
  }): Promise<OrderRecord> => {
    const { formValues, items } = params;

    if (items.length === 0) {
      throw new Error("Cannot place an order with an empty cart.");
    }

    const payload = buildCreateOrderPayload(formValues, items);
    const response = await backendFetchJson<OrderResponse>(
      BACKEND_ENDPOINTS.orders.base,
      {
        method: "POST",
        json: payload,
      }
    );

    return mapBackendOrderToRecord(response.data.order);
  },

  getMyOrders: async (
    params?: { page?: number; limit?: number },
    signal?: AbortSignal
  ): Promise<MyOrdersResult> => {
    const searchParams = new URLSearchParams();
    if (params?.page !== undefined) {
      searchParams.set("page", String(params.page));
    }
    if (params?.limit !== undefined) {
      searchParams.set("limit", String(params.limit));
    }
    const queryString = searchParams.toString();
    const path = queryString
      ? `${BACKEND_ENDPOINTS.orders.base}?${queryString}`
      : BACKEND_ENDPOINTS.orders.base;

    const response = await backendFetchJson<OrdersListResponse>(path, {
      method: "GET",
      signal,
    });

    return {
      orders: response.data.orders.map(mapBackendOrderToRecord),
      pagination: response.data.pagination,
    };
  },

  getOrderById: async (
    orderId: string,
    signal?: AbortSignal
  ): Promise<OrderRecord> => {
    const response = await backendFetchJson<OrderResponse>(
      BACKEND_ENDPOINTS.orders.byId(orderId),
      {
        method: "GET",
        signal,
      }
    );

    return mapBackendOrderToRecord(response.data.order);
  },
};
