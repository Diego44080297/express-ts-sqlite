import { z } from 'zod';
import { registerUserSchema } from '../register-user/registerUserSchema.js';

export const loginUserSchema = registerUserSchema.omit({
  fullname: true
})