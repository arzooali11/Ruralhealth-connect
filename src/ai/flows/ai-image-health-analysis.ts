'use server';
/**
 * @fileOverview Gemini-powered image analysis for visible health concerns.
 */

import {googleAI} from '@genkit-ai/googleai';
import {ai, getGoogleApiKey} from '@/ai/genkit';
import {z} from 'genkit';

const AIImageHealthAnalysisInputSchema = z.object({
  imageDataUri: z
    .string()
    .describe(
      'A visible symptom image as a data URI that includes a MIME type and Base64 data.'
    ),
  concern: z
    .string()
    .optional()
    .describe('Optional user context about the visible symptom.'),
});
export type AIImageHealthAnalysisInput = z.infer<
  typeof AIImageHealthAnalysisInputSchema
>;

const AIImageHealthAnalysisOutputSchema = z.object({
  possibleConditionAnalysis: z
    .string()
    .describe('Possible visible health conditions or findings from the image.'),
  recommendations: z.string().describe('Practical healthcare recommendations.'),
  preventiveSuggestions: z
    .string()
    .describe('Preventive suggestions and hygiene or care measures.'),
  basicCareGuidance: z
    .string()
    .describe('Basic care guidance and red flags requiring urgent care.'),
  urgency: z.string().describe('A plain-language urgency level and safety warning.'),
});
export type AIImageHealthAnalysisOutput = z.infer<
  typeof AIImageHealthAnalysisOutputSchema
>;

export async function aiImageHealthAnalysis(
  input: AIImageHealthAnalysisInput
): Promise<AIImageHealthAnalysisOutput> {
  return aiImageHealthAnalysisFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiImageHealthAnalysisPrompt',
  model: googleAI.model('gemini-2.5-flash'),
  input: {schema: AIImageHealthAnalysisInputSchema},
  output: {schema: AIImageHealthAnalysisOutputSchema},
  config: {
    temperature: 0.2,
  },
  prompt: `You are an AI healthcare assistant that reviews images of visible symptoms such as skin redness, swelling, rashes, wounds, bruising, or irritation.
You are not a replacement for a licensed clinician. Do not claim certainty from the image.
Analyze visible patterns cautiously and return possible condition analysis, recommendations, preventive suggestions, basic care guidance, and urgency.
Include urgent warning signs such as spreading redness, fever, severe pain, pus, deep wounds, facial swelling, breathing difficulty, or symptoms in infants, elderly people, or high-risk patients.

User context: {{{concern}}}

Image: {{media url=imageDataUri}}
`,
});

const aiImageHealthAnalysisFlow = ai.defineFlow(
  {
    name: 'aiImageHealthAnalysisFlow',
    inputSchema: AIImageHealthAnalysisInputSchema,
    outputSchema: AIImageHealthAnalysisOutputSchema,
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
