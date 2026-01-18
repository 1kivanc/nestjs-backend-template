import { UserTypes } from "@common/enums/UserTypes.enum";

export interface JwtPayload {
    email: string;
    phone: string;
    name: string;
    lastname: string;
    id: number;
    role: UserTypes;
}