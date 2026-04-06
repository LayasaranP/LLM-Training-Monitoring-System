"use client";

import { useEffect, useRef } from 'react';
import { useTrainingStore, TrainingUpdate, LogEntry, Checkpoint } from '@/store/useTrainingStore';
import { toast } from 'sonner';

export function useMockDataGenerator() {
  const { isMocking, status, addUpdate, addLog, addCheckpoint, setStatus } = useTrainingStore();
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  
  // State for generation
  const stateRef = useRef({
    step: 0,
    epoch: 0,
    loss: 5.0,
    lr: 0.0001,
    stepsPerEpoch: 1000
  });

  useEffect(() => {
    if (!isMocking || status !== 'running') {
      if (intervalRef.current) clearInterval(intervalRef.current);
      return;
    }

    intervalRef.current = setInterval(() => {
      const s = stateRef.current;
      s.step += 10; // Update every 10 steps
      
      if (s.step % s.stepsPerEpoch === 0) {
        s.epoch += 1;
        // Generate checkpoint
        const cp: Checkpoint = {
          id: `ckpt-${s.epoch}`,
          step: s.step,
          epoch: s.epoch,
          timestamp: Date.now(),
          size: `${(Math.random() * 2 + 1).toFixed(1)} GB`,
          eval_score: Math.max(0.5, s.loss - Math.random() * 0.5)
        };
        addCheckpoint(cp);
        addLog({
          id: Math.random().toString(),
          timestamp: Date.now(),
          level: 'INFO',
          message: `Saved checkpoint at epoch ${s.epoch}, step ${s.step}`
        });
      }

      // Simulate loss curve (exponential decay with noise)
      s.loss = Math.max(0.1, s.loss * 0.999 + (Math.random() - 0.5) * 0.05);
      
      // Simulate learning rate schedule (cosine decay)
      s.lr = 0.0001 * (0.5 * (1 + Math.cos(Math.PI * (s.step / 10000))));

      // Simulate anomalies
      const isAnomaly = Math.random() < 0.01;
      let gradNorm = 1.0 + Math.random() * 0.5;
      
      if (isAnomaly) {
        gradNorm = 10.0 + Math.random() * 5.0;
        addLog({
          id: Math.random().toString(),
          timestamp: Date.now(),
          level: 'WARNING',
          message: `Gradient norm spike detected: ${gradNorm.toFixed(2)}`
        });
        toast.warning(`Gradient spike at step ${s.step}`);
      }

      // Sometimes simulate NaN loss
      if (Math.random() < 0.001) {
        setStatus('failed');
        addLog({
          id: Math.random().toString(),
          timestamp: Date.now(),
          level: 'ERROR',
          message: `Training failed: NaN loss detected at step ${s.step}`
        });
        toast.error('Training failed: NaN loss');
        return;
      }

      const gpuUtil = 95 + Math.random() * 5;
      const gpuTemp = 65 + (gpuUtil / 100) * 20 + Math.random() * 2;

      const update: TrainingUpdate = {
        step: s.step,
        epoch: s.epoch,
        loss: s.loss,
        val_loss: s.step % 100 === 0 ? s.loss + Math.random() * 0.2 : undefined,
        lr: s.lr,
        grad_norm: gradNorm,
        tokens_per_sec: 45000 + Math.random() * 5000,
        gpu_util: gpuUtil,
        gpu_mem: 78 + Math.random() * 2,
        gpu_temp: gpuTemp,
        timestamp: Date.now()
      };

      addUpdate(update);

      // Random logs
      if (Math.random() < 0.1) {
        addLog({
          id: Math.random().toString(),
          timestamp: Date.now(),
          level: 'INFO',
          message: `Processed batch ${s.step}. Throughput: ${update.tokens_per_sec.toFixed(0)} tok/s`
        });
      }

    }, 1000); // 1 update per second

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isMocking, status, addUpdate, addLog, addCheckpoint, setStatus]);
}
