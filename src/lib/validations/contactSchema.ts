import { z } from 'zod';

export const contactSchema = z.object({
  fullName: z.string().trim().min(2, 'Please enter your full name'),
  email: z.string().trim().email('Please enter a valid email address'),
  company: z.string().trim().optional().or(z.literal('')),
  message: z.string().trim().min(10, 'Message should be at least 10 characters'),
});

export type ContactFormValues = z.infer<typeof contactSchema>;
