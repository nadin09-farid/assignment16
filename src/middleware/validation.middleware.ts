import type { Request, Response, NextFunction } from "express";
import { z, type ZodType, type ZodError } from "zod";
import {
  BadRequestException,
  MapGQLError,
} from "../common/exceptions/domain.exception.js";
import { GenderEnum } from "../common/enums/user.enums.js";
import { Types } from "mongoose";

type KeyReqType = keyof Request;

export function validation(
  validationSchema: Partial<Record<KeyReqType, ZodType>>,
) {
  return (req: Request, res: Response, next: NextFunction) => {
    const validationErrs: { path: PropertyKey[]; message: string }[] = [];

    for (const key of Object.keys(validationSchema) as KeyReqType[]) {
      if (validationSchema[key] == undefined) {
        continue;
      }

      if (key === "body" && req.files) {
        req.body.files = req.files;
      }

      const validationResult = validationSchema[key].safeParse(req[key]);
      if (!validationResult.success) {
        validationErrs.push(
          ...validationResult.error.issues.map((ele) => {
            return { path: ele.path, message: ele.message };
          }),
        );
      }
    }
    console.log(validationErrs);

    if (validationErrs.length > 0) {
      throw new BadRequestException("Invalid Validation", {
        cause: validationErrs,
      });
    }
    next();
  };
}

export function validationGQL<T = any>(validationSchema: ZodType, value: T) {
  const validationResult = validationSchema.safeParse(value);

  if (!validationResult.success) {
    MapGQLError(
      new BadRequestException(
        "Validatioonn ERRoR",
        validationResult.error.issues.map((ele) => {
          return { path: ele.path, message: ele.message };
        }),
      ),
    );
  }
}

export function validationReakTime<T = any>(
  validationSchema: ZodType,
  value: T,
) {
  const validationResult = validationSchema.safeParse(value);

  if (!validationResult.success) {
    throw new BadRequestException(
      "Validatioonn ERRoR",
      validationResult.error.issues.map((ele) => {
        return { path: ele.path, message: ele.message };
      }),
    );
  }
}

export const commonValidationFields = {
  userName: z.string().min(3).max(10),
  password: z
    .string()
    .regex(
      new RegExp(/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^a-zA-Z0-9]).{8,16}/),
    ),
  confirmPassword: z.string(),
  email: z.email(),
  age: z.number().positive().optional(),
  gender: z.enum(GenderEnum).optional(),
  phone: z
    .string()
    .regex(new RegExp(/^(\+201|00201|01)(0|1|2|5)\d{8}$/))
    .optional(),
  otp: z.string().regex(new RegExp(/\d{6}/)),
  id: z.object({ id: z.string() }).refine((args) => {
    (Types.ObjectId.isValid(args.id), "Invalid ObjectId");
  }),
};
