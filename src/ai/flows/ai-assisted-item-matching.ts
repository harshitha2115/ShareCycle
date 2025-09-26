'use server';
/**
 * @fileOverview This file implements an AI-powered item matching flow that suggests matches between donated items and user requests.
 *
 * - aiAssistedItemMatching - A function that takes a donated item and a user request as input and returns a match suggestion.
 * - AiAssistedItemMatchingInput - The input type for the aiAssistedItemMatching function.
 * - AiAssistedItemMatchingOutput - The return type for the aiAssistedItemMatching function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AiAssistedItemMatchingInputSchema = z.object({
  donatedItemCategory: z.string().describe('The category of the donated item.'),
  donatedItemDescription: z.string().describe('The description of the donated item.'),
  userRequestCategory: z.string().describe('The category of the user request.'),
  userRequestDescription: z.string().describe('The description of the user request.'),
});
export type AiAssistedItemMatchingInput = z.infer<typeof AiAssistedItemMatchingInputSchema>;

const AiAssistedItemMatchingOutputSchema = z.object({
  matchSuggestion: z.string().describe('A suggestion on whether the donated item and user request are a good match, with reasoning.'),
});
export type AiAssistedItemMatchingOutput = z.infer<typeof AiAssistedItemMatchingOutputSchema>;

export async function aiAssistedItemMatching(input: AiAssistedItemMatchingInput): Promise<AiAssistedItemMatchingOutput> {
  return aiAssistedItemMatchingFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiAssistedItemMatchingPrompt',
  input: {schema: AiAssistedItemMatchingInputSchema},
  output: {schema: AiAssistedItemMatchingOutputSchema},
  prompt: `You are an expert in matching donated items with user requests.

You will receive the category and description of a donated item and a user request.

Based on this information, you will determine if the donated item is a good match for the user request.

Consider both the category and the description when making your determination. Explain your reasoning.

Donated Item Category: {{{donatedItemCategory}}}
Donated Item Description: {{{donatedItemDescription}}}
User Request Category: {{{userRequestCategory}}}
User Request Description: {{{userRequestDescription}}}`, 
});

const aiAssistedItemMatchingFlow = ai.defineFlow(
  {
    name: 'aiAssistedItemMatchingFlow',
    inputSchema: AiAssistedItemMatchingInputSchema,
    outputSchema: AiAssistedItemMatchingOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
