import { Injectable, NotFoundException } from '@nestjs/common';
import type { User } from './users.model';

@Injectable()
export class UsersService {
    private users: User[] = [
        {
            id: "wjfewgg",
            firstName: "Justin",
            lastName: "Bieber",
            password: "eewgjfrwg",
            dob:"01/23/2002",
            admin: false,
        }
    ]

    getAllUsers(): User[]{
        return this.users;
    }

    getUserById(id: string): User{
        const user = this.users.find(u => u.id === id);

        if(!user){
            throw new NotFoundException("Can not find this user");
        }

        return user;
    }
}
