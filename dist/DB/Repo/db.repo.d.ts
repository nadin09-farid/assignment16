import type { CreateOptions, Model, MongooseUpdateQueryOptions, ProjectionType, QueryFilter, QueryOptions, Types, UpdateQuery } from "mongoose";
declare abstract class DBRepo<T> {
    protected Model: Model<T>;
    constructor(Model: Model<T>);
    create({ data, options }: {
        data: any;
        options?: CreateOptions;
    }): Promise<import("mongoose").IfAny<T, any, import("mongoose").Document<unknown, {}, T, {}, import("mongoose").DefaultSchemaOptions> & import("mongoose").Require_id<T> & {
        __v: number;
    } & import("mongoose").AddDefaultId<T, {}, import("mongoose").DefaultSchemaOptions>>[]>;
    findOne({ filter, projection, options, }: {
        filter?: QueryFilter<T>;
        projection?: ProjectionType<T> | null | undefined;
        options?: QueryOptions<T>;
    }): Promise<import("mongoose").IfAny<T, any, import("mongoose").Document<unknown, {}, T, {}, import("mongoose").DefaultSchemaOptions> & import("mongoose").Require_id<T> & {
        __v: number;
    } & import("mongoose").AddDefaultId<T, {}, import("mongoose").DefaultSchemaOptions>> | null>;
    findById({ id, projection, options, }: {
        id: string | Types.ObjectId;
        projection?: ProjectionType<T> | null | undefined;
        options?: QueryOptions<T>;
    }): Promise<import("mongoose").IfAny<T, any, import("mongoose").Document<unknown, {}, T, {}, import("mongoose").DefaultSchemaOptions> & import("mongoose").Require_id<T> & {
        __v: number;
    } & import("mongoose").AddDefaultId<T, {}, import("mongoose").DefaultSchemaOptions>> | null>;
    updateOne({ filter, update, options }: {
        filter: QueryFilter<T>;
        update: UpdateQuery<T>;
        options?: MongooseUpdateQueryOptions;
    }): Promise<import("mongoose").UpdateWriteOpResult>;
}
export default DBRepo;
//# sourceMappingURL=db.repo.d.ts.map