"use client";

import { useTrainingStore } from "@/store/useTrainingStore";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, Brush } from 'recharts';
import { useTheme } from "next-themes";
import React from 'react';
import { useShallow } from 'zustand/react/shallow';

const TrainLossChart = React.memo(({ history, isDark, textColor, gridColor }: any) => (
  <Card className="bg-black border-gray-800 text-white">
    <CardHeader>
      <CardTitle>Training Loss</CardTitle>
    </CardHeader>
    <CardContent>
      <div className="h-[300px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={history} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
            <XAxis 
              dataKey="step" 
              stroke={textColor} 
              fontSize={12} 
              tickFormatter={(val) => `${(val/1000).toFixed(1)}k`} 
            />
            <YAxis 
              stroke={textColor} 
              fontSize={12} 
              domain={['auto', 'auto']}
            />
            <Tooltip 
              contentStyle={{ backgroundColor: '#000', borderColor: gridColor, color: '#fff' }}
              labelFormatter={(label) => `Step: ${label}`}
            />
            <Legend />
            <Brush dataKey="step" height={30} stroke={gridColor} fill="#000" tickFormatter={(val) => `${(val/1000).toFixed(1)}k`} />
            <Line 
              type="monotone" 
              dataKey="loss" 
              stroke="#3b82f6" 
              strokeWidth={2} 
              dot={false} 
              isAnimationActive={false}
              name="Train Loss"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </CardContent>
  </Card>
));
TrainLossChart.displayName = 'TrainLossChart';

const ValLossChart = React.memo(({ history, isDark, textColor, gridColor }: any) => (
  <Card className="bg-black border-gray-800 text-white">
    <CardHeader>
      <CardTitle>Validation Loss</CardTitle>
    </CardHeader>
    <CardContent>
      <div className="h-[300px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={history} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
            <XAxis 
              dataKey="step" 
              stroke={textColor} 
              fontSize={12} 
              tickFormatter={(val) => `${(val/1000).toFixed(1)}k`} 
            />
            <YAxis 
              stroke={textColor} 
              fontSize={12} 
              domain={['auto', 'auto']}
            />
            <Tooltip 
              contentStyle={{ backgroundColor: '#000', borderColor: gridColor, color: '#fff' }}
              labelFormatter={(label) => `Step: ${label}`}
            />
            <Legend />
            <Brush dataKey="step" height={30} stroke={gridColor} fill="#000" tickFormatter={(val) => `${(val/1000).toFixed(1)}k`} />
            <Line 
              type="monotone" 
              dataKey="val_loss" 
              stroke="#f59e0b" 
              strokeWidth={2} 
              dot={{ r: 3 }} 
              connectNulls={true}
              isAnimationActive={false}
              name="Val Loss"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </CardContent>
  </Card>
));
ValLossChart.displayName = 'ValLossChart';

const LrGradChart = React.memo(({ history, isDark, textColor, gridColor }: any) => (
  <Card className="bg-black border-gray-800 text-white">
    <CardHeader>
      <CardTitle>Learning Rate & Gradient Norm</CardTitle>
    </CardHeader>
    <CardContent>
      <div className="h-[300px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={history} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
            <XAxis 
              dataKey="step" 
              stroke={textColor} 
              fontSize={12} 
              tickFormatter={(val) => `${(val/1000).toFixed(1)}k`} 
            />
            <YAxis 
              yAxisId="left"
              stroke={textColor} 
              fontSize={12} 
              tickFormatter={(val) => val.toExponential(1)}
            />
            <YAxis 
              yAxisId="right"
              orientation="right"
              stroke={textColor} 
              fontSize={12} 
            />
            <Tooltip 
              contentStyle={{ backgroundColor: '#000', borderColor: gridColor, color: '#fff' }}
              labelFormatter={(label) => `Step: ${label}`}
            />
            <Legend />
            <Brush dataKey="step" height={30} stroke={gridColor} fill="#000" tickFormatter={(val) => `${(val/1000).toFixed(1)}k`} />
            <Line 
              yAxisId="left"
              type="monotone" 
              dataKey="lr" 
              stroke="#10b981" 
              strokeWidth={2} 
              dot={false} 
              isAnimationActive={false}
              name="Learning Rate"
            />
            <Line 
              yAxisId="right"
              type="monotone" 
              dataKey="grad_norm" 
              stroke="#ef4444" 
              strokeWidth={1} 
              dot={false} 
              isAnimationActive={false}
              name="Grad Norm"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </CardContent>
  </Card>
));
LrGradChart.displayName = 'LrGradChart';

const GpuTempChart = React.memo(({ history, isDark, textColor, gridColor }: any) => (
  <Card className="bg-black border-gray-800 text-white">
    <CardHeader>
      <CardTitle>GPU Temperature</CardTitle>
    </CardHeader>
    <CardContent>
      <div className="h-[300px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={history} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
            <XAxis 
              dataKey="step" 
              stroke={textColor} 
              fontSize={12} 
              tickFormatter={(val) => `${(val/1000).toFixed(1)}k`} 
            />
            <YAxis 
              stroke={textColor} 
              fontSize={12} 
              domain={[40, 100]}
            />
            <Tooltip 
              contentStyle={{ backgroundColor: '#000', borderColor: gridColor, color: '#fff' }}
              labelFormatter={(label) => `Step: ${label}`}
            />
            <Legend />
            <Brush dataKey="step" height={30} stroke={gridColor} fill="#000" tickFormatter={(val) => `${(val/1000).toFixed(1)}k`} />
            <Line 
              type="monotone" 
              dataKey="gpu_temp" 
              stroke="#f97316" 
              strokeWidth={2} 
              dot={false} 
              isAnimationActive={false}
              name="GPU Temp (°C)"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </CardContent>
  </Card>
));
GpuTempChart.displayName = 'GpuTempChart';

export function Charts() {
  const history = useTrainingStore(useShallow((state) => state.history));
  const { theme } = useTheme();
  
  const isDark = theme === 'dark' || true; // Default to dark for this dashboard
  const textColor = isDark ? '#9ca3af' : '#4b5563';
  const gridColor = isDark ? '#374151' : '#e5e7eb';
  
  return (
    <div className="grid gap-4 grid-cols-1">
      <TrainLossChart history={history} isDark={isDark} textColor={textColor} gridColor={gridColor} />
      <ValLossChart history={history} isDark={isDark} textColor={textColor} gridColor={gridColor} />
      <LrGradChart history={history} isDark={isDark} textColor={textColor} gridColor={gridColor} />
      <GpuTempChart history={history} isDark={isDark} textColor={textColor} gridColor={gridColor} />
    </div>
  );
}
