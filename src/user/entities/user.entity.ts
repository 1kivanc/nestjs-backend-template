import { Column, Entity } from "typeorm";
import { BaseEntity } from "src/_base/entity/base.entity";
import { UserTypes } from "src/_common/enums/UserTypes.enum";
import { ApiProperty } from "@nestjs/swagger";

@Entity()
export class User extends BaseEntity {
    @ApiProperty()
    @Column()
    name: string;

    @ApiProperty()
    @Column()
    lastname: string;

    @ApiProperty()
    @Column({ unique: true })
    email: string;

    @ApiProperty({ required: false })
    @Column({ nullable: true })
    phone: string;

    @ApiProperty()
    @Column()
    password?: string;

    @ApiProperty({ enum: UserTypes })
    @Column({ type: 'enum', enum: UserTypes, default: UserTypes.USER })
    role: UserTypes;
}
