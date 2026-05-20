import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CalendarDays, CheckCircle, Clock, Star, Stethoscope } from "lucide-react";
import { useTranslations } from "next-intl";
import Image from "next/image";

const doctors = [
  {
    name: "Dr. Amanpreet Kaur",
    specialization: "General Physician",
    availability: "Mon - Sat (9 AM - 5 PM)",
    days: "6 days a week",
    status: "Available",
    image: "https://picsum.photos/200/200?random=10",
    dataAiHint: "young doctor smiling",
    rating: 4.7,
  },
  {
    name: "Dr. Balwinder Singh",
    specialization: "General Physician",
    availability: "Mon, Wed, Fri (10 AM - 4 PM)",
    days: "3 days a week",
    status: "Available",
    image: "https://picsum.photos/200/200?random=11",
    dataAiHint: "male doctor",
    rating: 4.6,
  },
  {
    name: "Dr. Sunita Sharma",
    specialization: "General Physician",
    availability: "Tue, Thu (9 AM - 1 PM)",
    days: "2 days a week",
    status: "Unavailable",
    image: "https://picsum.photos/200/200?random=12",
    dataAiHint: "female doctor serious",
    rating: 4.8,
  },
];

const sortedDoctors = [...doctors].sort((a, b) => {
  if (a.status === "Available" && b.status !== "Available") return -1;
  if (a.status !== "Available" && b.status === "Available") return 1;
  return 0;
});

function DoctorCard({ doctor }: { doctor: (typeof doctors)[0] }) {
  return (
    <Card className="flex flex-col">
      <CardHeader className="flex flex-row items-center gap-4">
        <Image
          src={doctor.image}
          alt={`Photo of ${doctor.name}`}
          width={80}
          height={80}
          className="rounded-full"
          data-ai-hint={doctor.dataAiHint}
        />
        <div className="flex-1">
          <CardTitle className="whitespace-normal">{doctor.name}</CardTitle>
          <CardDescription className="flex items-center gap-2">
            <Stethoscope className="h-4 w-4" />
            {doctor.specialization}
          </CardDescription>
          <div className="mt-2 flex items-center gap-1 text-xs text-muted-foreground">
            <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
            <span className="font-semibold">{doctor.rating}</span>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2 text-sm text-muted-foreground">
          <p className="flex items-center gap-2">
            <Clock className="h-4 w-4 text-primary/70" /> {doctor.availability}
          </p>
          <p className="flex items-center gap-2">
            <CalendarDays className="h-4 w-4 text-primary/70" /> {doctor.days}
          </p>
        </div>
        {doctor.status === "Available" ? (
          <Badge className="bg-green-600/10 text-green-700 shadow-neon-green hover:bg-green-600/20">
            <CheckCircle className="mr-1 h-3 w-3" />
            {doctor.status}
          </Badge>
        ) : (
          <Badge variant="outline">{doctor.status}</Badge>
        )}
      </CardContent>
    </Card>
  );
}

export default function AamAadmiClinicDoctorsPage() {
  const t = useTranslations("AamAadmiClinic");

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">{t("doctorsAtClinicTitle")}</h1>
        <p className="text-muted-foreground">{t("doctorsAtClinicDescription")}</p>
      </div>
      <div className="grid gap-6 pt-4 md:grid-cols-2 lg:grid-cols-3">
        {sortedDoctors.map(doctor => (
          <DoctorCard key={doctor.name} doctor={doctor} />
        ))}
      </div>
    </div>
  );
}
