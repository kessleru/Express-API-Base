import { z } from "zod";

export const commonValidations = {
	id: z
		.string()
		.refine((data) => !Number.isNaN(Number(data)), "ID must be a numeric value")
		.transform(Number)
		.refine((num) => num > 0, "ID must be a positive number"),
	// Normaliza antes de validar: tira espaços e deixa minúsculo, depois confere o formato.
	// A ordem importa: z.email().trim() validaria ANTES do trim e rejeitaria " a@b.com ".
	email: z.string().trim().toLowerCase().pipe(z.email()),
	// ... other common validations
};
