import { Order, type OrderDocument } from "../../../models/order.model.js";
import { User } from "../../../models/user.model.js";
import type {
  CreateOrderInput,
  GetOrdersQuery,
} from "../schemas/order.schema.js";

const FREE_SHIPPING_THRESHOLD_CENTS = 10000;
const STANDARD_SHIPPING_COST_CENTS = 800;

export interface OrderFinancials {
  subtotal: number;
  shipping: number;
  discount: number;
  total: number;
}

export interface OrderDto {
  id: string;
  items: OrderDocument["items"];
  customer: OrderDocument["customer"];
  shippingAddress: OrderDocument["shippingAddress"];
  paymentMethod: OrderDocument["paymentMethod"];
  cardLast4?: string;
  orderNotes?: string;
  subtotal: number;
  shipping: number;
  discount: number;
  total: number;
  status: OrderDocument["status"];
  createdAt: Date;
  updatedAt: Date;
}

export function calculateOrderFinancials(
  items: CreateOrderInput["items"]
): OrderFinancials {
  const subtotalCents = items.reduce(
    (sum, item) => sum + Math.round(item.price * 100) * item.quantity,
    0
  );

  const shippingCents =
    subtotalCents >= FREE_SHIPPING_THRESHOLD_CENTS
      ? 0
      : STANDARD_SHIPPING_COST_CENTS;

  const discountCents = 0;
  const totalCents = subtotalCents + shippingCents - discountCents;

  return {
    subtotal: subtotalCents / 100,
    shipping: shippingCents / 100,
    discount: discountCents / 100,
    total: totalCents / 100,
  };
}

function toOrderDto(
  order: Pick<
    OrderDocument,
    | "_id"
    | "items"
    | "customer"
    | "shippingAddress"
    | "paymentMethod"
    | "cardLast4"
    | "orderNotes"
    | "subtotal"
    | "shipping"
    | "discount"
    | "total"
    | "status"
    | "createdAt"
    | "updatedAt"
  >
): OrderDto {
  return {
    id: order._id.toString(),
    items: order.items,
    customer: order.customer,
    shippingAddress: order.shippingAddress,
    paymentMethod: order.paymentMethod,
    ...(order.cardLast4 ? { cardLast4: order.cardLast4 } : {}),
    ...(order.orderNotes ? { orderNotes: order.orderNotes } : {}),
    subtotal: order.subtotal,
    shipping: order.shipping,
    discount: order.discount,
    total: order.total,
    status: order.status,
    createdAt: order.createdAt,
    updatedAt: order.updatedAt,
  };
}

export async function createOrderForUser(
  userId: string,
  input: CreateOrderInput
): Promise<OrderDto | null> {
  const existingUser = await User.findById(userId).select("_id").lean();
  if (!existingUser) {
    return null;
  }

  const financials = calculateOrderFinancials(input.items);

  const created = await Order.create({
    user: userId,
    items: input.items.map((item) => ({
      productId: item.productId,
      title: item.title,
      price: Math.round(item.price * 100) / 100,
      quantity: item.quantity,
      thumbnail: item.thumbnail,
      category: item.category,
    })),
    customer: {
      fullName: input.customer.fullName,
      email: input.customer.email,
      phone: input.customer.phone,
    },
    shippingAddress: {
      street: input.shippingAddress.street,
      ...(input.shippingAddress.apartment
        ? { apartment: input.shippingAddress.apartment }
        : {}),
      city: input.shippingAddress.city,
      state: input.shippingAddress.state,
      postalCode: input.shippingAddress.postalCode,
    },
    paymentMethod: input.paymentMethod,
    ...(input.paymentMethod === "card" && input.cardLast4
      ? { cardLast4: input.cardLast4 }
      : {}),
    ...(input.orderNotes ? { orderNotes: input.orderNotes } : {}),
    subtotal: financials.subtotal,
    shipping: financials.shipping,
    discount: financials.discount,
    total: financials.total,
    status: "pending",
  });

  return toOrderDto(created);
}

export async function getOrdersForUser(
  userId: string,
  query: GetOrdersQuery
): Promise<{
  orders: OrderDto[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}> {
  const { page, limit } = query;
  const skip = (page - 1) * limit;

  const [orders, total] = await Promise.all([
    Order.find({ user: userId })
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .lean(),
    Order.countDocuments({ user: userId }),
  ]);

  const totalPages = total === 0 ? 0 : Math.ceil(total / limit);

  return {
    orders: orders.map(toOrderDto),
    pagination: {
      page,
      limit,
      total,
      totalPages,
    },
  };
}

export async function getOrderByIdForUser(
  userId: string,
  orderId: string
): Promise<OrderDto | null> {
  const order = await Order.findOne({ _id: orderId, user: userId }).lean();
  if (!order) {
    return null;
  }
  return toOrderDto(order);
}
