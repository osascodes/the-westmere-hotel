import { z } from "zod";

const required = (message: string) => z.string().min(1, message);

export const contactSchema = z.object({
  name: z.string().min(2, "Please enter your full name."),
  email: z.string().email("Please enter a valid email address."),
  phone: z
    .union([z.string().min(7, "Please enter a contact number."), z.literal("")])
    .optional(),
  subject: required("Please choose a subject."),
  message: z.string().min(20, "Please tell us a little more — at least 20 characters."),
});
export type ContactValues = z.infer<typeof contactSchema>;

const notPast = (value: string) => value >= new Date().toISOString().slice(0, 10);

export const diningSchema = z.object({
  name: z.string().min(2, "Please enter the name for the reservation."),
  email: z.string().email("Please enter a valid email address."),
  phone: z.string().min(7, "Please enter a contact number."),
  date: z.string().refine(notPast, "Please choose a date from today onwards."),
  time: required("Please choose a sitting."),
  party: required("Please choose a party size."),
  notes: z.string().optional(),
});
export type DiningValues = z.infer<typeof diningSchema>;

export const eventSchema = z.object({
  name: z.string().min(2, "Please enter your full name."),
  email: z.string().email("Please enter a valid email address."),
  organisation: z.string().min(2, "Please enter your organisation."),
  phone: z.string().min(7, "Please enter a contact number."),
  eventType: required("Please choose an event type."),
  date: z.string().refine(notPast, "Please choose a date from today onwards."),
  guests: z
    .number({ message: "Enter an expected number of guests." })
    .min(1, "At least one guest.")
    .max(400, "For more than 400 guests, please contact us directly."),
  venue: z.string().optional(),
  brief: z.string().min(20, "Please describe the event — at least 20 characters."),
});
export type EventValues = z.infer<typeof eventSchema>;

export const reservationSchema = z
  .object({
    checkIn: z.string().refine(notPast, "Check-in cannot be in the past."),
    checkOut: z.string().refine(notPast, "Check-out cannot be in the past."),
    guests: required("Please choose the number of guests."),
    rooms: required("Please choose the number of rooms."),
    room: required("Please choose a room category."),
    firstName: z.string().min(2, "Please enter your first name."),
    lastName: z.string().min(2, "Please enter your last name."),
    email: z.string().email("Please enter a valid email address."),
    phone: z.string().min(7, "Please enter a contact number."),
    requests: z.string().optional(),
  })
  .refine((values) => values.checkOut > values.checkIn, {
    message: "Check-out must be after check-in.",
    path: ["checkOut"],
  })
  .refine(
    (values) =>
      (new Date(values.checkOut).getTime() - new Date(values.checkIn).getTime()) /
        86_400_000 <=
      30,
    { message: "Stays longer than 30 nights are arranged by telephone.", path: ["checkOut"] },
  );
export type ReservationValues = z.infer<typeof reservationSchema>;
