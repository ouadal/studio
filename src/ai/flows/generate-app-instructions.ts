'use server';

/**
 * @fileOverview This file defines a Genkit flow to generate clear instructions for running and deploying the IoT Central application.
 *
 * - generateAppInstructions - A function that generates instructions for the application.
 * - GenerateAppInstructionsInput - The input type for the generateAppInstructions function.
 * - GenerateAppInstructionsOutput - The return type for the generateAppInstructions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateAppInstructionsInputSchema = z.object({
  appName: z.string().describe('The name of the application.'),
  features: z.array(z.string()).describe('A list of the application features.'),
  uiStyleGuide: z.string().describe('A description of the UI style guide.'),
});
export type GenerateAppInstructionsInput = z.infer<typeof GenerateAppInstructionsInputSchema>;

const GenerateAppInstructionsOutputSchema = z.object({
  instructions: z.string().describe('Clear, step-by-step instructions for running and deploying the application.'),
});
export type GenerateAppInstructionsOutput = z.infer<typeof GenerateAppInstructionsOutputSchema>;

export async function generateAppInstructions(input: GenerateAppInstructionsInput): Promise<GenerateAppInstructionsOutput> {
  return generateAppInstructionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateAppInstructionsPrompt',
  input: {schema: GenerateAppInstructionsInputSchema},
  output: {schema: GenerateAppInstructionsOutputSchema},
  prompt: `You are an expert software development technical writer. Your job is to generate concise, clear instructions for running and deploying an application.

  Application Name: {{appName}}
  Features: {{#each features}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}
  UI Style Guide: {{uiStyleGuide}}

  Instructions:`, 
});

const generateAppInstructionsFlow = ai.defineFlow(
  {
    name: 'generateAppInstructionsFlow',
    inputSchema: GenerateAppInstructionsInputSchema,
    outputSchema: GenerateAppInstructionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
