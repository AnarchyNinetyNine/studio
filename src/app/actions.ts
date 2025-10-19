'use server';

import { z } from 'zod';

export type FormState = {
  message: string;
  errors?: {
    name?: string[];
    email?: string[];
    message?: string[];
  };
  success: boolean;
};

const contactSchema = z.object({
  name: z.string().min(2, { message: 'Name must be at least 2 characters.' }),
  email: z.string().email({ message: 'Please enter a valid email address.' }),
  message: z.string().min(10, { message: 'Message must be at least 10 characters.' }),
});

export async function submitContactForm(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  
  const validatedFields = contactSchema.safeParse({
    name: formData.get('name'),
    email: formData.get('email'),
    message: formData.get('message'),
  });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: 'Validation failed. Please check your input.',
      success: false,
    };
  }

  try {
    // In a real application, you would process the data here 
    // (e.g., send an email, save to a database).
    console.log('Form data submitted successfully:', validatedFields.data);
    
    return { message: 'Thank you for your message! We will get back to you soon.', success: true };

  } catch (e) {
    console.error('Form submission error:', e);
    return { message: 'An unexpected error occurred. Please try again.', success: false };
  }
}
