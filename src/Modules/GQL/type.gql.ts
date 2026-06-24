import type { JwtPayload } from "jsonwebtoken";
import type { IHUser } from "../../DB/Models/User.Model.js";



export type ContextType = {user: IHUser , tokenPayload : JwtPayload};