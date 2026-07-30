import {
  S3Client,
  PutObjectCommand,
  ObjectCannedACL,
  DeleteObjectCommand,
  GetObjectCommand,
  DeleteObjectsCommand,
  ListObjectsV2Command,
} from "@aws-sdk/client-s3";
import { randomUUID } from "node:crypto";
import {
  APPLICATION_NAME,
  BUCKET_NAME,
  REGION,
  S3BUCKET_ACCESS_KEY,
  S3BUCKET_SECRET_ACCESS_KEY,
} from "../../config/config.service.js";
import { StorgaeApprochEnum } from "../enums/multer.enum.js";
import { Upload } from "@aws-sdk/lib-storage";
import { createReadStream } from "node:fs";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";

class S3BucketService {
  private _client = new S3Client({
    region: REGION,
    credentials: {
      accessKeyId: S3BUCKET_ACCESS_KEY,
      secretAccessKey: S3BUCKET_SECRET_ACCESS_KEY,
    },
  });

  async uploadFile({
    file,
    path,
  }: {
    file: Express.Multer.File;
    path: string;
  }) {
    const command = new PutObjectCommand({
      Bucket: BUCKET_NAME,
      Key: `${APPLICATION_NAME}/${path}/${randomUUID()}_${file.originalname}`,
      Body: file.buffer,
      ContentType: file.mimetype,
      ACL: ObjectCannedACL.private,
    });

    await this._client.send(command);
    return command.input.Key!;
  }

  async createPreSignedUrlUploadFile({
    originalname,
    contentType,
    path,
  }: {
    originalname: string;
    contentType: string;
    path: string;
  }) {
    const command = new PutObjectCommand({
      Bucket: BUCKET_NAME,
      Key: `${APPLICATION_NAME}/${path}/${randomUUID()}_${originalname}`,
      ContentType: contentType,
      ACL: ObjectCannedACL.private,
    });
    const url = await getSignedUrl(this._client, command, { expiresIn: 3600 });

    return { key: command.input.Key!, url };
  }

  async uploadLargeFiles({
    file,
    path,
    uploadApproach = StorgaeApprochEnum.Disk,
  }: {
    file: Express.Multer.File;
    path: string;
    uploadApproach?: StorgaeApprochEnum;
  }) {
    const command = new Upload({
      client: this._client,
      params: {
        Bucket: BUCKET_NAME,
        Key: `${APPLICATION_NAME}/${path}/${randomUUID()}_${file.originalname}`,
        Body:
          uploadApproach == StorgaeApprochEnum.Memory
            ? file.buffer
            : createReadStream(file.path),
        ContentType: file.mimetype,
      },
    });
    command.on("httpUploadProgress", (progress) => {
      console.log(
        `file uploading ${((progress.loaded as number) / (progress.total as number)) * 100}%`,
      );
    });
    const uploadedFile = await command.done();
    return uploadedFile.Key as string;
  }

  async uploadFiles({
    files,
    path,
    uploadApproach = StorgaeApprochEnum.Memory,
  }: {
    files: Express.Multer.File[];
    path: string;
    uploadApproach?: StorgaeApprochEnum;
  }) {
    const keys = await Promise.all(
      files.map((file) => {
        return uploadApproach == StorgaeApprochEnum.Memory
          ? this.uploadFile({ file, path })
          : this.uploadLargeFiles({
              file,
              path,
              uploadApproach: StorgaeApprochEnum.Disk,
            });
      }),
    );

    return keys;
  }

  async createPreSignedGetFile({
    Key,
    filename,
    download,
  }: {
    Key: string;
    filename?: string;
    download?: string;
  }) {
    const command = new GetObjectCommand({
      Bucket: BUCKET_NAME,
      Key,
      ResponseContentDisposition:
        download == "true" ? `attachment; filename=${filename}` : undefined,
    });
    return await getSignedUrl(this._client, command, { expiresIn: 3600 });
  }
  async deleteFile(Key: string) {
    const command = new DeleteObjectCommand({ Bucket: BUCKET_NAME, Key });
    return await this._client.send(command);
  }

  async deleteFiles(Keys: { Key: string }[]) {
    const command = new DeleteObjectsCommand({
      Bucket: BUCKET_NAME,
      Delete: { Objects: Keys },
    });
    return await this._client.send(command);
  }

  async listFolderKeys(Prefix: string) {
    const command = new ListObjectsV2Command({
      Bucket: BUCKET_NAME,
      Prefix: `${APPLICATION_NAME}/${Prefix}`,
    });
    return await this._client.send(command);
  }
}

export default new S3BucketService();
