function globalErrorHandlingMiddleware(err, req, res, next) {
    res.status(err.statusCode || 400)
        .json({ errMsg: err.message, stack: err.stack, err });
}
export default globalErrorHandlingMiddleware;
//# sourceMappingURL=globalErr.middleware.js.map