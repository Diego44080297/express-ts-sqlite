import express, {json, Request, Response, NextFunction} from 'express';
import morgan from 'morgan';
import { env } from './config/env.js';

async function init(){
  //INIT EXPRESS CONFIG
  const app = express();
  app.disable('x-powered-by');
  app.use(json());
  app.use(morgan('dev'));

  //ENDPOINTS
  app.get('/api', (req: Request, res: Response) => {
    res.json({ message: 'Hello Express!' });
  });

  //ROUTER ERROR
  app.use((req: Request, res: Response) => {
    res.status(404).json({ error: 'Ruta no encontrada' });
  });

  //GLOBAL ERROR
  app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
    console.error(err.stack);
    res.status(500).json({ error: 'Internal Server Error' });
  });

  //START SERVER
  app.listen(env.PORT, () => {
    console.log(`Servidor levantado en: http://localhost:${env.PORT}`);
  });
}
init().catch((error) => {
  console.error('Error al iniciar el servidor:', error);
  process.exit(1);
});