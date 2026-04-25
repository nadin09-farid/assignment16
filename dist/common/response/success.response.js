function successResponse({ res, statusCode, msg = 'Done', data, }) {
    return res.status(statusCode).json({ msg, data });
}
export default successResponse;
//# sourceMappingURL=success.response.js.map