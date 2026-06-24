import { GraphQLNonNull, GraphQLString } from "graphql";
import userResolver from "./user.resolver.js";
import { userProfileType } from "./user.type.js";



class USerSchema  { 
    userQueries(){
        return { 
            getUserProfile : {
                type : userProfileType , 
                args : {userId : {type : new GraphQLNonNull(GraphQLString)}},
                resolve : userResolver.userProfile , 
                description : 'Get User Profile Dets'
            },
        };
    }
}


export default new USerSchema();