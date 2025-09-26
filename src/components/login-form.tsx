'use client';

import { useFormState, useFormStatus } from 'react-dom';
import { authenticate } from '@/lib/actions';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useEffect, useRef } from 'react';
import { useToast } from '@/hooks/use-toast';
import { LogIn } from 'lucide-react';
import Link from 'next/link';

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full font-bold">
      {pending ? 'Logging in...' : <> <LogIn className="mr-2 h-4 w-4" /> Login </>}
    </Button>
  );
}

export function LoginForm() {
  const initialState = { message: null, errors: {} };
  const [state, dispatch] = useFormState(authenticate, initialState);
  const { toast } = useToast();
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.message) {
      if (state.errors) {
        toast({
          variant: 'destructive',
          title: 'Login Failed',
          description: state.message,
        });
      } else {
        toast({
          variant: 'default',
          title: 'Login Successful!',
          description: state.message,
          className: 'bg-green-100 border-green-300 text-green-800'
        });
        formRef.current?.reset();
      }
    }
  }, [state, toast]);

  return (
    <form ref={formRef} action={dispatch} className="space-y-6">
        <div className="space-y-2">
          <Label htmlFor="email">Your Email</Label>
          <Input id="email" name="email" type="email" placeholder="jane.doe@example.com" required />
          {state.errors?.email && <p className="text-sm text-destructive">{state.errors.email}</p>}
        </div>
        <div className="space-y-2">
          <Label htmlFor="password">Password</Label>
          <Input id="password" name="password" type="password" placeholder="••••••••" required />
          {state.errors?.password && <p className="text-sm text-destructive">{state.errors.password}</p>}
        </div>
      <SubmitButton />
      <div className="text-center text-sm">
        Don't have an account?{' '}
        <Link href="#" className="underline text-primary">
            Sign up
        </Link>
      </div>
    </form>
  );
}
