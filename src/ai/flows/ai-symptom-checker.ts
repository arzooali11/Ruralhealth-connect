'use server';
/**
 * @fileOverview This file defines a Genkit flow for an AI-powered symptom checker.
 *
 * It allows users to input their symptoms and receive structured healthcare guidance.
 *
 * @file AISymptomChecker
 * @param {AISymptomCheckerInput} input - The input for the symptom checker.
 * @returns {Promise<AISymptomCheckerOutput>} - A promise that resolves to the output of the symptom checker.
 */

import {googleAI} from '@genkit-ai/googleai';
import {ai, getGoogleApiKey} from '@/ai/genkit';
import {z} from 'genkit';

const AISymptomCheckerInputSchema = z.object({
  symptoms: z
    .string()
    .describe(
      'A description of the symptoms experienced by the user, either typed or spoken.'
    ),
});
export type AISymptomCheckerInput = z.infer<typeof AISymptomCheckerInputSchema>;

const AISymptomCheckerOutputSchema = z.object({
  possibleConditions: z
    .string()
    .describe(
      'A concise list of possible health conditions based on the symptoms provided by the user.'
    ),
  recommendations: z.string().describe('Practical next steps and self-care recommendations.'),
  preventiveMeasures: z.string().describe('Preventive steps that may reduce risk or worsening.'),
  basicTreatmentGuidance: z.string().describe('Basic treatment guidance and when to seek urgent care.'),
  urgency: z.string().describe('A plain-language urgency level and safety warning.'),
});
export type AISymptomCheckerOutput = z.infer<typeof AISymptomCheckerOutputSchema>;

export async function aiSymptomChecker(
  input: AISymptomCheckerInput
): Promise<AISymptomCheckerOutput> {
  return aiSymptomCheckerFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiSymptomCheckerPrompt',
  model: googleAI.model('gemini-2.5-flash'),
  input: {schema: AISymptomCheckerInputSchema},
  output: {schema: AISymptomCheckerOutputSchema},
  config: {
    temperature: 0.3,
  },
  prompt: `You are an AI-powered symptom checker. Based on the symptoms provided by the user, provide cautious healthcare guidance.
You are not a replacement for a licensed clinician. Keep the response clear and useful for rural healthcare users.
Return possible conditions, recommendations, preventive measures, basic treatment guidance, and urgency.
Mention emergency warning signs when relevant.

Symptoms: {{{symptoms}}}
`,
});

const aiSymptomCheckerFlow = ai.defineFlow(
  {
    name: 'aiSymptomCheckerFlow',
    inputSchema: AISymptomCheckerInputSchema,
    outputSchema: AISymptomCheckerOutputSchema,
  },
  async input => {
    const {output} = await prompt(input, {
      config: {
        apiKey: getGoogleApiKey(),
      },
    });
    return output!;
  }
);
