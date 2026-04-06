"use client";

import { useTrainingStore } from "@/store/useTrainingStore";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { format } from "date-fns";
import { Download, HardDrive } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Checkpoints() {
  const { checkpoints } = useTrainingStore();

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-sm font-medium">Checkpoints</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {checkpoints.length === 0 ? (
            <div className="text-sm text-muted-foreground text-center py-4">No checkpoints saved yet.</div>
          ) : (
            checkpoints.map((cp) => (
              <div key={cp.id} className="flex items-center justify-between p-3 border rounded-lg hover:bg-muted/50 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-primary/10 rounded-full">
                    <HardDrive className="h-4 w-4 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">Epoch {cp.epoch} (Step {cp.step.toLocaleString()})</p>
                    <p className="text-xs text-muted-foreground">
                      {format(cp.timestamp, 'MMM d, HH:mm')} • Eval: {cp.eval_score.toFixed(4)}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-xs text-muted-foreground">{cp.size}</span>
                  <Button variant="ghost" size="icon" className="h-8 w-8">
                    <Download className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))
          )}
        </div>
      </CardContent>
    </Card>
  );
}
