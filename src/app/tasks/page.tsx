
"use client";

import React, { useState } from 'react';
import { AppLayout } from '@/components/layout/app-layout';
import { useStore } from '@/lib/store-context';
import { 
  CheckSquare, 
  Search, 
  Clock,
  Filter,
  ArrowRight,
  AlertCircle
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import Link from 'next/link';

export default function TasksPage() {
  const { tasks, projects } = useStore();
  const [searchTerm, setSearchTerm] = useState('');

  const filteredTasks = tasks.filter(t => 
    t.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <AppLayout>
      <div className="space-y-8 animate-in-fade">
        <header className="flex items-center justify-between">
          <div className="space-y-1">
            <h2 className="text-3xl font-headline font-bold tracking-tight text-white flex items-center gap-3">
              <CheckSquare className="w-8 h-8 text-primary" />
              Technical Backlog
            </h2>
            <p className="text-muted-foreground">Centralized view of all tactical deliverables in progress.</p>
          </div>
        </header>

        <div className="flex gap-4 items-center">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="bg-white/5 border-white/10 h-12 pl-12 rounded-xl focus-visible:ring-primary" 
              placeholder="Search global backlog..." 
            />
          </div>
          <Button variant="outline" className="h-12 border-white/10 bg-white/5 rounded-xl font-bold uppercase tracking-widest text-xs px-6">
            <Filter className="w-4 h-4 mr-2" /> Sort
          </Button>
        </div>

        {tasks.length === 0 ? (
          <div className="flex flex-col items-center justify-center p-20 glass-card rounded-2xl text-center space-y-6 border-dashed border-white/10">
            <div className="w-20 h-20 rounded-full bg-white/5 flex items-center justify-center text-primary/40 border border-white/5">
              <CheckSquare className="w-10 h-10" />
            </div>
            <div className="max-w-xs space-y-2">
              <h3 className="text-xl font-headline font-bold text-white">No tasks available</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Your backlog is clean. New tasks can be added within individual project scopes.
              </p>
            </div>
            <Link href="/projects">
              <Button className="bg-accent hover:bg-accent/90 text-white font-bold h-12 px-6 rounded-xl">EXPLORE PROJECTS</Button>
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {filteredTasks.map(task => {
              const project = projects.find(p => p.id === task.projectId);
              return (
                <Link key={task.id} href={`/tasks/${task.id}`}>
                  <div className="glass-card p-6 rounded-2xl border-none hover:bg-white/10 transition-all duration-300 group cursor-pointer relative overflow-hidden flex flex-col h-full">
                    <div className="flex items-center justify-between mb-4">
                      <Badge className={cn(
                        "text-[8px] uppercase font-bold tracking-widest px-2 py-0.5 border-none",
                        task.priority === 'Urgent' ? "bg-red-500/10 text-red-400" :
                        task.priority === 'High' ? "bg-amber-500/10 text-amber-400" :
                        "bg-primary/10 text-primary"
                      )}>
                        {task.priority}
                      </Badge>
                      <span className="text-[10px] text-muted-foreground uppercase font-bold tracking-tighter">
                        {task.dueDate}
                      </span>
                    </div>
                    
                    <h4 className="text-lg font-headline font-bold text-white mb-1 group-hover:text-primary transition-colors line-clamp-1">{task.title}</h4>
                    <p className="text-[9px] uppercase font-bold text-muted-foreground tracking-widest mb-4">{project?.name || 'Unknown Project'}</p>
                    
                    <div className="flex items-center gap-2 mb-4">
                      <Badge className="bg-white/5 text-muted-foreground text-[8px] uppercase tracking-widest border-none px-2">
                        {task.status}
                      </Badge>
                    </div>
                    
                    <p className="text-xs text-muted-foreground line-clamp-2 mb-6 flex-1 italic">
                      {task.description}
                    </p>
                    
                    <div className="pt-4 border-t border-white/5 flex items-center justify-between">
                      <div className="flex items-center gap-1 text-[10px] font-bold text-muted-foreground uppercase tracking-tighter">
                        <AlertCircle className="w-3 h-3 text-primary" /> Lifecycle Tracked
                      </div>
                      <ArrowRight className="w-4 h-4 text-primary opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all" />
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </AppLayout>
  );
}
