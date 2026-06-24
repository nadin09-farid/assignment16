import multer from "multer";
import { StorgaeApprochEnum } from "../enums/multer.enum.js";
import {tmpdir} from 'node:os' ;
import { randomUUID } from "node:crypto";
import { allowedFileFormats, fileFilter } from "./multer.validation.js";

function cloudFileUpload ({
    storageApproch = StorgaeApprochEnum.Memory,
    allowedFileFormate = allowedFileFormats.img,
    fileSize = 5,
}: {
    storageApproch? : StorgaeApprochEnum;
    allowedFileFormate?: string[];
    fileSize?: number;
}){
    const storage = storageApproch == StorgaeApprochEnum.Memory 
    ? multer.memoryStorage()
    : multer.diskStorage({
        destination(req , file , callback){
            callback(null , tmpdir());
        },
        filename(req , file , callback){
            callback(null , `${randomUUID()}_${file.originalname}`);
        },
    });
    return multer({
        storage,
        fileFilter : fileFilter(allowedFileFormate),
        limits: {fileSize : fileSize * 1024 * 1024},
    });
}

export default cloudFileUpload;