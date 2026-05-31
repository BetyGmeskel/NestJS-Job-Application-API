import { JwtService } from '@nestjs/jwt';
import { UsersService } from '../users/users.service';
import { RegisterUserDto } from './dto/register-user.dto';
import { LoginDto } from './dto/login.dto';
export declare class AuthService {
    private usersService;
    private jwtService;
    constructor(usersService: UsersService, jwtService: JwtService);
    register(registerUserDto: RegisterUserDto): Promise<{
        id: string;
        email: string;
        name: string;
        role: string;
    }>;
    login(loginDto: LoginDto): Promise<{
        access_token: string;
    }>;
}
