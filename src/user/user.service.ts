import { Injectable } from '@nestjs/common';
import { users} from './database'

@Injectable()
export class UserService {
/////////////////////////////////////////////////////////////////////////////////////////////
    // Get all users
    findAll(): any {
        return users;  
    }
///////////////////////////////////////////////////////////////////////////////////////////
    // Get a user by ID
    findOne(id) {
        return users.find(user => user.id === id);
    }           
////////////////////////////////////////////////////////////////////////////////////////////
    // Create a new user
    create(body: {id: number; name: string; email: string}) {
        //Check if the user with the same ID already exists
        const existingUser = users.find(user => user.id === body.id);
        if (existingUser) throw new Error(`User with ID ${body.id} already exists`);
        
        const newUser = {
            id: body.id,
            name: body.name,
            email: body.email
        };
        users.push(newUser);
        return newUser;
    }
///////////////////////////////////////////////////////////////////////////////////////////
    // Update a user by ID
    update(id:number, updateData: any) {
    // 1. Find the index of the 
    const usersIndex = users.findIndex(user => user.id === id);

    // -1  means not found
    if (usersIndex === -1) {
      throw new Error(`User with ID ${id} not found`);
    }

    // 2. Merge old data with the new incoming properties
    const updatedUser = {
      ...users[usersIndex],
      ...updateData,
    };
    // 3. Save the merged object back into the mock array
    users[usersIndex] = updatedUser;
    // 4. Return the updated record
    return updatedUser;
  }
/////////////////////////////////////////////////////////////////////////////////////////////
    // Delete a user by ID
    removeUser(id: number) {
        const userIndex = users.findIndex(user => user.id === id);
        // -1  means not found
        if (userIndex === -1)  throw new Error(`User with ID ${id} not found`);
        
        users.splice(userIndex, 1);
        return `User with ID ${id} has been removed`;
    }


}
