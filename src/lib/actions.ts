'use server';

import { z } from 'zod';
import { addDonation, addRequest } from './data';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { ITEM_CATEGORIES, ITEM_CONDITIONS } from './definitions';
import { placeholderImages } from './placeholder-images';

const FormSchema = z.object({
  name: z.string().min(2, { message: 'Name must be at least 2 characters.' }),
  email: z.string().email({ message: 'Please enter a valid email address.' }),
  category: z.enum(ITEM_CATEGORIES, { errorMap: () => ({ message: "Please select a category."}) }),
  description: z.string().min(10, { message: 'Description must be at least 10 characters.' }),
});

const DonationSchema = FormSchema.extend({
  condition: z.enum(ITEM_CONDITIONS, { errorMap: () => ({ message: "Please select the item's condition."}) }),
});

const RequestSchema = FormSchema;

const ContactSchema = z.object({
    name: z.string().min(2, { message: 'Name must be at least 2 characters.' }),
    email: z.string().email({ message: 'Please enter a valid email address.' }),
    message: z.string().min(10, { message: 'Message must be at least 10 characters.' }),
});

const LoginSchema = z.object({
  email: z.string().email({ message: 'Please enter a valid email address.' }),
  password: z.string().min(6, { message: 'Password must be at least 6 characters.' }),
});


export type FormState = {
  errors?: {
    [key: string]: string[] | undefined;
  };
  message?: string | null;
};

export async function createDonation(prevState: FormState, formData: FormData): Promise<FormState> {
  const validatedFields = DonationSchema.safeParse({
    name: formData.get('name'),
    email: formData.get('email'),
    category: formData.get('category'),
    description: formData.get('description'),
    condition: formData.get('condition'),
  });

  if (!validatedFields.data) {
    return {
      errors: validatedFields.error?.flatten().fieldErrors,
      message: 'Failed to create donation. Please check the fields.',
    };
  }

  const { name, email, category, description, condition } = validatedFields.data;

  // For demo purposes, pick a random image based on category
  const imagePool = placeholderImages.filter(p => p.imageHint.toLowerCase().includes(category.toLowerCase()));
  const randomImage = imagePool.length > 0 ? imagePool[Math.floor(Math.random() * imagePool.length)] : placeholderImages[0];

  try {
    await addDonation({
      donor: { name, email },
      category,
      description,
      condition,
      imageUrl: randomImage.imageUrl,
      imageHint: randomImage.imageHint,
    });
  } catch (error) {
    return {
      message: 'Database Error: Failed to Create Donation.',
    };
  }

  revalidatePath('/');
  revalidatePath('/items');
  redirect('/donate?status=success');
}


export async function createRequest(prevState: FormState, formData: FormData): Promise<FormState> {
    const validatedFields = RequestSchema.safeParse({
        name: formData.get('name'),
        email: formData.get('email'),
        category: formData.get('category'),
        description: formData.get('description'),
    });

    if (!validatedFields.data) {
        return {
            errors: validatedFields.error?.flatten().fieldErrors,
            message: 'Failed to create request. Please check the fields.',
        };
    }

    const { name, email, category, description } = validatedFields.data;

    try {
        await addRequest({
            requester: { name, email },
            category,
            description,
        });
    } catch (error) {
        return {
            message: 'Database Error: Failed to Create Request.',
        };
    }
    
    revalidatePath('/admin/match');
    redirect('/request?status=success');
}

export async function submitContactForm(prevState: FormState, formData: FormData): Promise<FormState> {
    const validatedFields = ContactSchema.safeParse({
        name: formData.get('name'),
        email: formData.get('email'),
        message: formData.get('message'),
    });

    if (!validatedFields.data) {
        return {
            errors: validatedFields.error?.flatten().fieldErrors,
            message: 'Failed to send message. Please check the fields.',
        };
    }
    
    // In a real app, you would send an email or save to a database here.
    // We will just simulate a success response.
    console.log('Contact form submitted:', validatedFields.data);

    return { message: 'Success! Your message has been sent. We will get back to you shortly.' };
}

export async function authenticate(prevState: FormState, formData: FormData): Promise<FormState> {
    const validatedFields = LoginSchema.safeParse(Object.fromEntries(formData.entries()));
 
    if (!validatedFields.data) {
        return {
            errors: validatedFields.error?.flatten().fieldErrors,
            message: 'Login failed. Please check your credentials.',
        };
    }

    const { email } = validatedFields.data;
 
    // This is where you would typically handle authentication, e.g., with Firebase Auth.
    // For this demo, we'll just simulate a successful login.
    console.log(`User authenticated: ${email}`);
    
    // On successful login, you would typically redirect.
    // We will return a success message for now.
    // In a real app, use redirect: redirect('/');

    return { message: "Welcome back! You are now logged in." };
}
