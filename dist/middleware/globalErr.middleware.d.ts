import type { NextFunction, Request, Response } from "express";
interface IError extends Error {
    statusCode: number;
}
declare function globalErrorHandlingMiddleware(err: IError, req: Request, res: Response, next: NextFunction): void;
export default globalErrorHandlingMiddleware;
//# sourceMappingURL=globalErr.middleware.d.ts.map