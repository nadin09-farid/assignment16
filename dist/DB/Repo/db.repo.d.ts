import type { CreateOptions, Model, ProjectionType, QueryFilter, QueryOptions } from "mongoose";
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
}
export default DBRepo;
//# sourceMappingURL=db.repo.d.ts.map