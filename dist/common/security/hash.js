import { compare, hash } from 'bcrypt';
import { SALT_ROUND } from '../../config/config.service.js';
import { number } from 'zod';
export async function hashOperation({ plainText, rounds = SALT_ROUND }) {
    return await hash(plainText, rounds);
}
;
export async function compareOperation({ plainValue, hashedValue }) {
    return await compare(plainValue, hashedValue);
}
;
//# sourceMappingURL=hash.js.map