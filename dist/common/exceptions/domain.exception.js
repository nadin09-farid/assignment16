import CustomErr from "./custom.error.js";
export class BadRequestException extends CustomErr {
    constructor(message = 'Bad Request', cause) {
        super(message, 404, cause);
    }
}
export class UnauthorizedException extends CustomErr {
    constructor(message = 'Unautherized', cause) {
        super(message, 401, cause);
    }
}
export class NotFoundException extends CustomErr {
    constructor(message = 'Not Found', cause) {
        super(message, 404, cause);
    }
}
export class ConflictException extends CustomErr {
    constructor(message = 'Conflict', cause) {
        super(message, 409, cause);
    }
}
//# sourceMappingURL=domain.exception.js.map