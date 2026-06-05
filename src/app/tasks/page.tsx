"use client";

import React, { useState } from 'react';
import { AppLayout } from '@/components/layout/app-layout';
import { useStore } from '@/lib/store-context';
import { LifecycleTimeline } from '@/components/lifecycle/lifecycle-timeline';
import { 
  Plus, 
  Search, 
  MoreVertical, 
  ExternalLink,
  ClipboardList,
  Code2,
  Bug,
  TestTube2,
  Users2
} from 'lucide-react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from '@/lib/utils';
import { Task, TaskStatus } from '@/lib/types';

export default function TasksPage() {
  const { tasks, updateTask } = useStore();
  const [selectedTaskId, setSelectedTaskId] = useState<string | null>(tasks[0]?.id || null);
  const selectedTask = tasks.find(t => t.id === selectedTaskId);

  const handleStatusChange = (newStatus: TaskStatus) => {
    if (selectedTask) {
      updateTask({ ...selectedTask, status: newStatus });
    }
  };

  return (
    <AppLayout>
      <div className="space-y-8 animate-in-fade">
        <header className="flex items-center justify-between">
          <div className="space-y-1">
            <h2 className="text-3xl font-headline font-bold tracking-tight text-white">Task Management</h2>
            <p className="text-muted-foreground">End-to-end lifecycle tracking for SAP deliverables.</p>
          </div>
          <Button className="bg-primary hover:bg-primary/90 text-white font-medium flex items-center gap-2">
            <Plus className="w-4 h-4" /> New Task
          </Button>
        </header>

        <div className="grid grid-cols-1 xl:grid-cols-4 gap-6 items-start">
          {/* Task List Sidebar */}
          <div className="xl:col-span-1 space-y-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input className="bg-white/5 border-white/10 pl-10 h-10 text-sm" placeholder="Search tasks..." />
            </div>
            
            <div className="space-y-2 max-h-[calc(100vh-250px)] overflow-y-auto pr-2">
              {tasks.map(task => (
                <button
                  key={task.id}
                  onClick={() => setSelectedTaskId(task.id)}
                  className={cn(
                    "w-full text-left p-4 rounded-lg border transition-all duration-200 group",
                    selectedTaskId === task.id 
                      ? "bg-primary/10 border-primary/40 shadow-[0_0_15px_rgba(46,98,255,0.1)]" 
                      : "bg-card/40 border-white/5 hover:border-white/10"
                  )}
                >
                  <div className="flex items-center justify-between mb-2">
                    <Badge variant="outline" className={cn(
                      "text-[10px] uppercase font-bold tracking-tighter",
                      task.priority === 'Urgent' ? "text-red-400 border-red-400/20" :
                      task.priority === 'High' ? "text-amber-400 border-amber-400/20" :
                      "text-primary border-primary/20"
                    )}>
                      {task.priority}
                    </Badge>
                    <span className="text-[10px] text-muted-foreground uppercase font-medium">{task.dueDate}</span>
                  </div>
                  <h4 className={cn(
                    "text-sm font-semibold truncate",
                    selectedTaskId === task.id ? "text-primary" : "text-white"
                  )}>
                    {task.title}
                  </h4>
                  <p className="text-xs text-muted-foreground mt-1 line-clamp-1">{task.description}</p>
                </button>
              ))}
            </div>
          </div>

          {/* Task Detail View */}
          <div className="xl:col-span-3 space-y-6">
            {selectedTask ? (
              <>
                <Card className="glass-card border-none overflow-hidden">
                  <div className="h-1 bg-primary w-full" />
                  <CardHeader className="flex flex-row items-center justify-between">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <Badge className="bg-accent/20 text-accent border-accent/30 text-[10px] uppercase tracking-widest">{selectedTask.status}</Badge>
                        <span className="text-xs text-muted-foreground">Created {selectedTask.createdAt}</span>
                      </div>
                      <CardTitle className="text-2xl font-headline font-bold text-white mt-2">{selectedTask.title}</CardTitle>
                    </div>
                    <Button variant="ghost" size="icon" className="text-muted-foreground"><MoreVertical className="w-5 h-5" /></Button>
                  </CardHeader>
                  <CardContent>
                    <LifecycleTimeline 
                      currentStatus={selectedTask.status} 
                      onStatusChange={handleStatusChange} 
                    />
                  </CardContent>
                </Card>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Notes Sections */}
                  <Card className="glass-card border-none">
                    <CardHeader className="pb-2">
                      <CardTitle className="text-sm font-headline font-bold flex items-center gap-2 uppercase tracking-widest">
                        <ClipboardList className="w-4 h-4 text-primary" /> Functional Requirements
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground leading-relaxed">{selectedTask.functionalNotes}</p>
                    </CardContent>
                  </Card>

                  <Card className="glass-card border-none">
                    <CardHeader className="pb-2">
                      <CardTitle className="text-sm font-headline font-bold flex items-center gap-2 uppercase tracking-widest">
                        <Code2 className="w-4 h-4 text-accent" /> Technical Architecture
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground leading-relaxed">{selectedTask.technicalNotes}</p>
                    </CardContent>
                  </Card>

                  <Card className="glass-card border-none">
                    <CardHeader className="pb-2">
                      <CardTitle className="text-sm font-headline font-bold flex items-center gap-2 uppercase tracking-widest">
                        <Bug className="w-4 h-4 text-red-400" /> Root Cause Analysis
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground leading-relaxed">{selectedTask.rootCause}</p>
                    </CardContent>
                  </Card>

                  <Card className="glass-card border-none">
                    <CardHeader className="pb-2">
                      <CardTitle className="text-sm font-headline font-bold flex items-center gap-2 uppercase tracking-widest">
                        <TestTube2 className="w-4 h-4 text-emerald-400" /> Solution & Testing
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground leading-relaxed">{selectedTask.solution}</p>
                      <div className="mt-4 pt-4 border-t border-white/5">
                        <p className="text-[10px] font-bold uppercase text-muted-foreground tracking-widest mb-2">Testing Results</p>
                        <p className="text-xs text-white font-medium">{selectedTask.testingResults}</p>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Team Panel */}
                <Card className="glass-card border-none">
                  <CardHeader>
                    <CardTitle className="text-sm font-headline font-bold flex items-center gap-2 uppercase tracking-widest">
                      <Users2 className="w-4 h-4 text-primary" /> Technical Resources
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="flex flex-wrap gap-2">
                    {selectedTask.technicalResources.map(res => (
                      <div key={res} className="px-3 py-1.5 rounded-full bg-white/5 border border-white/5 flex items-center gap-2">
                        <div className="w-5 h-5 rounded-full bg-primary/20 text-primary text-[10px] flex items-center justify-center font-bold">
                          {res[0]}
                        </div>
                        <span className="text-xs font-medium text-white">{res}</span>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-center p-12 glass-card rounded-xl">
                <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mb-4">
                  <ClipboardList className="w-8 h-8 text-muted-foreground" />
                </div>
                <h3 className="text-xl font-headline font-bold text-white">Select a task</h3>
                <p className="text-muted-foreground max-w-xs mt-2">Pick a task from the list on the left to view detailed lifecycle and SAP technical notes.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
