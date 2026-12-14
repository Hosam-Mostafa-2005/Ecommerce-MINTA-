import { Router } from "express";
import { loginController } from "../controllers/login.controller.js";
import { logoutController } from "../controllers/logout.controller.js";
import { meController } from "../controllers/me.controller.js";
import { registerController } from "../controllers/register.controller.js";
import { authenticateMiddleware } from "../middleware/authenticate.middleware.js";

export const authRouter = Router();

authRouter.post("/register", registerController);
authRouter.post("/login", loginController);
authRouter.post("/logout", logoutController);
authRouter.get("/me", authenticateMiddleware, meController);
