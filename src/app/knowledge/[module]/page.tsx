
"use client";

import React, { useState } from 'react';
import { AppLayout } from '@/components/layout/app-layout';
import { useStore } from '@/lib/store-context';
import { 
  ChevronLeft, 
  Search, 
  BookOpen, 
  Tag, 
  Calendar, 
  Terminal, 
  Code,
  Download,
  FileText,
  Plus
} from 'lucide-react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { KnowledgeCreateDialog } from '@/components/knowledge/knowledge-create-dialog';
import { SAPModule } from '@/lib/types';

export default function KnowledgeModulePage() {
  const { module } = useParams();
  const { knowledge, clients, projects } = useStore();
  const [searchTerm, setSearchTerm] = useState('');

  const moduleName = decodeURIComponent(module as string);
  const entries = knowledge.filter(k => k.module === moduleName);

  const filteredEntries = entries.filter(entry => 
    entry.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    entry.problem.toLowerCase().includes(searchTerm.toLowerCase()) ||
    entry.tags.some(t => t.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <AppLayout>
      <div className="space-y-8 animate-in-fade">
        <header className="flex flex-col gap-6">
          <Link href="/knowledge" className="flex items-center gap-2 text-xs font-bold text-muted-foreground hover:text-white transition-colors uppercase tracking-widest group">
            <ChevronLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" /> Back to Knowledge Vault
          </Link>
          
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-1">
              <h2 className="text-3xl font-headline font-bold tracking-tight text-white flex items-center gap-3">
                <BookOpen className="w-7 h-7 text-primary" />
                {moduleName} Repository
              </h2>
              <p className="text-muted-foreground text-sm font-medium">Technical intelligence and architectural solutions for {moduleName}.</p>
            </div>
            <KnowledgeCreateDialog defaultModule={moduleName as SAPModule} />
          </div>
        </header>

        <div className="relative max-w-xl">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="bg-white/5 border-white/10 h-12 pl-12 rounded-xl focus-visible:ring-primary" 
            placeholder={`Search ${moduleName} entries...`} 
          />
        </div>

        {filteredEntries.length === 0 ? (
          <div className="flex flex-col items-center justify-center p-20 glass-card rounded-2xl text-center space-y-6 border-dashed border-white/10">
            <div className="w-20 h-20 rounded-full bg-white/5 flex items-center justify-center text-primary/40 border border-white/5">
              <FileText className="w-10 h-10" />
            </div>
            <div className="max-w-xs space-y-2">
              <h3 className="text-xl font-headline font-bold text-white">No entries found</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Start by creating the first technical article for the {moduleName} module.
              </p>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6">
            {filteredEntries.map(entry => (
              <Card key={entry.id} className="glass-card border-none hover:bg-white/[0.04] transition-all group relative overflow-hidden">
                <div className="absolute top-0 left-0 w-1 h-full bg-primary/40 group-hover:bg-primary transition-colors" />
                <CardHeader className="flex flex-row items-start justify-between p-8 pb-4">
                  <div className="space-y-2">
                    <div className="flex items-center gap-3">
                      <Badge className="bg-primary/10 text-primary border-none text-[9px] uppercase font-bold tracking-widest px-3 h-5">
                        {entry.module}
                      </Badge>
                      <span className="text-[10px] text-muted-foreground font-bold uppercase tracking-tighter flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5" /> {entry.createdAt.split('T')[0]}
                      </span>
                    </div>
                    <CardTitle className="text-2xl font-headline font-bold text-white group-hover:text-primary transition-colors tracking-tight">
                      {entry.title}
                    </CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="p-8 pt-4 space-y-8">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    <div className="space-y-3">
                      <h4 className="text-[10px] font-bold uppercase text-primary tracking-[0.2em] flex items-center gap-2">
                        <BookOpen className="w-3.5 h-3.5" /> Problem Context
                      </h4>
                      <p className="text-sm text-white/70 leading-relaxed italic">{entry.problem}</p>
                    </div>
                    <div className="space-y-3">
                      <h4 className="text-[10px] font-bold uppercase text-accent tracking-[0.2em] flex items-center gap-2">
                        <Terminal className="w-3.5 h-3.5" /> Resolution Solution
                      </h4>
                      <p className="text-sm text-white/90 leading-relaxed font-medium">{entry.solution}</p>
                    </div>
                  </div>

                  {entry.sqlQuery && (
                    <div className="rounded-2xl bg-black/40 border border-white/5 overflow-hidden">
                      <div className="bg-white/5 px-6 py-3 flex items-center justify-between">
                        <span className="text-[9px] font-bold text-muted-foreground uppercase flex items-center gap-2 tracking-widest">
                          <Code className="w-3.5 h-3.5" /> HANA SQL Snippet
                        </span>
                        <Button variant="ghost" size="sm" className="h-7 text-[10px] font-bold uppercase tracking-widest hover:text-primary" onClick={() => navigator.clipboard.writeText(entry.sqlQuery || '')}>
                          Copy Query
                        </Button>
                      </div>
                      <pre className="p-6 overflow-x-auto">
                        <code className="text-xs text-emerald-400/90 font-code">{entry.sqlQuery}</code>
                      </pre>
                    </div>
                  )}

                  {entry.screenshots && entry.screenshots.length > 0 && (
                    <div className="space-y-3">
                       <h4 className="text-[10px] font-bold uppercase text-muted-foreground tracking-[0.2em]">Attached Assets</h4>
                       <div className="flex flex-wrap gap-3">
                         {entry.screenshots.map((url, idx) => (
                           <button 
                             key={idx} 
                             onClick={() => window.open(url)}
                             className="flex items-center gap-3 px-4 py-3 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-primary/40 transition-all text-[11px] font-bold text-white group/file"
                           >
                             <Download className="w-4 h-4 text-primary group-hover/file:scale-110 transition-transform" />
                             Asset_Snapshot_{idx + 1}
                           </button>
                         ))}
                       </div>
                    </div>
                  )}

                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pt-8 border-t border-white/5">
                    <div className="flex items-center gap-3">
                      <Tag className="w-4 h-4 text-muted-foreground" />
                      <div className="flex flex-wrap gap-2">
                        {entry.tags.map(tag => (
                          <Badge key={tag} variant="secondary" className="bg-white/5 text-muted-foreground/60 text-[9px] font-bold uppercase border-none px-3 h-5">
                            #{tag}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-4 opacity-40 group-hover:opacity-100 transition-opacity">
                      {entry.clientId && (
                        <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-tighter flex items-center gap-2">
                          Client: {clients.find(c => c.id === entry.clientId)?.name}
                        </span>
                      )}
                      {entry.projectId && (
                        <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-tighter flex items-center gap-2">
                          Project: {projects.find(p => p.id === entry.projectId)?.name}
                        </span>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </AppLayout>
  );
}
