class CustomErr extends Error {
    statusCode;
    constructor(message, statusCode, cause) {
        super(message, { cause });
        this.statusCode = statusCode;
        this.name = this.constructor.name;
    }
}
export default CustomErr;
//# sourceMappingURL=custom.error.js.map