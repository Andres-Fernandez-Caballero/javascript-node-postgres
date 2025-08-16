import { Controller, Get, Post } from '@nestjs/common';
import { AuthService } from './auth.service';
import { RegisterUserDto } from './dto/RegisterUser.dto';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('register')
  register(user: RegisterUserDto) {
    return user;
    return this.authService.register(user);
  }

  @Get('users')
  users() {
    return 'valor';
  }
}
