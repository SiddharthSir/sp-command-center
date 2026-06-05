"use client";

import React, { useState } from 'react';
import { AppLayout } from '@/components/layout/app-layout';
import { useStore } from '@/lib/store-context';
import { 
  Database, 
  Search, 
  Code, 
  Tags, 
  Calendar,
  Layers,
  Terminal,
  ChevronRight,
  Filter,
  BookOpen,
  Building2,
  Briefcase
} from 'lucide-react';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { KnowledgeCreateDialog } from '@/components/knowledge/knowledge-create-dialog';
import { cn } from '@/lib/utils';

const modules = ['Finance', 'Sales', 'Purchasing', 'Inventory', 'Production', 'Service', 'Administration'];

export default function KnowledgePage() {
  const { knowledge, clients, projects } = useStore();
  const [activeModule, setActiveModule] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  const filteredKnowledge = knowledge.filter(entry => {
    const matchesModule = !activeModule || entry.module === activeModule;
    const matchesSearch = entry.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         entry.problem.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         entry.tags.some(t => t.toLowerCase().includes(searchTerm.toLowerCase()));
    return matchesModule && matchesSearch;
  });

  return (
    <AppLayout>
      <div className="space-y-8 animate-in-fade">
        <header className="flex items-center justify-between">
          <div className="space-y-1">
            <h2 className="text-3xl font-headline font-bold tracking-tight text-white flex items-center gap-3">
              <Database className="w-8 h-8 text-primary" />
              Knowledge Vault
            </h2>
            <p className="text-muted-foreground">Strategic SAP Business One architecture and solution repository.</p>
          </div>
          <KnowledgeCreateDialog />
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Filters Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="bg-white/5 border-white/10 pl-10 h-12 rounded-xl focus-visible:ring-primary" 
                placeholder="Search repository..." 
              />
            </div>

            <div className="space-y-2">
              <h3 className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mb-3 flex items-center gap-2 px-2">
                <Layers className="w-3 h-3" /> SAP Modules
              </h3>
              <div className="flex flex-col gap-1">
                <button 
                  onClick={() => setActiveModule(null)}
                  className={cn(
                    "flex items-center justify-between px-4 py-3 rounded-xl text-xs transition-all",
                    activeModule === null ? "bg-primary/20 text-primary font-bold border border-primary/20" : "text-muted-foreground hover:bg-white/5"
                  )}
                >
                  All Ecosystem <ChevronRight className="w-3 h-3" />
                </button>
                {modules.map(mod => (
                  <button 
                    key={mod}
                    onClick={() => setActiveModule(mod)}
                    className={cn(
                      "flex items-center justify-between px-4 py-3 rounded-xl text-xs transition-all",
                      activeModule === mod ? "bg-primary/20 text-primary font-bold border border-primary/20" : "text-muted-foreground hover:bg-white/5"
                    )}
                  >
                    {mod} <ChevronRight className="w-3 h-3" />
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Articles Grid */}
          <div className="lg:col-span-3 space-y-6">
            {filteredKnowledge.length === 0 ? (
              <div className="flex flex-col items-center justify-center p-20 glass-card rounded-2xl text-center space-y-6 border-dashed border-white/10">
                <div className="w-20 h-20 rounded-full bg-white/5 flex items-center justify-center text-primary/40 border border-white/5">
                  <BookOpen className="w-10 h-10" />
                </div>
                <div className="max-w-xs space-y-2">
                  <h3 className="text-xl font-headline font-bold text-white">Knowledge Base Empty</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Begin committing technical solutions and SAP findings to your consultant knowledge base.
                  </p>
                </div>
              </div>
            ) : (
              filteredKnowledge.map(entry => (
                <Card key={entry.id} className="glass-card border-none hover:bg-card/80 transition-all duration-300 overflow-hidden group">
                   <div className="h-1 w-full bg-primary/20 group-hover:bg-primary transition-colors" />
                  <CardHeader className="flex flex-row items-start justify-between p-6 pb-4">
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <Badge className="bg-primary/10 text-primary border-none text-[9px] uppercase font-bold tracking-widest px-3 h-5">{entry.module}</Badge>
                        <span className="text-[10px] text-muted-foreground font-bold uppercase tracking-tighter flex items-center gap-1">
                          <Calendar className="w-3 h-3" /> {entry.createdAt.split('T')[0]}
                        </span>
                      </div>
                      <CardTitle className="text-xl font-headline font-bold text-white group-hover:text-primary transition-colors">{entry.title}</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent className="p-6 pt-0 space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <h4 className="text-[10px] font-bold uppercase text-primary tracking-widest flex items-center gap-2">
                          <BookOpen className="w-3 h-3" /> The Problem
                        </h4>
                        <p className="text-sm text-white/70 leading-relaxed italic">{entry.problem}</p>
                      </div>
                      <div className="space-y-2">
                        <h4 className="text-[10px] font-bold uppercase text-accent tracking-widest flex items-center gap-2">
                          <Terminal className="w-3 h-3" /> The Solution
                        </h4>
                        <p className="text-sm text-white/90 leading-relaxed">{entry.solution}</p>
                      </div>
                    </div>
                    
                    {entry.sqlQuery && (
                      <div className="rounded-xl bg-black/40 border border-white/5 overflow-hidden">
                        <div className="bg-white/5 px-4 py-2 flex items-center justify-between">
                          <span className="text-[9px] font-bold text-muted-foreground uppercase flex items-center gap-2 tracking-widest">
                            <Code className="w-3 h-3" /> SQL Snippet
                          </span>
                          <Button variant="ghost" size="sm" className="h-6 text-[9px] font-bold uppercase tracking-widest hover:text-primary">COPY</Button>
                        </div>
                        <pre className="p-4 overflow-x-auto">
                          <code className="text-xs text-emerald-400 font-code">{entry.sqlQuery}</code>
                        </pre>
                      </div>
                    )}

                    <div className="flex items-center justify-between pt-4 border-t border-white/5">
                      <div className="flex items-center gap-2">
                        <Tags className="w-3 h-3 text-muted-foreground" />
                        {entry.tags.map(tag => (
                          <Badge key={tag} variant="secondary" className="bg-white/5 text-muted-foreground text-[9px] font-bold uppercase border-none px-2 h-5">#{tag}</Badge>
                        ))}
                      </div>
                      
                      <div className="flex items-center gap-3">
                        {entry.clientId && (
                          <div className="flex items-center gap-1.5 text-[9px] font-bold text-muted-foreground uppercase tracking-tighter">
                            <Building2 className="w-3 h-3 text-primary/60" /> 
                            {clients.find(c => c.id === entry.clientId)?.name}
                          </div>
                        )}
                        {entry.projectId && (
                          <div className="flex items-center gap-1.5 text-[9px] font-bold text-muted-foreground uppercase tracking-tighter">
                            <Briefcase className="w-3 h-3 text-accent/60" /> 
                            {projects.find(p => p.id === entry.projectId)?.name}
                          </div>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))
            )}
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
