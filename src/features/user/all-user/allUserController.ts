import { NextFunction, Request, Response } from "express"
import { allUserHandler } from "./allUserHandler.js"

export function allUserController(req:Request, res:Response, next:NextFunction){
  try{
    const response = allUserHandler.execute();
    return res.json(response);
  }
  catch(error){
    next(error);
  }
}