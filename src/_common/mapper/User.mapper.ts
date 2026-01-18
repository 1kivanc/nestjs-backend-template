import { User } from "@user/entities/user.entity";
import { UserResponse } from "@common/response/User.response";

export class UserMapper {
    static toDto(user: User): UserResponse {
        const dto = new UserResponse();
        dto.id = user.id;
        dto.name = user.name;
        dto.lastname = user.lastname;
        dto.email = user.email;
        dto.phone = user.phone;
        return dto;
    }
}
