import { cleanEnv, port } from 'envalid';
import 'dotenv/config';

export const env = cleanEnv(process.env, {
  //SERVER PORT
  PORT: port({ default: 3000 }),
});