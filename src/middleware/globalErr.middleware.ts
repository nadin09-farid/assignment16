import type { NextFunction , Request , Response} from "express";


interface IError extends Error{
    statusCode : number;
}


function globalErrorHandlingMiddleware (
    err: IError , 
    req : Request , 
    res : Response , 
    next : NextFunction){
        
        res.status(err.statusCode || 400)
        .json({errMsg : err.message , stack : err.stack , err})
}
export default globalErrorHandlingMiddleware;
