import mongoose, { type Document, type Model, type Types } from "mongoose";

export type PaymentMethod = "cod" | "card";
export type OrderStatus = "pending";

export interface IOrderItem {
  productId: number;
  title: string;
  price: number;
  quantity: number;
  thumbnail: string;
  category: string;
}

export interface IOrderCustomer {
  fullName: string;
  email: string;
  phone: string;
}

export interface IOrderShippingAddress {
  street: string;
  apartment?: string;
  city: string;
  state: string;
  postalCode: string;
}

export interface IOrder {
  user: Types.ObjectId;
  items: IOrderItem[];
  customer: IOrderCustomer;
  shippingAddress: IOrderShippingAddress;
  paymentMethod: PaymentMethod;
  cardLast4?: string;
  orderNotes?: string;
  subtotal: number;
  shipping: number;
  discount: number;
  total: number;
  status: OrderStatus;
  createdAt: Date;
  updatedAt: Date;
}

export type OrderDocument = Document & IOrder;

const orderItemSchema = new mongoose.Schema<IOrderItem>(
  {
    productId: {
      type: Number,
      required: true,
    },
    title: {
      type: String,
      required: true,
      trim: true,
    },
    price: {
      type: Number,
      required: true,
      min: 0,
    },
    quantity: {
      type: Number,
      required: true,
      min: 1,
    },
    thumbnail: {
      type: String,
      required: true,
      trim: true,
    },
    category: {
      type: String,
      required: true,
      trim: true,
    },
  },
  { _id: false }
);

const orderCustomerSchema = new mongoose.Schema<IOrderCustomer>(
  {
    fullName: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
    },
    phone: {
      type: String,
      required: true,
      trim: true,
    },
  },
  { _id: false }
);

const orderShippingAddressSchema = new mongoose.Schema<IOrderShippingAddress>(
  {
    street: {
      type: String,
      required: true,
      trim: true,
    },
    apartment: {
      type: String,
      trim: true,
    },
    city: {
      type: String,
      required: true,
      trim: true,
    },
    state: {
      type: String,
      required: true,
      trim: true,
    },
    postalCode: {
      type: String,
      required: true,
      trim: true,
    },
  },
  { _id: false }
);

const orderSchema = new mongoose.Schema<OrderDocument>(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    items: {
      type: [orderItemSchema],
      required: true,
      validate: {
        validator: (items: IOrderItem[]) => items.length > 0,
        message: "Order must contain at least one item",
      },
    },
    customer: {
      type: orderCustomerSchema,
      required: true,
    },
    shippingAddress: {
      type: orderShippingAddressSchema,
      required: true,
    },
    paymentMethod: {
      type: String,
      enum: ["cod", "card"],
      required: true,
    },
    cardLast4: {
      type: String,
      trim: true,
    },
    orderNotes: {
      type: String,
      trim: true,
    },
    subtotal: {
      type: Number,
      required: true,
      min: 0,
    },
    shipping: {
      type: Number,
      required: true,
      min: 0,
    },
    discount: {
      type: Number,
      required: true,
      min: 0,
      default: 0,
    },
    total: {
      type: Number,
      required: true,
      min: 0,
    },
    status: {
      type: String,
      enum: ["pending"],
      default: "pending",
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

orderSchema.index({ user: 1, createdAt: -1 });

export const Order: Model<OrderDocument> =
  mongoose.models.Order ?? mongoose.model<OrderDocument>("Order", orderSchema);
