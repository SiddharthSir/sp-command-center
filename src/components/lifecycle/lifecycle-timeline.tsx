"use client";

import React from 'react';
import { TaskStatus } from '@/lib/types';
import { cn } from '@/lib/utils';
import { 
  FileSearch, 
  Code, 
  Send, 
  CheckCircle2, 
  RotateCcw, 
  Clock,
  UserCheck,
  ClipboardCheck
} from 'lucide-react';

const stages: { status: TaskStatus, icon: any, label: string }[] = [
  { status: 'Received', icon: Clock, label: 'Received' },
  { status: 'Analysis', icon: FileSearch, label: 'Analysis' },
  { status: 'Assigned To Technical', icon: UserCheck, label: 'Assigned' },
  { status: 'Development', icon: Code, label: 'Development' },
  { status: 'Delivered', icon: Send, label: 'Delivered' },
  { status: 'Client Review', icon: ClipboardCheck, label: 'Review' },
  { status: 'Completed', icon: CheckCircle2, label: 'Complete' },
];

export function LifecycleTimeline({ currentStatus, onStatusChange }: { currentStatus: TaskStatus, onStatusChange?: (status: TaskStatus) => void }) {
  const currentIndex = stages.findIndex(s => s.status === currentStatus);
  const isReopened = currentStatus === 'Reopened';

  return (
    <div className="w-full py-8 overflow-x-auto">
      <div className="relative flex justify-between min-w-[800px] px-8">
        {/* Connection Lines */}
        <div className="absolute top-1/2 left-16 right-16 h-0.5 bg-white/5 -translate-y-1/2 -z-10" />
        <div 
          className="absolute top-1/2 left-16 h-0.5 bg-primary transition-all duration-1000 ease-in-out -translate-y-1/2 -z-10" 
          style={{ width: `${(Math.max(0, currentIndex) / (stages.length - 1)) * (100 - (32 / 800 * 100))}%` }}
        />

        {stages.map((stage, idx) => {
          const isPast = idx < currentIndex;
          const isCurrent = idx === currentIndex;
          const Icon = stage.icon;

          return (
            <button
              key={stage.status}
              onClick={() => onStatusChange?.(stage.status)}
              className={cn(
                "flex flex-col items-center gap-4 transition-all duration-300 group",
                isCurrent ? "scale-110" : "scale-100 opacity-70 hover:opacity-100"
              )}
            >
              <div className={cn(
                "w-12 h-12 rounded-full flex items-center justify-center transition-all duration-500 border-2",
                isCurrent ? "bg-primary border-primary shadow-[0_0_20px_rgba(46,98,255,0.4)] text-white" :
                isPast ? "bg-primary/20 border-primary/40 text-primary" :
                "bg-card border-white/10 text-muted-foreground"
              )}>
                <Icon className={cn("w-5 h-5", isCurrent && "animate-pulse")} />
              </div>
              <div className="flex flex-col items-center">
                <span className={cn(
                  "text-[10px] font-headline font-bold uppercase tracking-widest",
                  isCurrent ? "text-white" : "text-muted-foreground"
                )}>
                  {stage.label}
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {isReopened && (
        <div className="mt-8 flex justify-center animate-in-fade">
          <div className="px-4 py-2 rounded-full bg-destructive/10 border border-destructive/20 text-destructive text-xs font-bold flex items-center gap-2">
            <RotateCcw className="w-3 h-3" /> TASK REOPENED - CYCLE RESTARTED
          </div>
        </div>
      )}
    </div>
  );
}
