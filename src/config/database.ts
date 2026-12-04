import { Db, MongoClient } from "mongodb";
import { env } from "./env.js";

let client:MongoClient;
let db:Db;

export const connectedDatabase = async ():Promise<Db> => {
  if(db) return db;

  client = new MongoClient(env.MONGO_URI);
  await client.connect();
  await client.db('admin').command({ ping: 1 });
  db = client.db(env.DB_NAME);
  console.log('Conectado a MongoDB Atlas');

  return db;
} 