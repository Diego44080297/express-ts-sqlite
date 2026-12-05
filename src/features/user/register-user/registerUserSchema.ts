import { z } from 'zod';

export const registerUserSchema = z.object({
  fullname: z.string(),
  email: z
    .email('El email no es valido'),
  
  password: z
    .string()
    .min(8, 'La contraseña debe contener al menos 8 caracteres')
});