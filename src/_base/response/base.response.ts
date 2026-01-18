import { ApiProperty } from "@nestjs/swagger";

export class BaseResponse<T> {
    @ApiProperty()
    data: T;
    @ApiProperty()
    success: boolean;
    @ApiProperty()
    message: string;
    constructor(data: T, message: string, success: boolean) {
        this.data = data;
        this.message = message;
        this.success = success
    }

}
