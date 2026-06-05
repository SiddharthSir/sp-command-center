"use client";

import React, { useState } from 'react';
import { AppLayout } from '@/components/layout/app-layout';
import { useStore } from '@/lib/store-context';
import { 
  CheckSquare, 
  Plus, 
  Search, 
  Clock,
  ChevronLeft,
  Calendar,
  AlertCircle,
  Activity,
  ClipboardCheck,
  CheckCircle2,
  ArrowRight,
  TrendingUp,
  RotateCcw,
  FileText
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { DocumentUploadDialog } from '@/components/documents/document-upload-dialog';

export default function ProjectTasksPage() {
  const { projectId } = useParams();
  const { projects, clients, tasks, documents, addTask } = useStore();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const project = projects.find(p => p.id === projectId);
  const client = clients.find(c => c.id === project?.clientId);
  const projectTasks = tasks.filter(t => t.projectId === projectId);
  const projectDocsCount = documents.filter(d => d.projectId === projectId).length;

  const [newTask, setNewTask] = useState({
    title: '',
    description: '',
    priority: 'Medium' as any,
    dueDate: new Date().toISOString().split('T')[0],
    functionalNotes: '',
    technicalNotes: ''
  });

  if (!project) return (
    <AppLayout>
      <div className="flex items-center justify-center h-full text-white">Project not found</div>
    </AppLayout>
  );

  const handleCreateTask = () => {
    if (!newTask.title) return;
    
    addTask({
      id: Math.random().toString(36).substr(2, 9),
      projectId: projectId as string,
      status: 'Received',
      rootCause: '',
      solution: '',
      testingResults: '',
      technicalResources: ['Siddharth Pandey'],
      createdAt: new Date().toISOString(),
      ...newTask
    });
    
    setNewTask({
      title: '',
      description: '',
      priority: 'Medium',
      dueDate: new Date().toISOString().split('T')[0],
      functionalNotes: '',
      technicalNotes: ''
    });
    setIsDialogOpen(false);
  };

  const openTasks = projectTasks.filter(t => !['Completed', 'Delivered'].includes(t.status)).length;
  const completedTasks = projectTasks.filter(t => t.status === 'Completed').length;
  const progressPercent = projectTasks.length > 0 ? Math.round((completedTasks / projectTasks.length) * 100) : 0;

  const filteredTasks = projectTasks.filter(t => 
    t.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <AppLayout>
      <div className="space-y-8 animate-in-fade">
        <header className="flex flex-col gap-6">
          <Link href={`/clients/${project.clientId}`} className="flex items-center gap-2 text-xs font-bold text-muted-foreground hover:text-white transition-colors uppercase tracking-widest group">
            <ChevronLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" /> Back to Client Ecosystem
          </Link>
          
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-accent/10 rounded-xl text-accent">
                  <Activity className="w-6 h-6" />
                </div>
                <div>
                  <h2 className="text-3xl font-headline font-bold tracking-tight text-white">{project.name}</h2>
                  <div className="flex items-center gap-3">
                    <p className="text-muted-foreground text-sm">Strategic Project for {client?.name}</p>
                    <Badge variant="secondary" className="bg-white/5 border-white/5 text-[9px] font-bold uppercase tracking-widest px-2 h-5">
                      <FileText className="w-2.5 h-2.5 mr-1" /> {projectDocsCount} Assets
                    </Badge>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex gap-3">
              <DocumentUploadDialog clientId={project.clientId} projectId={projectId as string} />
              <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                <DialogTrigger asChild>
                  <Button className="bg-primary hover:bg-primary/90 text-white font-bold rounded-xl h-12 px-6 flex items-center gap-2 shadow-lg">
                    <Plus className="w-5 h-5" /> NEW TASK
                  </Button>
                </DialogTrigger>
                <DialogContent className="glass-card border-white/10 text-white max-w-2xl">
                  <DialogHeader>
                    <DialogTitle className="text-2xl font-headline font-bold">New SAP Technical Task</DialogTitle>
                  </DialogHeader>
                  <div className="space-y-4 py-4 grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <Label className="text-xs uppercase tracking-widest text-muted-foreground">Task Title</Label>
                        <Input 
                          value={newTask.title}
                          onChange={e => setNewTask({...newTask, title: e.target.value})}
                          placeholder="e.g. OINV Spacing Fix" 
                          className="bg-white/5 border-white/10 focus-visible:ring-primary" 
                        />
                      </div>
                      <div className="space-y-2">
                        <Label className="text-xs uppercase tracking-widest text-muted-foreground">Priority</Label>
                        <Select 
                          value={newTask.priority} 
                          onValueChange={v => setNewTask({...newTask, priority: v as any})}
                        >
                          <SelectTrigger className="bg-white/5 border-white/10">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent className="bg-card border-white/10 text-white">
                            <SelectItem value="Low">Low</SelectItem>
                            <SelectItem value="Medium">Medium</SelectItem>
                            <SelectItem value="High">High</SelectItem>
                            <SelectItem value="Urgent">Urgent</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label className="text-xs uppercase tracking-widest text-muted-foreground">Due Date</Label>
                        <Input 
                          type="date"
                          value={newTask.dueDate}
                          onChange={e => setNewTask({...newTask, dueDate: e.target.value})}
                          className="bg-white/5 border-white/10 focus-visible:ring-primary" 
                        />
                      </div>
                    </div>
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <Label className="text-xs uppercase tracking-widest text-muted-foreground">Functional Scope</Label>
                        <Textarea 
                          value={newTask.functionalNotes}
                          onChange={e => setNewTask({...newTask, functionalNotes: e.target.value})}
                          className="bg-white/5 border-white/10 min-h-[80px]" 
                          placeholder="Functional requirements..."
                        />
                      </div>
                      <div className="space-y-2">
                        <Label className="text-xs uppercase tracking-widest text-muted-foreground">Technical Scope</Label>
                        <Textarea 
                          value={newTask.technicalNotes}
                          onChange={e => setNewTask({...newTask, technicalNotes: e.target.value})}
                          className="bg-white/5 border-white/10 min-h-[80px]" 
                          placeholder="Technical architecture/HANA specifics..."
                        />
                      </div>
                    </div>
                    <div className="md:col-span-2">
                      <Button 
                        onClick={handleCreateTask}
                        className="w-full bg-primary hover:bg-primary/90 font-bold h-12 rounded-xl"
                      >
                        COMMIT TASK TO LIFECYCLE
                      </Button>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
            </div>
          </div>
        </header>

        {/* Project KPI Dashboard */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          <Card className="glass-card border-none bg-primary/5">
            <CardContent className="p-4 flex flex-col items-center justify-center text-center">
              <span className="text-[10px] uppercase font-bold text-muted-foreground tracking-tighter mb-1">Open</span>
              <span className="text-2xl font-headline font-bold text-primary">{openTasks}</span>
            </CardContent>
          </Card>
          <Card className="glass-card border-none bg-emerald-500/5">
            <CardContent className="p-4 flex flex-col items-center justify-center text-center">
              <span className="text-[10px] uppercase font-bold text-muted-foreground tracking-tighter mb-1">Completed</span>
              <span className="text-2xl font-headline font-bold text-emerald-400">{completedTasks}</span>
            </CardContent>
          </Card>
          <Card className="glass-card border-none bg-red-500/5">
            <CardContent className="p-4 flex flex-col items-center justify-center text-center">
              <span className="text-[10px] uppercase font-bold text-muted-foreground tracking-tighter mb-1">Reopened</span>
              <span className="text-2xl font-headline font-bold text-red-400">{projectTasks.filter(t => t.status === 'Reopened').length}</span>
            </CardContent>
          </Card>
          <Card className="glass-card border-none bg-accent/5 col-span-2">
            <CardContent className="p-4 flex flex-col justify-center h-full">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] uppercase font-bold text-muted-foreground tracking-widest">Progress Velocity</span>
                <span className="text-xs font-bold text-accent">{progressPercent}%</span>
              </div>
              <div className="w-full bg-white/5 h-2 rounded-full overflow-hidden">
                <div className="bg-accent h-full transition-all duration-1000" style={{ width: `${progressPercent}%` }} />
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="relative max-w-md">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="bg-white/5 border-white/10 h-12 pl-12 rounded-xl focus-visible:ring-primary" 
            placeholder="Search tasks by title..." 
          />
        </div>

        {projectTasks.length === 0 ? (
          <div className="flex flex-col items-center justify-center p-20 glass-card rounded-2xl text-center space-y-6 border-dashed border-white/10">
            <div className="w-20 h-20 rounded-full bg-white/5 flex items-center justify-center text-primary/40 border border-white/5">
              <CheckSquare className="w-10 h-10" />
            </div>
            <div className="max-w-xs space-y-2">
              <h3 className="text-xl font-headline font-bold text-white">No tasks defined</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Break down your project into tactical deliverables. Every task follows a complete technical lifecycle.
              </p>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {filteredTasks.map(task => (
              <Link key={task.id} href={`/tasks/${task.id}`}>
                <div className="glass-card p-6 rounded-2xl border-none hover:bg-white/10 transition-all duration-300 group cursor-pointer relative overflow-hidden flex flex-col h-full">
                  <div className="flex items-center justify-between mb-4">
                    <Badge variant="outline" className={cn(
                      "text-[9px] uppercase font-bold tracking-widest px-2 py-0.5 border-none",
                      task.priority === 'Urgent' ? "bg-red-500/10 text-red-400" :
                      task.priority === 'High' ? "bg-amber-500/10 text-amber-400" :
                      "bg-primary/10 text-primary"
                    )}>
                      {task.priority}
                    </Badge>
                    <span className="text-[10px] text-muted-foreground uppercase font-bold tracking-tighter flex items-center gap-1">
                      <Clock className="w-3 h-3" /> {task.dueDate}
                    </span>
                  </div>
                  
                  <h4 className="text-lg font-headline font-bold text-white mb-2 group-hover:text-primary transition-colors line-clamp-1">{task.title}</h4>
                  
                  <div className="flex items-center gap-2 mb-4">
                    <Badge className="bg-white/5 text-muted-foreground text-[8px] uppercase tracking-widest border-none px-2">
                      {task.status}
                    </Badge>
                  </div>
                  
                  <p className="text-xs text-muted-foreground line-clamp-2 mb-6 flex-1 opacity-70 italic leading-relaxed">
                    {task.description || 'No summary description.'}
                  </p>
                  
                  <div className="pt-4 border-t border-white/5 flex items-center justify-between">
                    <div className="flex items-center gap-1 text-[10px] font-bold text-muted-foreground uppercase tracking-tighter">
                      <FileText className="w-3 h-3" /> {documents.filter(d => d.taskId === task.id).length} Assets
                    </div>
                    <ArrowRight className="w-4 h-4 text-primary opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </AppLayout>
  );
}
