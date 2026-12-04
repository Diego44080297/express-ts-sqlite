import { getConnection } from "../configs/database.js";
import { UserReponseDto } from "../features/user/UserResponseDto.js";
import { RegisterUserCommand } from "../features/user/register-user/registerUserCommand.js";
import { User } from "../models/User.js";
import { ExistRow } from "../types/ExistRow.js";
import { UserRow } from "../types/UserRow.js";

export const userRepository = {
  save: (command:RegisterUserCommand):boolean =>{
    const connenction = getConnection();

    const stmt = connenction.prepare(`
      INSERT INTO users(fullname, email, password)
      VALUES(:fullname, :email, :password);
    `);

    const response = stmt.run({
      fullname: command.fullname,
      email: command.email,
      password: command.password
    });

    return response.changes > 0 ? true : false;
  },
  existByEmail: (email:string):boolean => {
    const connenction = getConnection();

    const stmt = connenction.prepare(`
      SELECT EXISTS (
        SELECT u.fullname, u.email FROM users u
        WHERE u.email = :email
      ) AS registro_existe; 
    `);

    const response:ExistRow = stmt.get({ email }) as unknown as ExistRow;

    return response.registro_existe ? true : false;
  },
  all: ():UserReponseDto[] => {
    const connection = getConnection();

    const stmt = connection.prepare(`
      SELECT u.user_id, u.fullname, u.email, u.is_deleted 
      FROM users u;  
    `);

    const response = stmt.all() as unknown as UserRow[];

    if(response){
      const user:UserReponseDto[] = response.map((user) => ({
        ...user,
        is_deleted: user.is_deleted === 1
      }));
      return user;
    }
    
    return response;
  },
  findByEmail: (email:string):User|null => {
    const connection = getConnection();

    const stmt = connection.prepare(`
      SELECT u.user_id, u.fullname, u.email, u.password, u.is_deleted
      FROM users u WHERE u.email = :email;  
    `);

    const response = stmt.get({ email }) as User|undefined;

    return response ?? null;
  }
}