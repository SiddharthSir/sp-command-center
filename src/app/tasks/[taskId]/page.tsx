"use client";

import React, { useState } from 'react';
import { AppLayout } from '@/components/layout/app-layout';
import { useStore } from '@/lib/store-context';
import { LifecycleTimeline } from '@/components/lifecycle/lifecycle-timeline';
import { 
  ChevronLeft,
  MoreVertical, 
  ClipboardList,
  Code2,
  Bug,
  TestTube2,
  Users2,
  Calendar,
  Clock,
  ExternalLink,
  FileText,
  AlertCircle,
  RotateCcw,
  Download,
  Trash2
} from 'lucide-react';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from '@/lib/utils';
import { TaskStatus } from '@/lib/types';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { DocumentUploadDialog } from '@/components/documents/document-upload-dialog';

export default function TaskDetailPage() {
  const { taskId } = useParams();
  const { tasks, projects, documents, deleteDocument, updateTask } = useStore();
  
  const task = tasks.find(t => t.id === taskId);
  const project = projects.find(p => p.id === task?.projectId);
  const taskDocs = documents.filter(d => d.taskId === taskId);

  if (!task) return (
    <AppLayout>
      <div className="flex items-center justify-center h-full text-white">Task not found</div>
    </AppLayout>
  );

  const handleStatusChange = (newStatus: TaskStatus) => {
    updateTask({ ...task, status: newStatus });
  };

  const isReopened = task.status === 'Reopened';

  return (
    <AppLayout>
      <div className="space-y-8 animate-in-fade">
        <header className="flex flex-col gap-6">
          <Link href={`/projects/${task.projectId}`} className="flex items-center gap-2 text-xs font-bold text-muted-foreground hover:text-white transition-colors uppercase tracking-widest group">
            <ChevronLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" /> Back to Project Roadmap
          </Link>
          
          <div className="flex items-center justify-between">
            <div className="space-y-2">
              <div className="flex items-center gap-3">
                <div className={cn(
                  "p-3 rounded-xl",
                  task.priority === 'Urgent' ? "bg-red-500/10 text-red-400" :
                  task.priority === 'High' ? "bg-amber-500/10 text-amber-400" :
                  "bg-primary/10 text-primary"
                )}>
                  <AlertCircle className="w-6 h-6" />
                </div>
                <div>
                  <h2 className="text-3xl font-headline font-bold tracking-tight text-white">{task.title}</h2>
                  <p className="text-muted-foreground text-sm uppercase tracking-widest text-[10px] font-bold">
                    Deliverable for {project?.name}
                  </p>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-3">
               <Badge className={cn(
                  "text-[10px] uppercase font-bold tracking-widest px-4 py-1 border-none",
                  isReopened ? "bg-red-500 text-white animate-pulse" : "bg-white/5 text-muted-foreground"
                )}>
                  {task.status}
                </Badge>
                <Button variant="ghost" size="icon" className="text-muted-foreground"><MoreVertical className="w-5 h-5" /></Button>
            </div>
          </div>
        </header>

        {/* Tactical Lifecycle Hub */}
        <Card className="glass-card border-none overflow-hidden relative">
          <div className={cn(
            "h-1.5 w-full transition-all duration-1000",
            isReopened ? "bg-red-500" : "bg-primary"
          )} />
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-headline font-bold uppercase tracking-widest text-muted-foreground flex items-center gap-2">
              <Clock className="w-4 h-4" /> Technical Lifecycle Stream
            </CardTitle>
            <div className="flex items-center gap-4 text-[10px] font-bold text-muted-foreground">
              <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> Created {task.createdAt.split('T')[0]}</span>
              <span className="flex items-center gap-1 text-primary"><Calendar className="w-3 h-3" /> Due {task.dueDate}</span>
            </div>
          </CardHeader>
          <CardContent>
            <LifecycleTimeline 
              currentStatus={task.status} 
              onStatusChange={handleStatusChange} 
            />
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
          <div className="xl:col-span-2 space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Contextual Intelligence Panels */}
              <Card className="glass-card border-none hover:bg-white/5 transition-colors">
                <CardHeader className="pb-2">
                  <CardTitle className="text-[10px] font-bold flex items-center gap-2 uppercase tracking-widest text-primary">
                    <ClipboardList className="w-4 h-4" /> Functional Requirement
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-white/80 leading-relaxed italic">{task.functionalNotes || 'No specific functional notes provided.'}</p>
                </CardContent>
              </Card>

              <Card className="glass-card border-none hover:bg-white/5 transition-colors">
                <CardHeader className="pb-2">
                  <CardTitle className="text-[10px] font-bold flex items-center gap-2 uppercase tracking-widest text-accent">
                    <Code2 className="w-4 h-4" /> Technical Architecture
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-white/80 leading-relaxed font-code">{task.technicalNotes || 'Architecture not yet defined.'}</p>
                </CardContent>
              </Card>

              <Card className="glass-card border-none hover:bg-white/5 transition-colors">
                <CardHeader className="pb-2">
                  <CardTitle className="text-[10px] font-bold flex items-center gap-2 uppercase tracking-widest text-red-400">
                    <Bug className="w-4 h-4" /> Root Cause Analysis
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-white/80 leading-relaxed">{task.rootCause || 'Analysis pending.'}</p>
                </CardContent>
              </Card>

              <Card className="glass-card border-none hover:bg-white/5 transition-colors">
                <CardHeader className="pb-2">
                  <CardTitle className="text-[10px] font-bold flex items-center gap-2 uppercase tracking-widest text-emerald-400">
                    <TestTube2 className="w-4 h-4" /> Solution & Testing
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm text-white/80 leading-relaxed">{task.solution || 'Awaiting implementation.'}</p>
                  {task.testingResults && (
                    <div className="mt-4 pt-4 border-t border-white/5">
                      <p className="text-[9px] font-bold uppercase text-muted-foreground tracking-widest mb-1">QA Evidence</p>
                      <p className="text-xs text-white/70 italic font-medium">{task.testingResults}</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
            
            {/* Task Summary Description */}
            <Card className="glass-card border-none p-6">
              <h3 className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mb-3 flex items-center gap-2">
                <FileText className="w-3 h-3" /> Execution Context
              </h3>
              <p className="text-sm text-white/90 leading-relaxed whitespace-pre-wrap">{task.description}</p>
            </Card>
          </div>

          <div className="space-y-8">
            {/* Team Panel */}
            <Card className="glass-card border-none">
              <CardHeader className="pb-2">
                <CardTitle className="text-[10px] font-bold flex items-center gap-2 uppercase tracking-widest text-white/60">
                  <Users2 className="w-4 h-4 text-primary" /> Tactical Resources
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {task.technicalResources.map(res => (
                  <div key={res} className="p-3 rounded-xl bg-white/5 border border-white/5 flex items-center justify-between group hover:bg-primary/5 hover:border-primary/20 transition-all">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-primary/20 text-primary text-xs flex items-center justify-center font-bold">
                        {res[0]}
                      </div>
                      <span className="text-xs font-bold text-white/90">{res}</span>
                    </div>
                    <Badge variant="outline" className="text-[8px] uppercase font-bold tracking-widest border-none bg-primary/10 text-primary">Lead</Badge>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Document Hub */}
            <Card className="glass-card border-none">
              <CardHeader className="flex items-center justify-between pb-2">
                <CardTitle className="text-[10px] font-bold flex items-center gap-2 uppercase tracking-widest text-white/60">
                  <FileText className="w-4 h-4 text-accent" /> Digital Assets
                </CardTitle>
                <DocumentUploadDialog 
                  clientId={project?.clientId} 
                  projectId={task.projectId} 
                  taskId={task.id} 
                  trigger={<Button variant="link" className="text-[10px] text-accent h-auto p-0 font-bold uppercase tracking-widest">Add</Button>}
                />
              </CardHeader>
              <CardContent className="space-y-3">
                {taskDocs.length === 0 ? (
                   <div className="p-6 flex flex-col items-center justify-center text-center rounded-xl border border-dashed border-white/10 bg-black/20">
                    <FileText className="w-8 h-8 text-white/10 mb-2" />
                    <p className="text-[9px] text-muted-foreground font-bold uppercase tracking-widest">No assets committed</p>
                  </div>
                ) : (
                  <div className="space-y-2">
                    {taskDocs.map(doc => (
                      <div key={doc.id} className="p-3 rounded-xl bg-white/5 border border-white/5 flex items-center justify-between group">
                        <div className="flex items-center gap-3 overflow-hidden">
                          <FileText className="w-3.5 h-3.5 text-accent shrink-0" />
                          <span className="text-xs text-white/80 truncate">{doc.name}</span>
                        </div>
                        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                          <Button variant="ghost" size="icon" className="h-7 w-7 text-muted-foreground hover:text-white" onClick={() => window.open(doc.url)}>
                            <Download className="w-3.5 h-3.5" />
                          </Button>
                          <Button variant="ghost" size="icon" className="h-7 w-7 text-muted-foreground hover:text-red-400" onClick={() => deleteDocument(doc.id)}>
                            <Trash2 className="w-3.5 h-3.5" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
            
            {/* Project Quick Context */}
            <Card className="glass-card border-none p-6 bg-accent/5">
              <div className="flex items-center gap-2 mb-4">
                <RotateCcw className="w-4 h-4 text-accent" />
                <h3 className="text-[10px] font-bold uppercase tracking-widest text-accent">Active Cycle Status</h3>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">
                This deliverable is currently in the <span className="text-white font-bold">{task.status}</span> stage. 
                {isReopened && " Lifecycle has been restarted due to client review feedback."}
              </p>
            </Card>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
