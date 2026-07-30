import z from "zod";

export const logoutSchema = {
  body: z.object({
    logoutOption: z.enum(["all", "one"]),
  }),
};

export const uploadProfilePicSchema = {
  file: z.object({
    originalname: z.string(),
    mimetype: z.string(),
  }),
};
