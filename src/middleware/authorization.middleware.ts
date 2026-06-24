import type { RoleEnum } from "../common/enums/user.enums.js";
import { MapGQLError, UnauthorizedException } from "../common/exceptions/domain.exception.js";




function authorizationGQL (userRole : RoleEnum , endPointRoles : RoleEnum[]){
    if(! endPointRoles.includes(userRole)){
        MapGQLError(new UnauthorizedException("You Don't Have Access honey"));
    }
}

export default authorizationGQL;