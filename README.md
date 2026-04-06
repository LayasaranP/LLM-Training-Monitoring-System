# LLM Training Monitor Dashboard

This is a real-time monitoring dashboard for LLM training runs, built with Next.js, Tailwind CSS, and Zustand.

## Overview

The dashboard provides live insights into your training process, including:
- **Training Metrics**: Loss, learning rate, gradient norm, and throughput.
- **System Metrics**: GPU utilization, memory, and temperature.
- **Logs**: Real-time terminal-style log streaming.
- **Checkpoints**: Management and history of saved checkpoints.

## Data Schema

To send data to the dashboard, your backend or data stream must conform to the following TypeScript interfaces (defined in `store/useTrainingStore.ts`):

### Training Update
```typescript
type TrainingUpdate = {
  step: number;
  epoch: number;
  loss: number;
  val_loss?: number;
  lr: number;
  grad_norm: number;
  tokens_per_sec: number;
  gpu_util: number;
  gpu_mem: number;
  gpu_temp: number;
  timestamp: number;
};
```

### Log Entry
```typescript
type LogEntry = {
  id: string;
  timestamp: number;
  level: 'INFO' | 'WARNING' | 'ERROR';
  message: string;
}
```

### Checkpoint
```typescript
type Checkpoint = {
  id: string;
  step: number;
  epoch: number;
  timestamp: number;
  size: string;
  eval_score: number;
}
```

## Integration Guide: Sending Data to the Dashboard

The dashboard uses [Zustand](https://zustand-demo.pmnd.rs/) for state management. To send real-time data, you must call the actions provided by the `useTrainingStore`.

### 1. Disable Mock Data
Before integrating your real data, disable the mock data generator in the dashboard sidebar by toggling the "Mock Data Stream" switch.

### 2. Implement Data Listener
Create a new hook or component to listen to your data source (e.g., WebSocket, SSE, or API polling) and update the store.

Example using a WebSocket listener:

```typescript
// hooks/use-realtime-data.ts
"use client";

import { useEffect } from 'react';
import { useTrainingStore } from '@/store/useTrainingStore';

export function useRealtimeData() {
  const { addUpdate, addLog, addCheckpoint } = useTrainingStore();

  useEffect(() => {
    const socket = new WebSocket('ws://your-training-backend-url');

    socket.onmessage = (event) => {
      const data = JSON.parse(event.data);
      
      // Route data to the appropriate store action
      if (data.type === 'update') {
        addUpdate(data.payload);
      } else if (data.type === 'log') {
        addLog(data.payload);
      } else if (data.type === 'checkpoint') {
        addCheckpoint(data.payload);
      }
    };

    return () => socket.close();
  }, [addUpdate, addLog, addCheckpoint]);
}
```

### 3. Use the Hook
Import and use this hook in your main dashboard page (`app/page.tsx`):

```typescript
// app/page.tsx
"use client";

import { useRealtimeData } from '@/hooks/use-realtime-data';
// ... other imports

export default function DashboardPage() {
  // Replace useMockDataGenerator() with your new hook
  useRealtimeData(); 
  
  // ... rest of the component
}
```

## Backend Requirements

To feed this dashboard, your training script or a bridge server must:
1.  **Expose a stream**: Provide a WebSocket server or an SSE endpoint that broadcasts the training metrics in real-time.
2.  **Format Data**: Ensure the JSON payload matches the schemas defined above.
3.  **Frequency**: Send updates at a reasonable frequency (e.g., every 1-5 seconds) to keep the dashboard responsive without overwhelming the browser.
