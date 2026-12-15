import { extendZodWithOpenApi } from "@asteasolutions/zod-to-openapi";
import { z } from "zod";

import { commonValidations } from "@/common/utils/commonValidation";

extendZodWithOpenApi(z);

export type User = z.infer<typeof UserSchema>;
export const UserSchema = z.object({
  id: z.number(),
  name: z.string(),
  email: z.string(),
  age: z.number(),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export type CreateUserInput = z.infer<typeof CreateUserSchema>;
export const CreateUserSchema = z.object({
  name: z
    .string()
    .trim() // 1º limpa as pontas: "  Ana  " → "Ana"
    .overwrite((value) => value.replace(/\s+/g, " ")) // junta espaços repetidos: "Ana   Maria" → "Ana Maria"
    .min(2, "Name must have at least 2 characters") // só valida DEPOIS de limpar
    .max(100, "Name must have at most 100 characters"),
  email: commonValidations.email,
  age: z.number().int().min(18).max(120),
});

// Input Validation for 'GET users/:id' endpoint
export const GetUserSchema = z.object({
  params: z.object({ id: commonValidations.id }),
});
