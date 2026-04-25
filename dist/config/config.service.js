import dotenv from 'dotenv';
import path from 'path';
export const NODE_ENV = process.env.NODE_ENV;
dotenv.config({ path: path.resolve('./.env.dev') });
export const SERVER_PORT = process.env.PORT || 3000;
export const DB_URL_LOCAL = process.env.DB_URL_LOCAL || "";
export const DB_URL_ATLAS = process.env.DB_URL_ATLAS || "";
export const ENCRYPTION_KEY = process.env.ENCRYPTION_KEY;
export const SALT_ROUND = Number(process.env.SALT_ROUND) || 10;
export const REDIS_URL = process.env.REDIS_URL;
export const TOKEN_SIGNATURE_USER_ACCESS = process.env.TOKEN_SIGNATURE_USER_ACCESS;
export const TOKEN_SIGNATURE_USER_REFRESH = process.env.TOKEN_SIGNATURE_USER_REFRESH;
export const TOKEN_SIGNATURE_ADMIN_ACCESS = process.env.TOKEN_SIGNATURE_ADMIN_ACCESS;
export const TOKEN_SIGNATURE_ADMIN_REFRESH = process.env.TOKEN_SIGNATURE_ADMIN_REFRESH;
//# sourceMappingURL=config.service.js.map