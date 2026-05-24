import { Controller, Delete, Get, HttpException, HttpStatus, ParseIntPipe, Patch, Post, Param, Body } from '@nestjs/common';
import { UserService } from './user.service';


@Controller('user')
export class UserController {


  constructor(private readonly userService: UserService) { }

    // Get all users
    @Get()
    findAll(){
        return this.userService.findAll();
    }
/////////////////////////////////////////////////////////////////////////////////////////////
    // Get a user by ID
    @Get(':id')
    findOne(@Param ('id' , ParseIntPipe) id: number) {
        const user = this.userService.findOne(id);
        if (!user) {
            throw new HttpException(`User with ID ${id} not found`, HttpStatus.NOT_FOUND);
        }
        return user;
    }
/////////////////////////////////////////////////////////////////////////////////////////////
    // Create a new user
    @Post()
    create(@Body() body: {id: number; name: string; email: string}) {
      //no DTO
        return this.userService.create(body);
        
    }
/////////////////////////////////////////////////////////////////////////////////////////////
    // Update a user by ID
    @Patch(':id')
    update(@Param('id', ParseIntPipe) id: number, @Body() body: any) {
        const existingUser = this.userService.findOne(id);
        if (!existingUser) {
            throw new HttpException(`User with ID ${id} not found`, HttpStatus.NOT_FOUND);
        }
        return this.userService.update(id, body);
    }
/////////////////////////////////////////////////////////////////////////////////////////////

    // Delete a user by ID
    @Delete(':id')
    removeUser(@Param('id', ParseIntPipe) id: number) {
        return this.userService.removeUser(id);
    }

/////////////////////////////////////////////////////////////////////////////////////////////

}

