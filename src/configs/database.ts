import { DatabaseSync } from 'node:sqlite';
import { join } from 'path';
import { closeSync, existsSync, mkdirSync, openSync } from 'fs';
import { env } from './env.js';

const directory = join(process.cwd(), env.DB_DIRECTORY);
const filename = join(directory, env.DB_FILENAME);

let connection:DatabaseSync|null = null;

const initializeDatabase = ():void => {
  if(!existsSync(directory)){
    mkdirSync(directory, { recursive: true });
  }
  if(!existsSync(filename)){
    closeSync(openSync(filename, 'wx'));
  }
}

export const connectedDatabase = ():DatabaseSync => {
  if(connection) return connection;

  initializeDatabase();

  const instance = new DatabaseSync(filename, {
    allowBareNamedParameters: true
  });

  instance.exec(`
    PRAGMA journal_mode = WAL;
    PRAGMA foreign_keys = ON;  
  `);

  instance.exec(`
    CREATE TABLE IF NOT EXISTS users(
      user_id INTEGER PRIMARY KEY AUTOINCREMENT,
      fullname VARCHAR(100) NOT NULL,
      email VARCHAR(150) NOT NULL UNIQUE,
      password VARCHAR(150) NOT NULL,
      is_deleted INTEGER NOT NULL DEFAULT 0
    );  
  `);

  console.log('Conectado a SQLite');
  connection = instance;
  return connection;
} 

export const getConnection = ():DatabaseSync => {
  if(!connection){
    throw new Error('Database no iniciada');
  }

  return connection;
}