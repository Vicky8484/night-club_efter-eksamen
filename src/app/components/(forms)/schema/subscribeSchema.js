import * as z from "zod";

export const SubscribeSchema = z.object({
  email: z
    .string("Email is required")
    .trim()
    .min(1, "Please enter your email address")
    .pipe(z.email("Please enter a valid email")),
});

export const initialSubscribe = {
  email: "",
};
