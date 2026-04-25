import type { Response } from "express";
declare function successResponse<T>({ res, statusCode, msg, data, }: {
    res: Response;
    statusCode?: number;
    msg?: string;
    data?: T;
}): Response<any, Record<string, any>>;
export default successResponse;
//# sourceMappingURL=success.response.d.ts.map