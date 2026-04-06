"use client";

import { useEffect, useRef, useState } from 'react';
import { useTrainingStore, TrainingUpdate, LogEntry, Checkpoint } from '@/store/useTrainingStore';
import { toast } from 'sonner';

export function useRealtimeData(url: string = 'ws://localhost:8080/ws') {
  const { isMocking, status, addUpdate, addLog, addCheckpoint, setStatus } = useTrainingStore();
  const wsRef = useRef<WebSocket | null>(null);
  const [isConnected, setIsConnected] = useState(false);

  useEffect(() => {
    // Only connect if we are NOT mocking and the status is running
    if (isMocking || status !== 'running') {
      if (wsRef.current) {
        wsRef.current.close();
        wsRef.current = null;
      }
      return;
    }

    let reconnectTimeout: NodeJS.Timeout;

    const connect = () => {
      try {
        const ws = new WebSocket(url);
        wsRef.current = ws;

        ws.onopen = () => {
          setIsConnected(true);
          toast.success('Connected to training backend');
          addLog({
            id: Date.now().toString(),
            timestamp: Date.now(),
            level: 'INFO',
            message: 'WebSocket connected to training backend.'
          });
        };

        ws.onmessage = (event) => {
          try {
            const data = JSON.parse(event.data);
            
            // Route the incoming data based on its type
            switch (data.type) {
              case 'update':
                addUpdate(data.payload as TrainingUpdate);
                break;
              case 'log':
                addLog(data.payload as LogEntry);
                break;
              case 'checkpoint':
                addCheckpoint(data.payload as Checkpoint);
                break;
              case 'status':
                setStatus(data.payload.status);
                if (data.payload.status === 'failed') {
                  toast.error('Training failed reported by backend');
                }
                break;
              default:
                console.warn('Unknown message type received:', data.type);
            }
          } catch (err) {
            console.error('Failed to parse WebSocket message:', err);
          }
        };

        ws.onclose = () => {
          setIsConnected(false);
          // Attempt to reconnect after 3 seconds if we are still supposed to be running
          reconnectTimeout = setTimeout(() => {
            if (!isMocking && useTrainingStore.getState().status === 'running') {
              connect();
            }
          }, 3000);
        };

        ws.onerror = (error) => {
          console.error('WebSocket error:', error);
          ws.close(); // Trigger onclose to attempt reconnect
        };
      } catch (err) {
        console.error('Failed to establish WebSocket connection:', err);
      }
    };

    connect();

    return () => {
      clearTimeout(reconnectTimeout);
      if (wsRef.current) {
        wsRef.current.close();
        wsRef.current = null;
      }
    };
  }, [isMocking, status, url, addUpdate, addLog, addCheckpoint, setStatus]);

  return { isConnected };
}
