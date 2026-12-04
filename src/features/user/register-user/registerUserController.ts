import { NextFunction, Request, Response } from 'express';
import { RegisterUserCommand } from './registerUserCommand.js'
import { GlobalExceptionsError } from '../../../exceptions/GlobalExceptionsError.js';
import { registerUserHandler } from './registerUserHandler.js';

export function registerUserController(req:Request, res:Response, next:NextFunction){
  try { 
    const command:RegisterUserCommand = req.body ?? {};

    if(!command.fullname || !command.email || !command.password)
      return res.status(400).json({ message: 'Data esperada incompleta' });

    const result = registerUserHandler.execute(command);

    return result 
      ? res.json({ message: 'Usuario registrado correctamente' })
      : res.status(404).json({ message: 'Error al registrar usuario' });
  }
  catch (error) {
    if(error instanceof GlobalExceptionsError){
      return res.status(error.statusCode)
        .json({ message: error.message });
    }

    next(error);
  }
} 