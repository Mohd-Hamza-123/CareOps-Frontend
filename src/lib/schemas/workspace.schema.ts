import { z } from "zod";

export const workspaceSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Workspace name is required")
    .max(100, "Workspace name is too long"),

  address: z
    .string()
    .trim()
    .min(1, "Address is required"),

  contactEmail: z
    .string()
    .trim()
    .min(1, "Contact email is required")
    .email("Invalid email address"),

  timezone: z
    .string()
    .min(1, "Timezone is required"),
});

export type WorkspaceFormValues = z.infer<typeof workspaceSchema>;