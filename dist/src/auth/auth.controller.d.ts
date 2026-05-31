import { AuthService } from './auth.service';
import { RegisterUserDto } from './dto/register-user.dto';
import { LoginDto } from './dto/login.dto';
export declare class AuthController {
    private readonly authService;
    constructor(authService: AuthService);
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
