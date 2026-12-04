import { NextFunction, Request, Response } from "express";
import { LoginUserCommand } from "./loginUserCommand.js";
import { loginUserHandler } from "./loginUserHandler.js";
import { GlobalExceptionsError } from "../../../exceptions/GlobalExceptionsError.js";

export function loginUserController(req:Request, res:Response, next:NextFunction){
  try {
    const command:LoginUserCommand = req.body ?? {};
    
    if(!command.email || !command.password)
      return res.status(400).json({ message: 'Data esperada incompleta' });

    const result = loginUserHandler.execute(command);

    return res.json({
      message: 'Login realizado exitosamente',
      data: result
    });
  } 
  catch (error) {
    if(error instanceof GlobalExceptionsError){
      return res.status(error.statusCode).json({ message: error.message });
    }  

    next(error);
  }
}