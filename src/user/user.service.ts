import { Injectable, NotFoundException } from '@nestjs/common';
import { UserLogger } from './user.logger';

interface User {
  id: number;
  name: string;
}
@Injectable()
export class UserService {
  constructor(private readonly userLogger: UserLogger) {}
  users: User[] = [
    { id: 1, name: 'John' },
    { id: 2, name: 'Jane' },
  ];

  getUsers(name?: string): User[] {
    this.userLogger.log('Finding user');
    if (name) {
      return this.users.filter((user) => user.name.includes(name));
    }
    return this.users;
  }

  getUserById(id: number): User | undefined {
    const user = this.users.find((user) => user.id === +id);
    if (!user) throw new NotFoundException(`User with id ${id} not found`);
    return user;
  }

  createUser(name: string): User {
    const user = {
      id: this.users.length + 1,
      name,
    };
    this.users.push(user);
    return user;
  }

  updateUser(id: number, name: string): User | undefined {
    const user = this.users.find((user) => user.id === id);
    if (user) {
      user.name = name;
      return user;
    }
    return undefined;
  }

  deleteUser(id: number): boolean {
    const index = this.users.findIndex((user) => user.id === +id);
    if (index !== -1) {
      this.users.splice(index, 1);
      return true;
    }
    return false;
  }
}
