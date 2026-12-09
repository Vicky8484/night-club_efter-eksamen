import * as z from "zod";

export const BookTableForms = z.object({
  eventId: z.string().min(1, "Please Choose an Event"),

  name: z
    .string()
    .trim()
    .min(1, "The field cannot be empty.")
    .regex(/^[\p{L} ]+$/u, "use only letters and spaces."),
  email: z.email("Please enter a valid email"),
  guests: z.coerce.number().min(1, "At least 1 guest").max(8, "You can max reserve for eight people at once."),
  phone: z.string().trim().min(1, "Phone is required"),
  table: z.string().min(1, "Please select a table"),
  date: z.string().min(1, "Please Choose a date"),
  comment: z.string().trim().optional(),
});

export const initialBooking = {
  name: "",
  email: "",
  guests: "",
  phone: "",
  table: "",
  comment: "",
  date: "",
};
