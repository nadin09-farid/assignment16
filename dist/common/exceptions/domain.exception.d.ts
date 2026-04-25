import CustomErr from "./custom.error.js";
export declare class BadRequestException extends CustomErr {
    constructor(message?: string, cause?: unknown);
}
export declare class UnauthorizedException extends CustomErr {
    constructor(message?: string, cause?: unknown);
}
export declare class NotFoundException extends CustomErr {
    constructor(message?: string, cause?: unknown);
}
export declare class ConflictException extends CustomErr {
    constructor(message?: string, cause?: unknown);
}
//# sourceMappingURL=domain.exception.d.ts.map