"use client";

import { useTrainingStore } from "@/store/useTrainingStore";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useEffect, useRef, useState } from "react";
import { format } from "date-fns";
import { Badge } from "@/components/ui/badge";
import { Filter } from "lucide-react";
import { Button } from "@/components/ui/button";

export function LogStream() {
  const { logs } = useTrainingStore();
  const scrollRef = useRef<HTMLDivElement>(null);
  const [filter, setFilter] = useState<'ALL' | 'INFO' | 'WARNING' | 'ERROR'>('ALL');
  const [autoScroll, setAutoScroll] = useState(true);

  const filteredLogs = logs.filter(log => filter === 'ALL' || log.level === filter);

  useEffect(() => {
    if (autoScroll && scrollRef.current) {
      const scrollContainer = scrollRef.current.querySelector('[data-radix-scroll-area-viewport]');
      if (scrollContainer) {
        scrollContainer.scrollTop = scrollContainer.scrollHeight;
      }
    }
  }, [filteredLogs, autoScroll]);

  return (
    <Card className="flex flex-col h-[400px]">
      <CardHeader className="flex flex-row items-center justify-between py-3">
        <CardTitle className="text-sm font-medium flex items-center gap-2">
          Live Logs
          <Badge variant={autoScroll ? "default" : "secondary"} className="text-[10px] cursor-pointer" onClick={() => setAutoScroll(!autoScroll)}>
            {autoScroll ? 'Auto-scroll ON' : 'Auto-scroll OFF'}
          </Badge>
        </CardTitle>
        <div className="flex items-center gap-2">
          <Filter className="h-4 w-4 text-muted-foreground" />
          <div className="flex gap-1">
            {(['ALL', 'INFO', 'WARNING', 'ERROR'] as const).map(f => (
              <Button 
                key={f} 
                variant={filter === f ? "secondary" : "ghost"} 
                size="sm" 
                className="h-6 text-xs px-2"
                onClick={() => setFilter(f)}
              >
                {f}
              </Button>
            ))}
          </div>
        </div>
      </CardHeader>
      <CardContent className="flex-1 p-0 overflow-hidden">
        <ScrollArea className="h-full w-full bg-black text-gray-300 font-mono text-xs p-4" ref={scrollRef}>
          {filteredLogs.map((log) => (
            <div key={log.id} className="mb-1 flex gap-3 hover:bg-white/5 px-1 rounded">
              <span className="text-gray-500 shrink-0">
                [{format(log.timestamp, 'HH:mm:ss.SSS')}]
              </span>
              <span className={`shrink-0 font-bold ${
                log.level === 'INFO' ? 'text-blue-400' : 
                log.level === 'WARNING' ? 'text-yellow-400' : 'text-red-400'
              }`}>
                {log.level.padEnd(7)}
              </span>
              <span className={log.level === 'ERROR' ? 'text-red-300' : ''}>
                {log.message}
              </span>
            </div>
          ))}
          {filteredLogs.length === 0 && (
            <div className="text-gray-500 italic">No logs to display...</div>
          )}
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
