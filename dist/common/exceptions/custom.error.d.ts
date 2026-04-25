declare class CustomErr extends Error {
    statusCode: number;
    constructor(message: string, statusCode: number, cause?: unknown);
}
export default CustomErr;
//# sourceMappingURL=custom.error.d.ts.map