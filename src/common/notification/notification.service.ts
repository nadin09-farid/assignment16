import path from 'node:path';
import { readFileSync } from 'node:fs';
import admin from 'firebase-admin';
import { th } from 'zod/locales';

class NotificationService {
    private _serviceAccount = JSON.parse(
        readFileSync(
            path.resolve('./social-media-6cb37-firebase-adminsdk-fbsvc-b60bd0c42d.json')
        ) as unknown as string,
    );

    private _client: admin.app.App;
    constructor() {
        this._client = admin.initializeApp({
            credential: admin.credential.cert(this._serviceAccount)
        });
    }

    async sendNotification({
        token,
        data,
    }: {
        token: string;
        data : {title : string ; body : string};
    }){
        return await this._client.messaging().send({token, data});
    }

    async sendNotifications({
        tokens,
        data,
    }: {
        tokens: string[];
        data : {title : string ; body : string};
    }){
        return await Promise.all(tokens.map((token) =>{
            return this.sendNotification({token,data});
        }));
    }
}


export default new NotificationService();