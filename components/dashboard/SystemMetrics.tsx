"use client";

import { useTrainingStore } from "@/store/useTrainingStore";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

export function SystemMetrics() {
  const latest = useTrainingStore((state) => state.history[state.history.length - 1]) || {
    gpu_util: 0,
    gpu_mem: 0,
    gpu_temp: 65
  };

  // Mocking CPU and RAM based on GPU for visual activity
  const cpuUtil = Math.min(100, latest.gpu_util * 0.4);
  const ramUtil = 64; // Static mock value

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-sm font-medium">System Metrics</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">GPU 0 Utilization</span>
            <span className="font-medium">{latest.gpu_util.toFixed(1)}%</span>
          </div>
          <Progress value={latest.gpu_util} className="h-2" />
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">GPU 0 Memory</span>
            <span className="font-medium">{latest.gpu_mem.toFixed(1)} GB / 80 GB</span>
          </div>
          <Progress value={(latest.gpu_mem / 80) * 100} className="h-2" />
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">GPU 0 Temp</span>
            <span className="font-medium">{latest.gpu_temp.toFixed(0)}°C</span>
          </div>
          <Progress value={(latest.gpu_temp / 100) * 100} className="h-2 [&>div]:bg-orange-500" />
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">CPU Utilization</span>
            <span className="font-medium">{cpuUtil.toFixed(1)}%</span>
          </div>
          <Progress value={cpuUtil} className="h-2 [&>div]:bg-blue-500" />
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">System RAM</span>
            <span className="font-medium">{ramUtil.toFixed(1)} GB / 128 GB</span>
          </div>
          <Progress value={(ramUtil / 128) * 100} className="h-2 [&>div]:bg-purple-500" />
        </div>
      </CardContent>
    </Card>
  );
}
