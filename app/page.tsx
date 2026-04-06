"use client";

import { Sidebar } from "@/components/dashboard/Sidebar";
import { TopCards } from "@/components/dashboard/TopCards";
import { Charts } from "@/components/dashboard/Charts";
import { LogStream } from "@/components/dashboard/LogStream";
import { SystemMetrics } from "@/components/dashboard/SystemMetrics";
import { Checkpoints } from "@/components/dashboard/Checkpoints";
import { useMockDataGenerator } from "@/hooks/use-mock-data";
import { useRealtimeData } from "@/hooks/use-realtime-data";
import { useTrainingStore } from "@/store/useTrainingStore";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Search, LayoutDashboard } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function DashboardPage() {
  // Initialize mock data generation (runs if isMocking is true)
  useMockDataGenerator();
  
  // Initialize real-time WebSocket data (runs if isMocking is false)
  // You can pass your actual WebSocket URL here, e.g., useRealtimeData('ws://your-backend:8000/ws')
  const { isConnected } = useRealtimeData('ws://localhost:8080/ws');
  
  const { activeTab, setActiveTab, isSidebarOpen, toggleSidebar, isMocking } = useTrainingStore();

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar />
      <main className="flex-1 p-8 overflow-auto">
        {!isSidebarOpen && (
          <Button variant="ghost" size="icon" onClick={toggleSidebar} className="mb-4">
            <LayoutDashboard className="h-6 w-6" />
          </Button>
        )}
        <div className="max-w-7xl mx-auto space-y-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold tracking-tight">Run: llama-3-8b-finetune-v2</h1>
              <p className="text-muted-foreground mt-1">Started 2 hours ago • Project: core-models</p>
            </div>
          </div>

          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
            <TabsList>
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="system">System</TabsTrigger>
              <TabsTrigger value="runs">All Runs</TabsTrigger>
              <TabsTrigger value="settings">Settings</TabsTrigger>
            </TabsList>
            
            <TabsContent value="overview" className="space-y-6">
              <TopCards />
              <Charts />
              <div className="grid gap-4 md:grid-cols-3">
                <div className="md:col-span-2">
                  <LogStream />
                </div>
                <div className="space-y-4">
                  <Checkpoints />
                </div>
              </div>
            </TabsContent>

            <TabsContent value="system" className="space-y-6">
              <div className="grid gap-4 md:grid-cols-2">
                <SystemMetrics />
                <Card>
                  <CardHeader>
                    <CardTitle>Hardware Info</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4 text-sm">
                    <div className="flex justify-between border-b pb-2">
                      <span className="text-muted-foreground">GPU</span>
                      <span className="font-medium">8x NVIDIA H100 80GB</span>
                    </div>
                    <div className="flex justify-between border-b pb-2">
                      <span className="text-muted-foreground">CPU</span>
                      <span className="font-medium">AMD EPYC 9334 32-Core</span>
                    </div>
                    <div className="flex justify-between border-b pb-2">
                      <span className="text-muted-foreground">RAM</span>
                      <span className="font-medium">1.5 TB DDR5</span>
                    </div>
                    <div className="flex justify-between border-b pb-2">
                      <span className="text-muted-foreground">Driver</span>
                      <span className="font-medium">535.104.05</span>
                    </div>
                    <div className="flex justify-between pb-2">
                      <span className="text-muted-foreground">CUDA</span>
                      <span className="font-medium">12.2</span>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="runs" className="space-y-6">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                  <CardTitle>Recent Runs</CardTitle>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground bg-muted px-3 py-1.5 rounded-md">
                    <Search className="h-4 w-4" />
                    <span>Filter runs...</span>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {[
                      { name: 'llama-3-8b-finetune-v2', status: 'running', loss: '1.245', step: '45k', time: '2h ago' },
                      { name: 'mistral-7b-instruct-v1', status: 'completed', loss: '0.892', step: '100k', time: '1d ago' },
                      { name: 'gpt2-small-test', status: 'failed', loss: 'NaN', step: '1.2k', time: '3d ago' },
                      { name: 'llama-3-8b-base', status: 'completed', loss: '1.402', step: '200k', time: '1w ago' },
                    ].map((run, i) => (
                      <div key={i} className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors cursor-pointer">
                        <div className="flex items-center gap-4">
                          <div className={`h-3 w-3 rounded-full ${
                            run.status === 'running' ? 'bg-green-500 animate-pulse' :
                            run.status === 'completed' ? 'bg-blue-500' : 'bg-red-500'
                          }`} />
                          <div>
                            <p className="font-medium">{run.name}</p>
                            <p className="text-xs text-muted-foreground">Started {run.time}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-8 text-sm">
                          <div className="text-right">
                            <p className="text-muted-foreground text-xs">Final Loss</p>
                            <p className="font-medium">{run.loss}</p>
                          </div>
                          <div className="text-right">
                            <p className="text-muted-foreground text-xs">Steps</p>
                            <p className="font-medium">{run.step}</p>
                          </div>
                          <Badge variant={
                            run.status === 'running' ? 'default' :
                            run.status === 'completed' ? 'secondary' : 'destructive'
                          } className="w-20 justify-center capitalize">
                            {run.status}
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="settings" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Settings</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">Settings configuration will go here.</p>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </main>
    </div>
  );
}
