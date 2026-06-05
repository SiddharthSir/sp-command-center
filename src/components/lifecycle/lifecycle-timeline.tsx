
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

  // Support for "reopened" logic: if reopened, we can jump back to Analysis or Development
  // For the visual timeline, if it's reopened, we highlight the reopened button separately
  
  return (
    <div className="w-full py-8 overflow-x-auto">
      <div className="relative flex justify-between min-w-[900px] px-12">
        {/* Connection Lines */}
        <div className="absolute top-6 left-20 right-20 h-0.5 bg-white/5 -z-10" />
        <div 
          className="absolute top-6 left-20 h-0.5 bg-primary transition-all duration-1000 ease-in-out -z-10" 
          style={{ width: `${currentIndex !== -1 ? (Math.max(0, currentIndex) / (stages.length - 1)) * 92 : 0}%` }}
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
                "flex flex-col items-center gap-4 transition-all duration-300 group relative",
                isCurrent ? "scale-110" : "scale-100 opacity-70 hover:opacity-100"
              )}
            >
              <div className={cn(
                "w-12 h-12 rounded-2xl flex items-center justify-center transition-all duration-500 border-2",
                isCurrent ? "bg-primary border-primary shadow-[0_0_30px_rgba(46,98,255,0.4)] text-white" :
                isPast ? "bg-primary/20 border-primary/40 text-primary" :
                "bg-card border-white/10 text-muted-foreground group-hover:border-primary/40"
              )}>
                <Icon className={cn("w-5 h-5", isCurrent && "animate-pulse")} />
              </div>
              <div className="flex flex-col items-center">
                <span className={cn(
                  "text-[9px] font-headline font-bold uppercase tracking-widest",
                  isCurrent ? "text-white" : "text-muted-foreground"
                )}>
                  {stage.label}
                </span>
              </div>
            </button>
          );
        })}

        {/* Special Reopened Trigger - Floating separately or as a jump back */}
        <button
          onClick={() => onStatusChange?.('Reopened')}
          className={cn(
            "flex flex-col items-center gap-4 transition-all duration-300 group",
            isReopened ? "scale-110" : "scale-100 opacity-40 hover:opacity-100"
          )}
        >
          <div className={cn(
            "w-12 h-12 rounded-2xl flex items-center justify-center transition-all duration-500 border-2",
            isReopened ? "bg-red-500 border-red-500 shadow-[0_0_30px_rgba(239,68,68,0.4)] text-white" :
            "bg-card border-white/10 text-muted-foreground group-hover:border-red-400/40"
          )}>
            <RotateCcw className={cn("w-5 h-5", isReopened && "animate-spin-slow")} />
          </div>
          <div className="flex flex-col items-center">
            <span className={cn(
              "text-[9px] font-headline font-bold uppercase tracking-widest",
              isReopened ? "text-red-400" : "text-muted-foreground"
            )}>
              Reopen
            </span>
          </div>
        </button>
      </div>

      {isReopened && (
        <div className="mt-12 flex flex-col items-center justify-center animate-in-fade gap-3">
          <div className="px-6 py-2 rounded-full bg-red-500/10 border border-red-500/20 text-red-500 text-[10px] font-bold flex items-center gap-2 shadow-inner">
            <RotateCcw className="w-3 h-3 animate-spin-slow" /> REOPENED: SELECT NEXT STAGE TO RESTART (ANALYSIS/DEVELOPMENT)
          </div>
          <p className="text-[10px] text-muted-foreground uppercase tracking-widest font-medium opacity-50 italic">
            Lifecycle rollback triggered by client review feedback.
          </p>
        </div>
      )}
    </div>
  );
}
