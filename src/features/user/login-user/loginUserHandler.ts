import { GlobalExceptionsError } from "../../../exceptions/GlobalExceptionsError.js";
import { userRepository } from "../../../repositories/userRepository.js";
import { UserReponseDto } from "../UserResponseDto.js";
import { LoginUserCommand } from "./loginUserCommand.js";
import bcrypt from "bcryptjs";

export const loginUserHandler = {
  execute: (command:LoginUserCommand):UserReponseDto => { 
    const searchUser = userRepository.findByEmail(command.email);

    if(!searchUser)
      throw new GlobalExceptionsError(
        `No se encontro el usuario: ${command.email}`,401
      );

    if(!bcrypt.compareSync(command.password, searchUser.password))
      throw new GlobalExceptionsError(
        `Credenciales invalidas`, 401
      );

    const { password, ...shadow } = searchUser;
    const userDto:UserReponseDto = {
      ...shadow,
      is_deleted: shadow.is_deleted === 1
    }
    
    return userDto;
  }
}