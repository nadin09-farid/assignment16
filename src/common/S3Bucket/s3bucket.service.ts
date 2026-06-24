import {S3Client , PutObjectCommand, ObjectCannedACL} from '@aws-sdk/client-s3';
import { randomUUID } from "node:crypto";
import { S3BUCKET_ACCESS_KEY, S3BUCKET_SECRET_ACCESS_KEY } from '../../config/config.service.js';

class S3BucketService {
    private _client = new S3Client({
        region : 'eu-north-1',
        credentials : {
            accessKeyId : S3BUCKET_ACCESS_KEY,
            secretAccessKey : S3BUCKET_SECRET_ACCESS_KEY
        },
    });

    async uploadFile (file : Express.Multer.File){
        const command = new PutObjectCommand({
            Bucket : 'social-media-proj ',
            Key : `social-media/user/${randomUUID()}_${file.originalname}`,
            Body: file.buffer,
            ContentType : file.mimetype,
            ACL : ObjectCannedACL.private,
        });

        await this._client.send(command);
        return command.input.Key!;
    }
}
export default new S3BucketService();
