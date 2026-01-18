import { registerAs } from "@nestjs/config";
import entities from "@common/typeorm";

export default registerAs('database', () => {
    return ({
        type: process.env.DB_TYPE || 'postgres',
        host: process.env.DB_HOST || 'localhost',
        port: process.env.DB_PORT ? parseInt(process.env.DB_PORT) : 5432,
        username: process.env.DB_USERNAME || 'postgres',
        password: process.env.DB_PASSWORD || '123456',
        database: process.env.DB_NAME || 'backend_db',
        entities: entities,
        synchronize: true,
    })
});