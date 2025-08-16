import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from 'src/users/user.entity';
import { Repository } from 'typeorm';
import { RegisterUserDto } from './dto/RegisterUser.dto';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(User) private readonly entityRepository: Repository<User>,
  ) {}

  register(user: RegisterUserDto) {
    const newUser = this.entityRepository.create(user);
    return this.entityRepository.save(newUser);
  }
}
