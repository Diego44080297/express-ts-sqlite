import { userRepository } from "../../../repositories/userRepository.js"
import { UserReponseDto } from "../UserResponseDto.js";

export const allUserHandler = {
  execute: ():UserReponseDto[] => {
    return userRepository.all();
  }
}