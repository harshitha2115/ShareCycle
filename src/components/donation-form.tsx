'use client';

import { useFormState, useFormStatus } from 'react-dom';
import { createDonation } from '@/lib/actions';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { ITEM_CATEGORIES, ITEM_CONDITIONS } from '@/lib/definitions';
import { useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';
import { Send } from 'lucide-react';

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full font-bold">
      {pending ? 'Submitting...' : <> <Send className="mr-2 h-4 w-4" /> Submit Donation </>}
    </Button>
  );
}

export function DonationForm() {
  const initialState = { message: null, errors: {} };
  const [state, dispatch] = useFormState(createDonation, initialState);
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
          <Input id="name" name="name" placeholder="Jane Doe" required />
          {state.errors?.name && <p className="text-sm text-destructive">{state.errors.name}</p>}
        </div>
        <div className="space-y-2">
          <Label htmlFor="email">Your Email</Label>
          <Input id="email" name="email" type="email" placeholder="jane.doe@example.com" required />
          {state.errors?.email && <p className="text-sm text-destructive">{state.errors.email}</p>}
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="category">Category</Label>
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
            <Label htmlFor="condition">Condition</Label>
            <Select name="condition" required>
                <SelectTrigger id="condition">
                    <SelectValue placeholder="Select the item's condition" />
                </SelectTrigger>
                <SelectContent>
                    {ITEM_CONDITIONS.map(con => <SelectItem key={con} value={con}>{con}</SelectItem>)}
                </SelectContent>
            </Select>
            {state.errors?.condition && <p className="text-sm text-destructive">{state.errors.condition}</p>}
          </div>
      </div>
      <div className="space-y-2">
        <Label htmlFor="description">Item Description</Label>
        <Textarea id="description" name="description" placeholder="Describe the item, its features, and any defects." required />
        {state.errors?.description && <p className="text-sm text-destructive">{state.errors.description}</p>}
      </div>
       <p className="text-xs text-muted-foreground">Note: Photo uploads are not available in this demo. A random relevant image will be assigned.</p>
      <SubmitButton />
    </form>
  );
}
