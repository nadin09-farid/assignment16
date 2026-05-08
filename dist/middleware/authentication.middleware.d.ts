import type { Request, Response, NextFunction } from "express";
import { TokenType } from "../common/enums/token.enum.js";
export declare function authentication(tokenTypeParam?: TokenType): (req: Request, res: Response, next: NextFunction) => Promise<void>;
//# sourceMappingURL=authentication.middleware.d.ts.map