import {genkit} from 'genkit';
import {googleAI} from '@genkit-ai/googleai';

const googleApiKey = process.env.GOOGLE_API_KEY?.trim();

export const isGoogleApiKeyConfigured =
  Boolean(googleApiKey) && googleApiKey !== 'PASTE_YOUR_GEMINI_API_KEY_HERE';

export function getGoogleApiKey() {
  if (!isGoogleApiKeyConfigured) {
    throw new Error('Missing GOOGLE_API_KEY. Add your Gemini API key to the .env file.');
  }

  return googleApiKey;
}

export const ai = genkit({
  plugins: [googleAI({apiKey: isGoogleApiKeyConfigured ? googleApiKey : false})],
  model: googleAI.model('gemini-2.5-flash'),
});
