'use server';
/**
 * @fileOverview Analyzes condominium health based on uploaded financial and operational data.
 *
 * - analyzeCondominiumHealth - Analyzes condominium health and returns a diagnostic overview.
 * - AnalyzeCondominiumHealthInput - The input type for the analyzeCondominiumHealth function.
 * - AnalyzeCondominiumHealthOutput - The return type for the analyzeCondominiumHealth function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeCondominiumHealthInputSchema = z.object({
  financialData: z
    .string()
    .describe(
      'The condominium financial data as a data URI that must include a MIME type and use Base64 encoding. Expected format: data:<mimetype>;base64,<encoded_data>.'
    ),
  operationalData: z
    .string()
    .describe(
      'The condominium operational data as a data URI that must include a MIME type and use Base64 encoding. Expected format: data:<mimetype>;base64,<encoded_data>.'
    ),
});
export type AnalyzeCondominiumHealthInput = z.infer<
  typeof AnalyzeCondominiumHealthInputSchema
>;

const AnalyzeCondominiumHealthOutputSchema = z.object({
  diagnosticOverview: z
    .string()
    .describe('The AI-powered diagnostic overview of the condominium health.'),
});
export type AnalyzeCondominiumHealthOutput = z.infer<
  typeof AnalyzeCondominiumHealthOutputSchema
>;

export async function analyzeCondominiumHealth(
  input: AnalyzeCondominiumHealthInput
): Promise<AnalyzeCondominiumHealthOutput> {
  return analyzeCondominiumHealthFlow(input);
}

const prompt = ai.definePrompt({
  name: 'condominiumHealthAnalyzerPrompt',
  input: {schema: AnalyzeCondominiumHealthInputSchema},
  output: {schema: AnalyzeCondominiumHealthOutputSchema},
  prompt: `You are a real estate expert specializing in diagnosing the financial and operational health of condominiums.

You will use the provided financial and operational data to create a diagnostic overview of the condominium's health, and summarize your findings in the diagnosticOverview output field.

Financial Data: {{media url=financialData}}
Operational Data: {{media url=operationalData}}`,
});

const analyzeCondominiumHealthFlow = ai.defineFlow(
  {
    name: 'analyzeCondominiumHealthFlow',
    inputSchema: AnalyzeCondominiumHealthInputSchema,
    outputSchema: AnalyzeCondominiumHealthOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
