import { RoleEnum } from "../../../common/enums/user.enums.js";
import userRepo from "../../../DB/Repo/user.repo.js";
import authorizationGQL from "../../../middleware/authorization.middleware.js";
import { validationGQL } from "../../../middleware/validation.middleware.js";
import type { ContextType } from "../../GQL/type.gql.js";
import { getProfileSchema } from "./user.gql.validation.js";


class UserResolver { 
    private _userRepo = userRepo ;

    userProfile = async (
        parent : any , 
        args : {userId : string} , 
        context : ContextType 
    ) =>{
        authorizationGQL(context.user.role , [RoleEnum.User]);
        validationGQL<{userId : string}>(getProfileSchema , args);
        return context.user;
    }
}


export default new UserResolver();