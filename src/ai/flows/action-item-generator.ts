'use server';

/**
 * @fileOverview Generates a prioritized list of actionable items and strategic recommendations based on a condominium's diagnostic overview.
 *
 * - generateActionItems - A function that generates action items based on the diagnostic overview.
 * - ActionItemGeneratorInput - The input type for the generateActionItems function.
 * - ActionItemGeneratorOutput - The return type for the generateActionItems function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ActionItemGeneratorInputSchema = z.object({
  diagnosticOverview: z
    .string()
    .describe('The diagnostic overview of the condominium.'),
});
export type ActionItemGeneratorInput = z.infer<typeof ActionItemGeneratorInputSchema>;

const ActionItemGeneratorOutputSchema = z.object({
  actionItems: z
    .string()
    .describe(
      'A prioritized list of actionable items and strategic recommendations.'
    ),
});
export type ActionItemGeneratorOutput = z.infer<typeof ActionItemGeneratorOutputSchema>;

export async function generateActionItems(
  input: ActionItemGeneratorInput
): Promise<ActionItemGeneratorOutput> {
  return actionItemGeneratorFlow(input);
}

const prompt = ai.definePrompt({
  name: 'actionItemGeneratorPrompt',
  input: {schema: ActionItemGeneratorInputSchema},
  output: {schema: ActionItemGeneratorOutputSchema},
  prompt: `You are a consultant specializing in condominium management.

  Based on the diagnostic overview of the condominium, provide a prioritized list of actionable items and strategic recommendations.

  Diagnostic Overview: {{{diagnosticOverview}}}

  Prioritized List of Actionable Items and Strategic Recommendations:`,
});

const actionItemGeneratorFlow = ai.defineFlow(
  {
    name: 'actionItemGeneratorFlow',
    inputSchema: ActionItemGeneratorInputSchema,
    outputSchema: ActionItemGeneratorOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
