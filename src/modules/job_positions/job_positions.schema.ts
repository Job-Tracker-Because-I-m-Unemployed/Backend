import z from "zod";

export const JobPositionSchema = z.object({
  title: z.string().trim().min(1, "El titulo de la vacante es requerido"),
  description: z.string().optional(),
  salary: z.string().optional(),
  location: z.string().optional(),
  modality: z.string().optional(),
  url: z.string().url().optional(),
  skills: z.array(z.string().trim()).default([]),
});

export type CreateJobPositionInput = z.infer<typeof JobPositionSchema>;

export const UpdateJobPositionSchema = JobPositionSchema.partial().refine(
  (data) => Object.keys(data).length > 0,
  "Debes proporcionar al menos una propiedad para actualizar",
);

export type UpdateJobPositionInput = z.infer<typeof UpdateJobPositionSchema>;
