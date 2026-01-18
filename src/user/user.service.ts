import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from '@user/entities/user.entity';

@Injectable()
export class UserService {
    constructor(
        @InjectRepository(User)
        private readonly userRepository: Repository<User>,
    ) {}

    async create(data: Partial<User>): Promise<User> {
        return this.userRepository.save(data);
    }

    async findByEmail(email: string): Promise<User | null> {
        return this.userRepository.findOneBy({ email });
    }
    
    async findByEmailOrPhone(emailOrPhone: string): Promise<User | null> {
        return this.userRepository.findOne({
            where: [
                { email: emailOrPhone },
                { phone: emailOrPhone }
            ]
        });
    }

    async findById(id: number): Promise<User | null> {
        return this.userRepository.findOneBy({ id });
    }

    async isEmailAvailable(email: string): Promise<boolean> {
        const count = await this.userRepository.count({ where: { email } });
        return count > 0;
    }

    async isPhoneAvailable(phone: string): Promise<boolean> {
        const count = await this.userRepository.count({ where: { phone } });
        return count > 0;
    }
}
