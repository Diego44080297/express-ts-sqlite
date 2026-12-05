import { Router } from "express";
import { loginUserController } from "../features/user/login-user/loginUserController.js";
import { registerUserController } from "../features/user/register-user/registerUserController.js";
import { allUserController } from "../features/user/all-user/allUserController.js";
import { validate } from "../middlewares/validateMiddleware.js";
import { loginUserSchema } from "../features/user/login-user/loginUserSchema.js";
import { registerUserSchema } from "../features/user/register-user/registerUserSchema.js";

export const userRoutes = Router();

userRoutes.post('/login', validate(loginUserSchema), loginUserController);
userRoutes.post('/register', validate(registerUserSchema), registerUserController);
userRoutes.get('/', allUserController)
