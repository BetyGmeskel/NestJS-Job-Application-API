import { Role } from '../../common/enums';
export declare class RegisterUserDto {
    email: string;
    name: string;
    password: string;
    role?: Role;
}
