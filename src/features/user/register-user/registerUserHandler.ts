import { GlobalExceptionsError } from "../../../exceptions/GlobalExceptionsError.js";
import { userRepository } from "../../../repositories/userRepository.js";
import { RegisterUserCommand } from "./registerUserCommand.js";
import bcrypt from "bcryptjs";

export const registerUserHandler = {
  execute: (command:RegisterUserCommand):boolean => {
    const existUser = userRepository.existByEmail(command.email);

    if(existUser){
      throw new GlobalExceptionsError(
        `El usuario ${command.email} ya se encuentra registrado`, 409
      );
    }
    
    //Password encriptado
    command.password = bcrypt.hashSync(command.password);

    return userRepository.save(command) ? true : false;
  }
}