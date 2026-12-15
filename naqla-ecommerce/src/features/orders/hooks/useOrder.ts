import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { BackendApiError } from "../../../lib/api/backendClient";
import { useAuthStore } from "../../auth/store/useAuthStore";
import type { CartItem } from "../../cart/store/useCartStore";
import type { CheckoutFormValues } from "../../checkout/schemas/checkoutSchema";
import { orderService } from "../services/orderService";

export const orderKeys = {
  all: ["orders"] as const,
  lists: () => ["orders", "list"] as const,
  list: (page: number, limit: number) =>
    ["orders", "list", { page, limit }] as const,
  detail: (orderId: string) => ["orders", "detail", orderId] as const,
};

function shouldRetryOrderQuery(failureCount: number, error: Error): boolean {
  if (
    error instanceof BackendApiError &&
    (error.status === 400 || error.status === 401 || error.status === 404)
  ) {
    return false;
  }
  return failureCount < 1;
}

export function useMyOrders(page = 1, limit = 10) {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  return useQuery({
    queryKey: orderKeys.list(page, limit),
    queryFn: ({ signal }) =>
      orderService.getMyOrders({ page, limit }, signal),
    enabled: isAuthenticated,
    retry: shouldRetryOrderQuery,
  });
}

export function useOrder(orderId: string | undefined) {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  return useQuery({
    queryKey: orderKeys.detail(orderId ?? ""),
    queryFn: ({ signal }) => orderService.getOrderById(orderId!, signal),
    enabled: Boolean(orderId) && isAuthenticated,
    retry: shouldRetryOrderQuery,
  });
}

export function useCreateOrder() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (params: {
      formValues: CheckoutFormValues;
      items: CartItem[];
    }) => orderService.createOrder(params),
    onSuccess: (createdOrder) => {
      void queryClient.invalidateQueries({ queryKey: orderKeys.lists() });
      queryClient.setQueryData(
        orderKeys.detail(createdOrder.orderId),
        createdOrder
      );
    },
  });
}
