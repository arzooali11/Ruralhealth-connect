import { Activity, HeartPulse } from "lucide-react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export function PageLoading() {
  return (
    <div className="space-y-8 animate-in fade-in-50">
      <div className="space-y-3">
        <div className="flex items-center gap-3">
          <div className="rounded-full bg-primary/10 p-3">
            <HeartPulse className="h-6 w-6 animate-pulse text-primary" />
          </div>
          <div>
            <p className="text-sm font-medium text-primary">Loading RuralHealth</p>
            <p className="text-sm text-muted-foreground">Preparing your healthcare workspace...</p>
          </div>
        </div>
        <div className="h-1.5 overflow-hidden rounded-full bg-primary/10">
          <div className="h-full w-1/3 animate-pulse rounded-full bg-primary" />
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {[0, 1, 2, 3].map(item => (
          <Card key={item}>
            <CardHeader className="space-y-3">
              <div className="flex items-center gap-3">
                <Activity className="h-5 w-5 text-primary" />
                <Skeleton className="h-5 w-40" />
              </div>
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-2/3" />
            </CardHeader>
            <CardContent>
              <Skeleton className="h-24 w-full" />
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
