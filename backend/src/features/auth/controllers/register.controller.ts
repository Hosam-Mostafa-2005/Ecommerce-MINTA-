import bcrypt from "bcrypt";
import type { NextFunction, Request, Response } from "express";
import { User } from "../../../models/user.model.js";
import { registerSchema } from "../schemas/register.schema.js";

const BCRYPT_SALT_ROUNDS = 12;

export async function registerController(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const parsed = registerSchema.safeParse(req.body);

    if (!parsed.success) {
      res.status(400).json({
        success: false,
        message: "Invalid registration data",
        errors: parsed.error.flatten().fieldErrors,
      });
      return;
    }

    const { firstName, lastName, password } = parsed.data;
    const email = parsed.data.email.trim().toLowerCase();

    const existingUser = await User.findOne({ email }).select("_id").lean();
    if (existingUser) {
      res.status(409).json({
        success: false,
        message: "An account with this email already exists",
      });
      return;
    }

    const hashedPassword = await bcrypt.hash(password, BCRYPT_SALT_ROUNDS);

    const user = await User.create({
      firstName,
      lastName,
      email,
      password: hashedPassword,
    });

    res.status(201).json({
      success: true,
      message: "Account created successfully",
      data: {
        user: {
          id: user._id.toString(),
          firstName: user.firstName,
          lastName: user.lastName,
          email: user.email,
        },
      },
    });
  } catch (error) {
    next(error);
  }
}
