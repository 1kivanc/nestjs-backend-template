import { registerAs } from "@nestjs/config";

export default registerAs('auth', () => ({
    jwtSecret: process.env.JWT_SECRET || 'fallback-secret',
    jwtExpiration: process.env.JWT_EXPIRATION || '1d',
}));
