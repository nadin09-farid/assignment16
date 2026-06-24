import type { FileFilterCallback } from "multer";
import { BadRequestException } from "../exceptions/domain.exception.js";
import type {Request} from 'express';


export const allowedFileFormats = {
    img : ['image/png' , 'image/jpg'],
    video : ['video/mp4'],
    pdf : ['application/pdf'],
};


export function fileFilter(allowedFileFormate : string[]){
    return (req : Request, file : Express.Multer.File, cb: FileFilterCallback) => {
        if(!allowedFileFormate.includes(file.mimetype)){
            return cb(new BadRequestException('Invalid Formate'));
        }
        return cb(null , true);
    };
};