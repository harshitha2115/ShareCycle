'use client';

import { useFormState, useFormStatus } from 'react-dom';
import { submitContactForm } from '@/lib/actions';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { useEffect, useRef } from 'react';
import { useToast } from '@/hooks/use-toast';
import { Send } from 'lucide-react';

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full font-bold">
      {pending ? 'Sending...' : <> <Send className="mr-2 h-4 w-4" /> Send Message </>}
    </Button>
  );
}

export function ContactForm() {
  const initialState = { message: null, errors: {} };
  const [state, dispatch] = useFormState(submitContactForm, initialState);
  const { toast } = useToast();
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.message) {
      if (state.errors) {
        toast({
          variant: 'destructive',
          title: 'Submission Failed',
          description: state.message,
        });
      } else {
        toast({
          variant: 'default',
          title: 'Message Sent!',
          description: state.message,
          className: 'bg-green-100 border-green-300 text-green-800'
        });
        formRef.current?.reset();
      }
    }
  }, [state, toast]);

  return (
    <form ref={formRef} action={dispatch} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="name">Your Name</Label>
          <Input id="name" name="name" placeholder="Jane Doe" required />
          {state.errors?.name && <p className="text-sm text-destructive">{state.errors.name}</p>}
        </div>
        <div className="space-y-2">
          <Label htmlFor="email">Your Email</Label>
          <Input id="email" name="email" type="email" placeholder="jane.doe@example.com" required />
          {state.errors?.email && <p className="text-sm text-destructive">{state.errors.email}</p>}
        </div>
      </div>
      <div className="space-y-2">
        <Label htmlFor="message">Message</Label>
        <Textarea id="message" name="message" placeholder="Your message here..." rows={5} required />
        {state.errors?.message && <p className="text-sm text-destructive">{state.errors.message}</p>}
      </div>
      <SubmitButton />
    </form>
  );
}
