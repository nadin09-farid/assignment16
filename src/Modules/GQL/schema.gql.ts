import { GraphQLObjectType, GraphQLSchema } from "graphql";
import userSchema from "../user/GQL/user.schema.js";


const schema = new GraphQLSchema({
    query : new GraphQLObjectType({
        name : 'querySchema' ,
        fields : {
            ...userSchema.userQueries(),
        },
    }),
});

export default schema;