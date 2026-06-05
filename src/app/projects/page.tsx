
"use client";

import React, { useState } from 'react';
import { AppLayout } from '@/components/layout/app-layout';
import { useStore } from '@/lib/store-context';
import { 
  Briefcase, 
  Search, 
  Clock,
  Calendar,
  Building2,
  ArrowRight,
  Filter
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
              Global Projects
            </h2>
            <p className="text-muted-foreground">High-level management of all SAP implementation lifecycles.</p>
          </div>
        </header>

        <div className="flex gap-4 items-center">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="bg-white/5 border-white/10 h-12 pl-12 rounded-xl focus-visible:ring-accent" 
              placeholder="Search all projects across clients..." 
            />
          </div>
          <Button variant="outline" className="h-12 border-white/10 bg-white/5 rounded-xl font-bold uppercase tracking-widest text-xs px-6">
            <Filter className="w-4 h-4 mr-2" /> Sort
          </Button>
        </div>

        {projects.length === 0 ? (
          <div className="flex flex-col items-center justify-center p-20 glass-card rounded-2xl text-center space-y-6 border-dashed border-white/10">
            <div className="w-20 h-20 rounded-full bg-white/5 flex items-center justify-center text-accent/40 border border-white/5">
              <Briefcase className="w-10 h-10" />
            </div>
            <div className="max-w-xs space-y-2">
              <h3 className="text-xl font-headline font-bold text-white">No projects found</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Projects are initialized within a Client ecosystem. Visit a Client to deploy a new project scope.
              </p>
            </div>
            <Link href="/clients">
              <Button className="bg-primary hover:bg-primary/90 text-white font-bold h-12 px-6 rounded-xl">GOTO CLIENT DIRECTORY</Button>
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map(project => {
              const client = clients.find(c => c.id === project.clientId);
              return (
                <Link key={project.id} href={`/projects/${project.id}`}>
                  <div className="glass-card p-6 rounded-2xl border-none hover:bg-white/10 transition-all duration-300 group flex flex-col h-full cursor-pointer">
                    <div className="flex items-start justify-between mb-4">
                      <div className="space-y-1">
                        <Badge className="bg-primary/10 text-primary text-[8px] uppercase tracking-widest border-none mb-1">
                          {client?.name || 'Unknown Client'}
                        </Badge>
                        <h3 className="text-xl font-headline font-bold text-white group-hover:text-accent transition-colors">{project.name}</h3>
                      </div>
                      <Badge className={cn(
                        "text-[9px] uppercase tracking-tighter border-none px-3",
                        project.status === 'Active' ? "bg-emerald-500/10 text-emerald-400" :
                        project.status === 'At Risk' ? "bg-red-500/10 text-red-400" :
                        "bg-white/5 text-muted-foreground"
                      )}>
                        {project.status}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground line-clamp-2 mb-6 flex-1 italic">
                      {project.description}
                    </p>
                    <div className="pt-4 border-t border-white/5 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-3 h-3 text-muted-foreground" />
                        <span className="text-[10px] text-muted-foreground font-bold uppercase tracking-tighter">Started {project.startDate}</span>
                      </div>
                      <ArrowRight className="w-4 h-4 text-accent opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all" />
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
