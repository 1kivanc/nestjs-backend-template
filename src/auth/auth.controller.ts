import { BadGatewayException, Body, Controller, Get, Inject, Post, Req, Res, SetMetadata, UseGuards } from '@nestjs/common';
import { LoginRequestDTO } from './dto/request/LoginRequest.dto';
import { Response } from 'express';
import { LoginResponseDTO } from './dto/response/Login.response.dto';
import { BaseResponse } from 'src/_base/response/base.response';
import { ResponseMessages } from 'src/_common/enums/ResponseMessages.enum';
import { AuthService } from './auth.service';
import { RegisterRequestDTO } from './dto/request/RegisterRequest.dto';
import { UserTypes } from 'src/_common/enums/UserTypes.enum';
import { RegisterResponseDTO } from './dto/response/Register.response.dto';
import { RolesGuard } from 'src/_common/guard/roles.guard';
import { UserMapper } from 'src/_common/mapper/User.mapper';

import { ApiTags, ApiResponse } from '@nestjs/swagger';

@ApiTags('Auth')
@Controller('auth')
export class AuthController {
    constructor(@Inject(AuthService) private readonly authService: AuthService) { }

    @Post('login')
    @ApiResponse({ status: 201, description: 'Login successful', type: LoginResponseDTO })
    async login(@Body() body: LoginRequestDTO, @Res() res: Response<LoginResponseDTO>): Promise<void> {
        try {
            const result = await this.authService.login(body);
            const userData = UserMapper.toDto(result.user);
            res.json(new BaseResponse({ user: userData, accessToken: result.accessToken, refreshToken: result.refreshToken }, ResponseMessages.SUCCESS, true));
        } catch (ex) {
            throw ex;
        }
    }

    @Post('register')
    async register(@Body() body: RegisterRequestDTO, @Res() res: Response<RegisterResponseDTO>): Promise<void> {
        try {
            const result = await this.authService.register(body);
            const userData = UserMapper.toDto(result.user);
            res.json(new BaseResponse({ user: userData, accessToken: result.accessToken, refreshToken: result.refreshToken }, ResponseMessages.SUCCESS, true));
        } catch (ex) {
            throw ex;
        }
    }
    
    @Get('token')
    getToken(@Req() req: any) {
        return req.headers['authorization'];
    }

    @Post('logout')
    logout() { }

    @Post('refresh-token')
    refreshToken() { }

    @Get('guard')
    @UseGuards(RolesGuard)
    @SetMetadata('roles', [UserTypes.USER, UserTypes.ADMIN])
    guard(@Req() req: any) {
        console.log(req.user);
        return "Success";
    }
}
