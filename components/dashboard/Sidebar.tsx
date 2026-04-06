"use client";

import { useTrainingStore } from "@/store/useTrainingStore";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Play, Square, RefreshCw, Database, Settings, LayoutDashboard, List } from "lucide-react";
import { cn } from "@/lib/utils";

export function Sidebar() {
  const { status, setStatus, isMocking, toggleMocking, clearHistory, activeTab, setActiveTab, isSidebarOpen, toggleSidebar } = useTrainingStore();

  if (!isSidebarOpen) return null;

  return (
    <div className="w-64 border-r bg-card flex flex-col h-screen sticky top-0">
      <div className="p-6 flex items-center justify-between border-b">
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 bg-primary rounded-md flex items-center justify-center">
            <Database className="h-4 w-4 text-primary-foreground" />
          </div>
          <span className="font-bold text-lg tracking-tight">MLOps Monitor</span>
        </div>
        <Button variant="ghost" size="icon" onClick={toggleSidebar}>
          <LayoutDashboard className="h-4 w-4" />
        </Button>
      </div>

      <ScrollArea className="flex-1 py-4">
        <div className="px-4 space-y-1">
          <Button 
            variant={activeTab === 'overview' ? "secondary" : "ghost"} 
            className="w-full justify-start"
            onClick={() => setActiveTab('overview')}
          >
            <LayoutDashboard className="mr-2 h-4 w-4" />
            Dashboard
          </Button>
          <Button 
            variant={activeTab === 'runs' ? "secondary" : "ghost"} 
            className="w-full justify-start"
            onClick={() => setActiveTab('runs')}
          >
            <List className="mr-2 h-4 w-4" />
            Runs
          </Button>
          <Button 
            variant={activeTab === 'settings' ? "secondary" : "ghost"} 
            className="w-full justify-start"
            onClick={() => setActiveTab('settings')}
          >
            <Settings className="mr-2 h-4 w-4" />
            Settings
          </Button>
        </div>

        <div className="mt-8 px-4">
          <h4 className="mb-2 px-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Current Run Controls
          </h4>
          <div className="space-y-2">
            <div className="flex gap-2">
              <Button 
                variant={status === 'running' ? "default" : "outline"} 
                size="sm" 
                className="flex-1"
                onClick={() => setStatus('running')}
              >
                <Play className="mr-2 h-4 w-4" /> Start
              </Button>
              <Button 
                variant={status === 'paused' ? "secondary" : "outline"} 
                size="sm" 
                className="flex-1"
                onClick={() => setStatus('paused')}
              >
                <Square className="mr-2 h-4 w-4" /> Pause
              </Button>
            </div>
            <Button variant="outline" size="sm" className="w-full" onClick={clearHistory}>
              <RefreshCw className="mr-2 h-4 w-4" /> Reset Run
            </Button>
          </div>
        </div>

        <div className="mt-8 px-4">
          <h4 className="mb-4 px-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Data Source
          </h4>
          <div className="flex items-center justify-between px-2">
            <Label htmlFor="mock-data" className="text-sm">Mock Data Stream</Label>
            <Switch 
              id="mock-data" 
              checked={isMocking} 
              onCheckedChange={toggleMocking} 
            />
          </div>
          <p className="px-2 mt-2 text-xs text-muted-foreground">
            {isMocking ? "Generating synthetic training data locally." : "Listening for WebSocket events on ws://localhost:8080/ws"}
          </p>
        </div>
      </ScrollArea>

      <div className="p-4 border-t">
        <div className={cn(
          "flex items-center gap-2 text-sm px-2 py-1.5 rounded-md",
          status === 'running' ? "text-green-500 bg-green-500/10" :
          status === 'paused' ? "text-yellow-500 bg-yellow-500/10" :
          status === 'failed' ? "text-red-500 bg-red-500/10" :
          "text-muted-foreground bg-muted"
        )}>
          <div className={cn(
            "h-2 w-2 rounded-full",
            status === 'running' ? "bg-green-500 animate-pulse" :
            status === 'paused' ? "bg-yellow-500" :
            status === 'failed' ? "bg-red-500" :
            "bg-muted-foreground"
          )} />
          <span className="capitalize font-medium">Status: {status}</span>
        </div>
      </div>
    </div>
  );
}
