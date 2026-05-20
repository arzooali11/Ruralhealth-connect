"use client";

import { useActionState, useEffect, useRef, useState, useTransition } from "react";
import type { ChangeEvent, ReactNode, RefObject } from "react";
import { useFormStatus } from "react-dom";
import { getDiagnosis, getDiagnosisAudio, getImageAnalysis } from "@/app/symptom-checker/actions";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import {
  Activity,
  Camera,
  HeartPulse,
  Lightbulb,
  Loader2,
  Mic,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  UploadCloud,
  WifiOff,
} from "lucide-react";

const symptomLoadingMessages = [
  "Analyzing symptoms...",
  "Generating AI healthcare recommendations...",
  "Checking prevention and care guidance...",
  "Please wait...",
];

const imageLoadingMessages = [
  "Uploading image...",
  "Processing healthcare image...",
  "AI is analyzing visible symptoms...",
  "Preparing recommendations...",
];

function LoadingStatus({
  messages,
  previewUrl,
}: {
  messages: string[];
  previewUrl?: string | null;
}) {
  const { pending } = useFormStatus();
  const [messageIndex, setMessageIndex] = useState(0);
  const [progress, setProgress] = useState(18);
  const [isSlow, setIsSlow] = useState(false);

  useEffect(() => {
    if (!pending) {
      setMessageIndex(0);
      setProgress(18);
      setIsSlow(false);
      return;
    }

    const messageTimer = window.setInterval(() => {
      setMessageIndex(current => (current + 1) % messages.length);
    }, 1800);
    const progressTimer = window.setInterval(() => {
      setProgress(current => Math.min(current + Math.random() * 11, 92));
    }, 700);
    const slowTimer = window.setTimeout(() => {
      setIsSlow(true);
    }, 5000);

    return () => {
      window.clearInterval(messageTimer);
      window.clearInterval(progressTimer);
      window.clearTimeout(slowTimer);
    };
  }, [messages.length, pending]);

  if (!pending) {
    return null;
  }

  return (
    <div className="space-y-4 rounded-lg border border-primary/30 bg-primary/5 p-4 animate-in fade-in-50">
      <div className="flex items-start gap-3">
        <div className="rounded-full bg-primary/10 p-2">
          <HeartPulse className="h-5 w-5 animate-pulse text-primary" />
        </div>
        <div className="flex-1 space-y-2">
          <div className="flex items-center gap-2 text-sm font-semibold">
            <Loader2 className="h-4 w-4 animate-spin text-primary" />
            {messages[messageIndex]}
          </div>
          <Progress value={progress} className="h-2" />
          <p className="text-xs text-muted-foreground">
            Keep this page open while RuralHealth AI completes the analysis.
          </p>
        </div>
      </div>

      {previewUrl && (
        <div className="overflow-hidden rounded-lg border bg-background">
          <img
            src={previewUrl}
            alt="Uploaded symptom preview"
            className="h-44 w-full object-cover sm:h-56"
          />
        </div>
      )}

      {isSlow && (
        <Alert className="border-amber-500/50 bg-amber-500/10">
          <WifiOff className="h-4 w-4 text-amber-600" />
          <AlertTitle>Slow internet connection detected</AlertTitle>
          <AlertDescription>
            Still processing, please wait. Large images and weak networks can take longer.
          </AlertDescription>
        </Alert>
      )}
    </div>
  );
}

function SymptomSubmitButton() {
  const { pending } = useFormStatus();

  return (
    <Button type="submit" disabled={pending} className="w-full sm:w-auto">
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Analyzing...
        </>
      ) : (
        <>
          <Sparkles className="mr-2 h-4 w-4" />
          Check Symptoms
        </>
      )}
    </Button>
  );
}

function ImageSubmitButton() {
  const { pending } = useFormStatus();

  return (
    <Button type="submit" disabled={pending} className="w-full sm:w-auto">
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Processing...
        </>
      ) : (
        <>
          <Camera className="mr-2 h-4 w-4" />
          Analyze Image
        </>
      )}
    </Button>
  );
}

function SymptomFormFields({
  textareaRef,
  isRecording,
  onMicClick,
  fieldError,
}: {
  textareaRef: RefObject<HTMLTextAreaElement>;
  isRecording: boolean;
  onMicClick: () => void;
  fieldError?: string[];
}) {
  const { pending } = useFormStatus();

  return (
    <fieldset disabled={pending} className="space-y-4">
      <Textarea
        ref={textareaRef}
        name="symptoms"
        placeholder="Example: fever for two days, cough, body pain, mild headache, and tiredness..."
        rows={7}
        required
      />
      {fieldError && (
        <p className="text-sm font-medium text-destructive">{fieldError}</p>
      )}
      <div className="flex flex-col gap-2 sm:flex-row">
        <SymptomSubmitButton />
        <Button
          variant="outline"
          className="w-full sm:w-auto"
          onClick={onMicClick}
          type="button"
          disabled={pending}
        >
          <Mic className="mr-2 h-4 w-4" />
          {isRecording ? "Stop Listening" : "Speak Symptoms"}
        </Button>
      </div>
      <LoadingStatus messages={symptomLoadingMessages} />
    </fieldset>
  );
}

function ImageFormFields({
  previewUrl,
  onImageChange,
  fieldError,
}: {
  previewUrl: string | null;
  onImageChange: (event: ChangeEvent<HTMLInputElement>) => void;
  fieldError?: string[];
}) {
  const { pending } = useFormStatus();

  return (
    <fieldset disabled={pending} className="space-y-4">
      <div className="rounded-lg border border-dashed bg-background p-4">
        <label className="flex cursor-pointer flex-col items-center justify-center gap-3 text-center">
          <UploadCloud className="h-8 w-8 text-primary" />
          <span className="text-sm font-medium">Upload a visible symptom image</span>
          <span className="text-xs text-muted-foreground">
            JPG, PNG, or WebP under 5 MB works best.
          </span>
          <Input
            name="image"
            type="file"
            accept="image/*"
            required
            className="max-w-sm"
            onChange={onImageChange}
          />
        </label>
      </div>
      {previewUrl && (
        <div className="overflow-hidden rounded-lg border bg-background">
          <img
            src={previewUrl}
            alt="Uploaded symptom preview"
            className="h-44 w-full object-cover sm:h-56"
          />
        </div>
      )}
      {fieldError && (
        <p className="text-sm font-medium text-destructive">{fieldError}</p>
      )}
      <Textarea
        name="concern"
        placeholder="Optional: describe when it started, pain, fever, itching, or any injury."
        rows={4}
      />
      <ImageSubmitButton />
      <LoadingStatus messages={imageLoadingMessages} previewUrl={previewUrl} />
    </fieldset>
  );
}

function ResultBlock({
  title,
  children,
  icon,
}: {
  title: string;
  children: ReactNode;
  icon: ReactNode;
}) {
  return (
    <div className="rounded-lg border bg-background p-4">
      <div className="mb-2 flex items-center gap-2 font-semibold">
        {icon}
        <h3>{title}</h3>
      </div>
      <p className="whitespace-pre-wrap text-sm text-muted-foreground">{children}</p>
    </div>
  );
}

export default function SymptomCheckerPage() {
  const [symptomState, symptomAction] = useActionState(getDiagnosis, {});
  const [imageState, imageAction] = useActionState(getImageAnalysis, {});
  const symptomFormRef = useRef<HTMLFormElement>(null);
  const imageFormRef = useRef<HTMLFormElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);
  const recognitionRef = useRef<any>(null);
  const [isRecording, setIsRecording] = useState(false);
  const [imagePreviewUrl, setImagePreviewUrl] = useState<string | null>(null);
  const [audioState, setAudioState] = useState<{ data?: { media: string }; error?: string }>({});
  const [isAudioPending, startAudioTransition] = useTransition();
  const { toast } = useToast();

  useEffect(() => {
    return () => {
      if (imagePreviewUrl) {
        URL.revokeObjectURL(imagePreviewUrl);
      }
    };
  }, [imagePreviewUrl]);

  useEffect(() => {
    if (symptomState.data?.possibleConditions) {
      const audioText = [
        symptomState.data.possibleConditions,
        symptomState.data.recommendations,
        symptomState.data.preventiveMeasures,
        symptomState.data.basicTreatmentGuidance,
        symptomState.data.urgency,
      ].join("\n\n");

      startAudioTransition(() => {
        getDiagnosisAudio({ symptoms: audioText }).then(setAudioState);
      });
    }
  }, [symptomState.data]);

  useEffect(() => {
    if (audioState.data?.media && audioRef.current) {
      audioRef.current.src = audioState.data.media;
      audioRef.current.play();
    }
  }, [audioState.data]);

  useEffect(() => {
    const SpeechRecognitionApi =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

    if (!SpeechRecognitionApi) {
      return;
    }

    recognitionRef.current = new SpeechRecognitionApi();
    const recognition = recognitionRef.current;
    recognition.continuous = true;
    recognition.interimResults = true;

    recognition.onresult = (event: any) => {
      let finalTranscript = textareaRef.current?.value || "";

      for (let i = event.resultIndex; i < event.results.length; i += 1) {
        if (event.results[i].isFinal) {
          finalTranscript += event.results[i][0].transcript;
        }
      }

      if (textareaRef.current) {
        textareaRef.current.value = finalTranscript;
      }
    };

    recognition.onend = () => {
      setIsRecording(false);
    };

    recognition.onerror = (event: any) => {
      toast({
        variant: "destructive",
        title: "Speech recognition error",
        description: `An error occurred: ${event.error}`,
      });
      setIsRecording(false);
    };
  }, [toast]);

  const handleMicClick = () => {
    if (!recognitionRef.current) {
      toast({
        variant: "destructive",
        title: "Browser not supported",
        description: "Speech recognition is not supported in your browser.",
      });
      return;
    }

    if (isRecording) {
      recognitionRef.current.stop();
    } else {
      if (textareaRef.current) {
        textareaRef.current.value = "";
      }
      recognitionRef.current.start();
    }

    setIsRecording(!isRecording);
  };

  const handleImageChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];

    if (imagePreviewUrl) {
      URL.revokeObjectURL(imagePreviewUrl);
    }

    setImagePreviewUrl(file ? URL.createObjectURL(file) : null);
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">AI Health Analysis</h1>
        <p className="text-muted-foreground">
          Check symptoms, review visible concerns, and get AI-guided healthcare suggestions.
        </p>
      </div>

      <Alert>
        <Lightbulb className="h-4 w-4" />
        <AlertTitle>Health safety note</AlertTitle>
        <AlertDescription>
          AI results are educational and should not replace emergency care, diagnosis, or treatment from a qualified clinician.
        </AlertDescription>
      </Alert>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-primary" />
              AI Symptom Checker
            </CardTitle>
            <CardDescription>
              Enter symptoms in text format or speak them aloud for AI analysis.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form ref={symptomFormRef} action={symptomAction}>
              <SymptomFormFields
                textareaRef={textareaRef}
                isRecording={isRecording}
                onMicClick={handleMicClick}
                fieldError={symptomState?.fieldErrors?.symptoms}
              />
            </form>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Camera className="h-5 w-5 text-primary" />
              AI Image-Based Health Analysis
            </CardTitle>
            <CardDescription>
              Upload an image of visible symptoms such as redness, swelling, rashes, wounds, or irritation.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form ref={imageFormRef} action={imageAction}>
              <ImageFormFields
                previewUrl={imagePreviewUrl}
                onImageChange={handleImageChange}
                fieldError={imageState?.fieldErrors?.image}
              />
            </form>
          </CardContent>
        </Card>
      </div>

      {symptomState.error && (
        <Alert variant="destructive">
          <AlertTitle>Symptom analysis error</AlertTitle>
          <AlertDescription className="space-y-3">
            <p>{symptomState.error}</p>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => symptomFormRef.current?.requestSubmit()}
            >
              <RefreshCw className="mr-2 h-4 w-4" />
              Retry analysis
            </Button>
          </AlertDescription>
        </Alert>
      )}

      {imageState.error && (
        <Alert variant="destructive">
          <AlertTitle>Image analysis error</AlertTitle>
          <AlertDescription className="space-y-3">
            <p>{imageState.error}</p>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => imageFormRef.current?.requestSubmit()}
            >
              <RefreshCw className="mr-2 h-4 w-4" />
              Retry image analysis
            </Button>
          </AlertDescription>
        </Alert>
      )}

      {symptomState.data && (
        <Card className="border-primary/50">
          <CardHeader>
            <CardTitle className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <span className="flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-primary" />
                AI Symptom Results
              </span>
              {isAudioPending ? <Loader2 className="h-5 w-5 animate-spin" /> : <audio ref={audioRef} controls />}
            </CardTitle>
            <CardDescription>
              Review the possible conditions, care guidance, and prevention steps.
            </CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4 md:grid-cols-2">
            <ResultBlock title="Possible Conditions" icon={<Activity className="h-4 w-4 text-primary" />}>
              {symptomState.data.possibleConditions}
            </ResultBlock>
            <ResultBlock title="Health Recommendations" icon={<HeartPulse className="h-4 w-4 text-primary" />}>
              {symptomState.data.recommendations}
            </ResultBlock>
            <ResultBlock title="Preventive Measures" icon={<ShieldCheck className="h-4 w-4 text-primary" />}>
              {symptomState.data.preventiveMeasures}
            </ResultBlock>
            <ResultBlock title="Basic Treatment Guidance" icon={<Lightbulb className="h-4 w-4 text-primary" />}>
              {symptomState.data.basicTreatmentGuidance}
            </ResultBlock>
            <div className="md:col-span-2">
              <ResultBlock title="Urgency" icon={<HeartPulse className="h-4 w-4 text-destructive" />}>
                {symptomState.data.urgency}
              </ResultBlock>
            </div>
          </CardContent>
        </Card>
      )}

      {imageState.data && (
        <Card className="border-primary/50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Camera className="h-5 w-5 text-primary" />
              AI Image Analysis Results
            </CardTitle>
            <CardDescription>
              These findings are based on visible image patterns and the context you provided.
            </CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4 md:grid-cols-2">
            <ResultBlock title="Possible Condition Analysis" icon={<Activity className="h-4 w-4 text-primary" />}>
              {imageState.data.possibleConditionAnalysis}
            </ResultBlock>
            <ResultBlock title="Healthcare Guidance" icon={<HeartPulse className="h-4 w-4 text-primary" />}>
              {imageState.data.recommendations}
            </ResultBlock>
            <ResultBlock title="Preventive Suggestions" icon={<ShieldCheck className="h-4 w-4 text-primary" />}>
              {imageState.data.preventiveSuggestions}
            </ResultBlock>
            <ResultBlock title="Basic Care Guidance" icon={<Lightbulb className="h-4 w-4 text-primary" />}>
              {imageState.data.basicCareGuidance}
            </ResultBlock>
            <div className="md:col-span-2">
              <ResultBlock title="Urgency" icon={<HeartPulse className="h-4 w-4 text-destructive" />}>
                {imageState.data.urgency}
              </ResultBlock>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
