import { z } from "zod";

export const emailSchema = z.string().email({ message: "Invalid email address" });
export const passwordSchema = z.string().min(8, { message: "Password must be at least 8 characters" });

export const loginSchema = z.object({
    email: emailSchema,
    password: passwordSchema,
});

export type LoginInput = z.infer<typeof loginSchema>;
