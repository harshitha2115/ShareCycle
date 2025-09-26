'use client';

import { useFormState, useFormStatus } from 'react-dom';
import { createRequest } from '@/lib/actions';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { ITEM_CATEGORIES } from '@/lib/definitions';
import { useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';
import { Send } from 'lucide-react';

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full font-bold">
      {pending ? 'Submitting...' : <> <Send className="mr-2 h-4 w-4" /> Submit Request </>}
    </Button>
  );
}

export function RequestForm() {
  const initialState = { message: null, errors: {} };
  const [state, dispatch] = useFormState(createRequest, initialState);
  const { toast } = useToast();

  useEffect(() => {
    if (state.message && state.errors) {
      toast({
        variant: 'destructive',
        title: 'Submission Failed',
        description: state.message,
      });
    }
  }, [state, toast]);

  return (
    <form action={dispatch} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="name">Your Name</Label>
          <Input id="name" name="name" placeholder="John Appleseed" required />
          {state.errors?.name && <p className="text-sm text-destructive">{state.errors.name}</p>}
        </div>
        <div className="space-y-2">
          <Label htmlFor="email">Your Email</Label>
          <Input id="email" name="email" type="email" placeholder="john.appleseed@example.com" required />
          {state.errors?.email && <p className="text-sm text-destructive">{state.errors.email}</p>}
        </div>
      </div>
      <div className="space-y-2">
        <Label htmlFor="category">Category Needed</Label>
        <Select name="category" required>
            <SelectTrigger id="category">
                <SelectValue placeholder="Select a category" />
            </SelectTrigger>
            <SelectContent>
                {ITEM_CATEGORIES.map(cat => <SelectItem key={cat} value={cat}>{cat}</SelectItem>)}
            </SelectContent>
        </Select>
        {state.errors?.category && <p className="text-sm text-destructive">{state.errors.category}</p>}
      </div>
      <div className="space-y-2">
        <Label htmlFor="description">Describe Your Need</Label>
        <Textarea id="description" name="description" placeholder="Please describe the item you need and why it would be helpful." required />
        {state.errors?.description && <p className="text-sm text-destructive">{state.errors.description}</p>}
      </div>
      <SubmitButton />
    </form>
  );
}
