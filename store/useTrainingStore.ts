import { create } from 'zustand'

export type TrainingUpdate = {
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

export type LogEntry = {
  id: string;
  timestamp: number;
  level: 'INFO' | 'WARNING' | 'ERROR';
  message: string;
}

export type Checkpoint = {
  id: string;
  step: number;
  epoch: number;
  timestamp: number;
  size: string;
  eval_score: number;
}

export type RunStatus = 'running' | 'paused' | 'completed' | 'failed';

interface TrainingState {
  status: RunStatus;
  totalSteps: number;
  currentStep: number;
  currentEpoch: number;
  history: TrainingUpdate[];
  logs: LogEntry[];
  checkpoints: Checkpoint[];
  isMocking: boolean;
  activeTab: string;
  isSidebarOpen: boolean;
  
  // Actions
  addUpdate: (update: TrainingUpdate) => void;
  addLog: (log: LogEntry) => void;
  addCheckpoint: (cp: Checkpoint) => void;
  setStatus: (status: RunStatus) => void;
  toggleMocking: () => void;
  clearHistory: () => void;
  setActiveTab: (tab: string) => void;
  toggleSidebar: () => void;
}

export const useTrainingStore = create<TrainingState>((set) => ({
  status: 'running',
  totalSteps: 10000,
  currentStep: 0,
  currentEpoch: 0,
  history: [],
  logs: [],
  checkpoints: [],
  isMocking: true,
  activeTab: 'overview',
  isSidebarOpen: true,

  addUpdate: (update) => set((state) => {
    // Keep last 500 points for performance
    const newHistory = [...state.history, update].slice(-500);
    return {
      history: newHistory,
      currentStep: update.step,
      currentEpoch: update.epoch,
    };
  }),

  addLog: (log) => set((state) => ({
    logs: [...state.logs, log].slice(-1000) // Keep last 1000 logs
  })),

  addCheckpoint: (cp) => set((state) => ({
    checkpoints: [cp, ...state.checkpoints]
  })),

  setStatus: (status) => set({ status }),
  
  toggleMocking: () => set((state) => ({ isMocking: !state.isMocking })),
  
  clearHistory: () => set({ history: [], logs: [], checkpoints: [], currentStep: 0, currentEpoch: 0 }),
  setActiveTab: (activeTab) => set({ activeTab }),
  toggleSidebar: () => set((state) => ({ isSidebarOpen: !state.isSidebarOpen }))
}));
