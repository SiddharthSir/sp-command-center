
"use client";

import React, { useState } from 'react';
import { AppLayout } from '@/components/layout/app-layout';
import { useStore } from '@/lib/store-context';
import { 
  Briefcase, 
  Plus, 
  Search, 
  AlertCircle,
  Clock,
  CheckCircle2,
  TrendingUp,
  LayoutGrid
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import Link from 'next/link';

export default function ProjectsPage() {
  const { projects, clients } = useStore();
  const [searchTerm, setSearchTerm] = useState('');

  const filteredProjects = projects.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <AppLayout>
      <div className="space-y-8 animate-in-fade">
        <header className="flex items-center justify-between">
          <div className="space-y-1">
            <h2 className="text-3xl font-headline font-bold tracking-tight text-white flex items-center gap-3">
              <Briefcase className="w-8 h-8 text-accent" />
              Project Portfolio
            </h2>
            <p className="text-muted-foreground">High-level management of SAP implementation lifecycles.</p>
          </div>
          <Button className="bg-accent hover:bg-accent/90 text-white font-bold rounded-xl h-12 px-6 flex items-center gap-2">
            <Plus className="w-5 h-5" /> New Project
          </Button>
        </header>

        <div className="flex gap-4 items-center">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="bg-white/5 border-white/10 h-12 pl-12 rounded-xl focus-visible:ring-accent" 
              placeholder="Search projects by name..." 
            />
          </div>
        </div>

        {projects.length === 0 ? (
          <div className="flex flex-col items-center justify-center p-20 glass-card rounded-2xl text-center space-y-6">
            <div className="w-20 h-20 rounded-full bg-white/5 flex items-center justify-center text-accent/40 border border-white/5">
              <Briefcase className="w-10 h-10" />
            </div>
            <div className="max-w-xs space-y-2">
              <h3 className="text-xl font-headline font-bold text-white">No projects created yet</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Projects are linked to your clients. Once you have a client, you can create implementation or migration projects.
              </p>
            </div>
            <Button variant="outline" className="border-accent/20 bg-accent/5 text-accent hover:bg-accent/10 font-bold px-8 h-12 rounded-xl">
              INITIALIZE PROJECT
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map(project => {
              const client = clients.find(c => c.id === project.clientId);
              return (
                <Link key={project.id} href={`/projects/${project.id}`}>
                  <div className="glass-card p-6 rounded-2xl border-none hover:bg-white/10 transition-all duration-300 group flex flex-col h-full">
                    <div className="flex items-start justify-between mb-4">
                      <div className="space-y-1">
                        <span className="text-[10px] font-bold text-accent uppercase tracking-widest">{client?.name || 'Unknown Client'}</span>
                        <h3 className="text-xl font-headline font-bold text-white group-hover:text-accent transition-colors">{project.name}</h3>
                      </div>
                      <Badge className={cn(
                        "text-[9px] uppercase tracking-tighter border-none",
                        project.status === 'Active' ? "bg-emerald-500/10 text-emerald-400" :
                        project.status === 'At Risk' ? "bg-red-500/10 text-red-400" :
                        "bg-white/5 text-muted-foreground"
                      )}>
                        {project.status}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground line-clamp-2 mb-6 flex-1">
                      {project.description}
                    </p>
                    <div className="space-y-4 pt-4 border-t border-white/5">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-muted-foreground">Progress Velocity</span>
                        <span className="text-white font-bold">0%</span>
                      </div>
                      <div className="w-full bg-white/5 h-1.5 rounded-full overflow-hidden">
                        <div className="bg-accent h-full w-0 transition-all duration-1000" />
                      </div>
                      <div className="flex items-center justify-between mt-2">
                        <div className="flex items-center gap-2">
                          <Clock className="w-3 h-3 text-muted-foreground" />
                          <span className="text-[10px] text-muted-foreground font-medium uppercase tracking-tighter">Started {project.startDate}</span>
                        </div>
                        <TrendingUp className="w-4 h-4 text-emerald-500" />
                      </div>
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
