"use client";

import { useTrainingStore } from "@/store/useTrainingStore";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { formatNumber, formatTime } from "@/lib/utils";
import { Activity, Cpu, HardDrive, Zap, Clock, TrendingDown } from "lucide-react";

export function TopCards() {
  const { history, currentStep, currentEpoch, totalSteps, status } = useTrainingStore();
  
  const latest = history[history.length - 1] || {
    loss: 0,
    lr: 0,
    grad_norm: 0,
    tokens_per_sec: 0,
    gpu_util: 0,
    gpu_mem: 0
  };

  const progress = (currentStep / totalSteps) * 100;
  
  // Estimate ETA
  const stepsRemaining = totalSteps - currentStep;
  // Assuming batch size is roughly tokens_per_sec / some_constant, but let's just mock ETA
  // If we do 10 steps per second (from mock)
  const etaSeconds = stepsRemaining / 10; 

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Training Progress</CardTitle>
          <Activity className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{currentStep.toLocaleString()} / {totalSteps.toLocaleString()}</div>
          <p className="text-xs text-muted-foreground mb-2">Epoch {currentEpoch}</p>
          <Progress value={progress} className="h-2" />
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Loss</CardTitle>
          <TrendingDown className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{latest.loss.toFixed(4)}</div>
          <p className="text-xs text-muted-foreground">
            LR: {latest.lr.toExponential(2)} | Grad Norm: {latest.grad_norm.toFixed(2)}
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Throughput</CardTitle>
          <Zap className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{formatNumber(latest.tokens_per_sec)} tok/s</div>
          <p className="text-xs text-muted-foreground flex items-center gap-1 mt-1">
            <Clock className="h-3 w-3" /> ETA: {formatTime(etaSeconds)}
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">GPU Usage</CardTitle>
          <Cpu className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{latest.gpu_util.toFixed(1)}%</div>
          <p className="text-xs text-muted-foreground flex items-center gap-1 mt-1">
            <HardDrive className="h-3 w-3" /> Mem: {latest.gpu_mem.toFixed(1)} GB
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
