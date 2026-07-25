import { Controller, Get, Param } from '@nestjs/common';
import { UsersService } from './users.service';
import { User } from './users.model';

@Controller('users')
export class UsersController {
    constructor(private readonly usersService: UsersService){};

    @Get()
    getAllUsers(){
        return this.usersService.getAllUsers();
    }

    @Get(":userId")
    getUserById(@Param("userId") userId: string){
        return this.usersService.getUserById(userId);
    }
}
