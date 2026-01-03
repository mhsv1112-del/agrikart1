// This file is machine-generated - edit at your own risk.

'use server';

/**
 * @fileOverview An automatic data entry assistant for crop photos.
 *
 * - automaticDataEntryAssistant - A function that analyzes crop photos and suggests default values for crop type, quantity, and quality issues.
 * - AutomaticDataEntryAssistantInput - The input type for the automaticDataEntryAssistant function.
 * - AutomaticDataEntryAssistantOutput - The return type for the automaticDataEntryAssistant function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AutomaticDataEntryAssistantInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      'A photo of the crop, as a data URI that must include a MIME type and use Base64 encoding. Expected format: \'data:<mimetype>;base64,<encoded_data>\'.' // Corrected typo here
    ),
});
export type AutomaticDataEntryAssistantInput = z.infer<typeof AutomaticDataEntryAssistantInputSchema>;

const AutomaticDataEntryAssistantOutputSchema = z.object({
  cropType: z.string().describe('The type of crop.'),
  quantity: z.string().describe('The approximate quantity of the crop.'),
  qualityIssues: z.string().describe('Any notable quality issues with the crop, if any.'),
});
export type AutomaticDataEntryAssistantOutput = z.infer<typeof AutomaticDataEntryAssistantOutputSchema>;

export async function automaticDataEntryAssistant(
  input: AutomaticDataEntryAssistantInput
): Promise<AutomaticDataEntryAssistantOutput> {
  return automaticDataEntryAssistantFlow(input);
}

const automaticDataEntryAssistantPrompt = ai.definePrompt({
  name: 'automaticDataEntryAssistantPrompt',
  input: {schema: AutomaticDataEntryAssistantInputSchema},
  output: {schema: AutomaticDataEntryAssistantOutputSchema},
  prompt: `You are an automatic data entry assistant that analyzes uploaded crop photos and suggests default values for crop type, quantity, and quality issues in the data entry form.

  Analyze the following crop photo and extract the crop type, approximate quantity, and any notable quality issues. Set qualityIssues to \"None\" if there are no notable quality issues.

  Photo: {{media url=photoDataUri}}
  `,
});

const automaticDataEntryAssistantFlow = ai.defineFlow(
  {
    name: 'automaticDataEntryAssistantFlow',
    inputSchema: AutomaticDataEntryAssistantInputSchema,
    outputSchema: AutomaticDataEntryAssistantOutputSchema,
  },
  async input => {
    const {output} = await automaticDataEntryAssistantPrompt(input);
    return output!;
  }
);
