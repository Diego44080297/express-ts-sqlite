import { cleanEnv, port, str } from 'envalid';
import 'dotenv/config';

export const env = cleanEnv(process.env, {
  //SERVER PORT
  PORT: port({ default: 3000 }),

  //DATABASE
  MONGO_URI: str(),
  DB_NAME: str(),

  DB_DIRECTORY: str(),
  DB_FILENAME: str()
});