import { Card, CardContent } from "@/components/ui/card";
import { AlertCircle } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-background p-4 relative overflow-hidden font-mono text-foreground">
      {/* Background glitch effect */}
      <div className="absolute inset-0 opacity-10 pointer-events-none bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0IiBoZWlnaHQ9IjQiPgo8cmVjdCB3aWR0aD0iNCIgaGVpZ2h0PSI0IiBmaWxsPSIjMDAwIiAvPgo8cmVjdCB3aWR0aD0iMSIgaGVpZ2h0PSIxIiBmaWxsPSIjMGYwIiAvPgo8L3N2Zz4=')] mix-blend-screen" />
      
      <Card className="w-full max-w-md bg-card/80 border-primary/50 shadow-[0_0_20px_rgba(0,255,65,0.2)]">
        <CardContent className="pt-6">
          <div className="flex mb-4 gap-2 border-b border-primary/30 pb-4">
            <AlertCircle className="h-8 w-8 text-destructive animate-pulse" />
            <h1 className="text-2xl font-bold text-destructive">404_NOT_FOUND</h1>
          </div>

          <div className="space-y-4 font-mono text-sm">
            <p className="text-muted-foreground">
              <span className="text-secondary mr-2">{'>'}</span>
              system response: connection refused
            </p>
            <p className="text-muted-foreground">
              <span className="text-secondary mr-2">{'>'}</span>
              reason: the requested resource does not exist
            </p>
            <div className="bg-black/50 p-4 border border-primary/20 rounded text-primary mt-4">
              [root@sys ~]# _<span className="blinking-cursor"></span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
