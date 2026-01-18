import { BaseResponse } from "src/_base/response/base.response";
import { UserResponse } from "src/_common/response/User.response";
import { ApiProperty } from "@nestjs/swagger";

export class LoginResponse {
    @ApiProperty()
    accessToken: string;
    @ApiProperty()
    refreshToken: string;
    @ApiProperty({ type: UserResponse })
    user: UserResponse;
}

export class LoginResponseDTO extends BaseResponse<LoginResponse> {
    @ApiProperty({ type: LoginResponse })
    data: LoginResponse;
}