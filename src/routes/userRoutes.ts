import { Router } from "express";
import { loginUserController } from "../features/user/login-user/loginUserController.js";
import { registerUserController } from "../features/user/register-user/registerUserController.js";
import { allUserController } from "../features/user/all-user/allUserController.js";

export const userRoutes = Router();

userRoutes.post('/login', loginUserController);
userRoutes.post('/register', registerUserController);
userRoutes.get('/', allUserController)
