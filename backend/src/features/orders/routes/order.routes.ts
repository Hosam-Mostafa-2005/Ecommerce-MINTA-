import { Router } from "express";
import { authenticateMiddleware } from "../../auth/middleware/authenticate.middleware.js";
import { createOrderController } from "../controllers/createOrder.controller.js";
import { getMyOrdersController } from "../controllers/getMyOrders.controller.js";
import { getOrderByIdController } from "../controllers/getOrderById.controller.js";

export const orderRouter = Router();

orderRouter.use(authenticateMiddleware);

orderRouter.post("/", createOrderController);
orderRouter.get("/", getMyOrdersController);
orderRouter.get("/:orderId", getOrderByIdController);
