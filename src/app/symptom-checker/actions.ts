"use server";

import { aiSymptomChecker } from "@/ai/flows/ai-symptom-checker";
import { aiImageHealthAnalysis } from "@/ai/flows/ai-image-health-analysis";
import { textToSpeech } from "@/ai/flows/text-to-speech";
import { z } from "zod";

const symptomSchema = z.object({
  symptoms: z.string().min(10, "Please describe your symptoms in more detail for an accurate check."),
});

function getFriendlyAIError(error: unknown, fallback: string) {
  const message = error instanceof Error ? error.message : "";
  const lowerMessage = message.toLowerCase();

  if (lowerMessage.includes("missing google_api_key")) {
    return "Gemini AI is not configured. Please add a valid GOOGLE_API_KEY and try again.";
  }

  if (
    lowerMessage.includes("fetch failed") ||
    lowerMessage.includes("network") ||
    lowerMessage.includes("timeout") ||
    lowerMessage.includes("econnreset")
  ) {
    return "Network connection failed while contacting Gemini AI. Check your internet connection and retry.";
  }

  if (
    lowerMessage.includes("quota") ||
    lowerMessage.includes("rate") ||
    lowerMessage.includes("429")
  ) {
    return "Gemini AI is temporarily busy or rate limited. Please wait a moment and retry.";
  }

  if (
    lowerMessage.includes("google") ||
    lowerMessage.includes("gemini") ||
    lowerMessage.includes("api key")
  ) {
    return "Gemini AI could not complete the request right now. Please retry in a few moments.";
  }

  return fallback;
}

type State = {
  data?: {
    possibleConditions: string;
    recommendations: string;
    preventiveMeasures: string;
    basicTreatmentGuidance: string;
    urgency: string;
  };
  error?: string;
  fieldErrors?: {
    symptoms?: string[];
  }
};

type ImageState = {
  data?: {
    possibleConditionAnalysis: string;
    recommendations: string;
    preventiveSuggestions: string;
    basicCareGuidance: string;
    urgency: string;
  };
  error?: string;
  fieldErrors?: {
    image?: string[];
    concern?: string[];
  };
};

export async function getDiagnosis(prevState: State, formData: FormData): Promise<State> {
  const validatedFields = symptomSchema.safeParse({
    symptoms: formData.get("symptoms"),
  });

  if (!validatedFields.success) {
    return {
      fieldErrors: validatedFields.error.flatten().fieldErrors,
    };
  }

  try {
    const result = await aiSymptomChecker({
      symptoms: validatedFields.data.symptoms,
    });
    return { data: result };
  } catch (error) {
    console.error(error);
    return {
      error: getFriendlyAIError(
        error,
        "An unexpected error occurred during symptom analysis. Please retry."
      ),
    };
  }
}

export async function getImageAnalysis(
  prevState: ImageState,
  formData: FormData
): Promise<ImageState> {
  const image = formData.get("image");
  const concern = formData.get("concern");

  if (!(image instanceof File) || image.size === 0) {
    return { fieldErrors: { image: ["Please upload an image of the visible symptom."] } };
  }

  if (!image.type.startsWith("image/")) {
    return { fieldErrors: { image: ["Please upload a valid image file."] } };
  }

  if (image.size > 5 * 1024 * 1024) {
    return { fieldErrors: { image: ["Please upload an image smaller than 5 MB."] } };
  }

  const concernText = typeof concern === "string" ? concern.trim() : "";

  try {
    const buffer = Buffer.from(await image.arrayBuffer());
    const imageDataUri = `data:${image.type};base64,${buffer.toString("base64")}`;
    const result = await aiImageHealthAnalysis({
      imageDataUri,
      concern: concernText || undefined,
    });

    return { data: result };
  } catch (error) {
    console.error(error);
    return {
      error: getFriendlyAIError(
        error,
        "Image analysis could not be completed. Please retry with a clear, well-lit image."
      ),
    };
  }
}

type AudioState = {
  data?: {
    media: string;
  };
  error?: string;
  fieldErrors?: {
    symptoms?: string[];
  }
};

export async function getDiagnosisAudio(input: {symptoms: string}): Promise<AudioState> {
    const validatedFields = symptomSchema.safeParse({
    symptoms: input.symptoms,
  });

  if (!validatedFields.success) {
    return {
      fieldErrors: validatedFields.error.flatten().fieldErrors,
    };
  }

  try {
    const result = await textToSpeech({
      text: validatedFields.data.symptoms,
    });
    return { data: result };
  } catch (error) {
    console.error(error);
    return {
      error: getFriendlyAIError(
        error,
        "Could not generate audio for the diagnosis. The text result is still available."
      ),
    };
  }
}
