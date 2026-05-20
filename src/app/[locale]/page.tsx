import Link from "next/link";
import * as React from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Activity,
  ArrowRight,
  Camera,
  HeartPulse,
  Hospital,
  Pill,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { useLocale, useTranslations } from "next-intl";

export default function DashboardPage() {
  const t = useTranslations("Dashboard");
  const locale = useLocale();

  const features = [
    {
      title: t("aiSymptomChecker"),
      description: t("aiSymptomCheckerDescription"),
      href: "/symptom-checker",
      icon: <Sparkles className="size-8 text-primary" />,
    },
    {
      title: t("aiImageAnalysis"),
      description: t("aiImageAnalysisDescription"),
      href: "/symptom-checker",
      icon: <Camera className="size-8 text-primary" />,
    },
    {
      title: t("healthRecommendations"),
      description: t("healthRecommendationsDescription"),
      href: "/symptom-checker",
      icon: <HeartPulse className="size-8 text-primary" />,
    },
    {
      title: t("earlyHealthAwareness"),
      description: t("earlyHealthAwarenessDescription"),
      href: "/symptom-checker",
      icon: <ShieldCheck className="size-8 text-primary" />,
    },
  ];

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">{t("welcome")}</h1>
        <p className="text-muted-foreground">{t("tagline")}</p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        {features.map(feature => {
          const icon = React.cloneElement(feature.icon, {
            className: "size-8 text-white",
          });

          return (
            <Card
              key={feature.title}
              className="flex flex-col justify-between border-primary/30 bg-gradient-to-br from-primary to-slate-700 text-white transition-transform hover:scale-[1.02] hover:shadow-neon-primary"
            >
              <CardHeader>
                <div className="flex items-center gap-4">
                  {icon}
                  <CardTitle>{feature.title}</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-white/85">{feature.description}</CardDescription>
                <Button
                  asChild
                  variant="ghost"
                  className="mt-4 h-auto w-full justify-start p-2 text-white hover:bg-white/10 hover:text-white"
                >
                  <Link href={`/${locale}${feature.href}`}>
                    {t("checkNow")} <ArrowRight className="ml-2 size-4" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Link href={`/${locale}/medicines`} className="group">
          <Card className="h-full border-primary/50 bg-primary/10 transition-all group-hover:bg-primary/20 group-hover:shadow-neon-primary">
            <CardHeader>
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 rounded-full bg-primary/10 p-3">
                  <Pill className="size-8 text-primary" />
                </div>
                <div className="flex-1">
                  <CardTitle className="text-primary">{t("checkMedicines")}</CardTitle>
                  <CardDescription className="text-muted-foreground">
                    {t("checkMedicinesDescription")}
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <Button asChild>
                <span className="flex items-center">
                  {t("checkNow")}
                  <ArrowRight className="ml-2 size-4" />
                </span>
              </Button>
            </CardContent>
          </Card>
        </Link>

        <Link href={`/${locale}/aam-aadmi-clinic`} className="group">
          <Card className="h-full border-primary/50 bg-primary/10 transition-all group-hover:bg-primary/20 group-hover:shadow-neon-primary">
            <CardHeader>
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 rounded-full bg-primary/10 p-3">
                  <Hospital className="size-8 text-primary" />
                </div>
                <div className="flex-1">
                  <CardTitle className="text-primary">{t("aamAadmiClinicTitle")}</CardTitle>
                  <CardDescription className="text-muted-foreground">
                    {t("aamAadmiClinicDescription")}
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <Button asChild>
                <span className="flex items-center">
                  {t("exploreServices")}
                  <ArrowRight className="ml-2 size-4" />
                </span>
              </Button>
            </CardContent>
          </Card>
        </Link>
      </div>

      <Card className="border-primary/30">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Activity className="size-5 text-primary" />
            {t("earlyHealthAwareness")}
          </CardTitle>
          <CardDescription>{t("earlyHealthAwarenessDashboard")}</CardDescription>
        </CardHeader>
      </Card>
    </div>
  );
}
