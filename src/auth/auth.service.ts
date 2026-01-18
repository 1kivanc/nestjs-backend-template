import { BadGatewayException, Injectable, NotFoundException } from '@nestjs/common';
import { LoginRequestDTO } from './dto/request/LoginRequest.dto';
import * as bcrypt from 'bcrypt';
import { ResponseMessages } from 'src/_common/enums/ResponseMessages.enum';
import { RegisterRequestDTO } from './dto/request/RegisterRequest.dto';
import { JwtService } from '@nestjs/jwt';
import { JwtPayload } from 'src/_common/payloads/jwt.payload';
import { UserService } from 'src/user/user.service';
import { UserTypes } from 'src/_common/enums/UserTypes.enum';

@Injectable()
export class AuthService {
    constructor(
        private readonly userService: UserService,
        private readonly jwtService: JwtService
    ) { }

    async register(body: RegisterRequestDTO): Promise<{ user: any, refreshToken: string, accessToken: string }> {
        const isEmailAvailable = await this.userService.isEmailAvailable(body.email);
        const isPhoneAvailable = await this.userService.isPhoneAvailable(body.phone);
        
        if (isEmailAvailable) {
            throw new BadGatewayException(ResponseMessages.EMAIL_ALREADY_EXISTS);
        }
        if (isPhoneAvailable) {
            throw new BadGatewayException(ResponseMessages.PHONE_ALREADY_EXISTS);
        }

        const hashedPassword = await bcrypt.hash(body.password, 10);
        const user = await this.userService.create({ ...body, password: hashedPassword, role: UserTypes.USER });
        
        const payload: JwtPayload = { 
            email: user.email, 
            phone: user.phone, 
            name: user.name, 
            lastname: user.lastname, 
            id: user.id, 
            role: user.role 
        };
        const accessToken = this.jwtService.sign(payload);
        const refreshToken = this.jwtService.sign(payload, { expiresIn: '30d' });
        
        return { user, refreshToken, accessToken };
    }

    async login(data: LoginRequestDTO): Promise<{ user: any, refreshToken: string, accessToken: string }> {
        const user = await this.userService.findByEmailOrPhone(data.emailOrPhone);
        
        if (user && bcrypt.compareSync(data.password, user.password || '')) {
            const payload: JwtPayload = { 
                email: user.email, 
                phone: user.phone, 
                name: user.name, 
                lastname: user.lastname, 
                id: user.id, 
                role: user.role 
            };
            const accessToken = this.jwtService.sign(payload);
            const refreshToken = this.jwtService.sign(payload, { expiresIn: '30d' });
            return { user, refreshToken, accessToken };
        } else {
            throw new NotFoundException(ResponseMessages.PASSWORD_OR_EMAIL_WRONG);
        }
    }
}
