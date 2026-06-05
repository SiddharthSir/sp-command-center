"use client";

import React, { useState } from 'react';
import { AppLayout } from '@/components/layout/app-layout';
import { useStore } from '@/lib/store-context';
import { 
  FileText, 
  Search, 
  File, 
  Trash2, 
  Download,
  Building2,
  Briefcase,
  CheckSquare,
  Filter,
  ArrowUpRight
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { DocumentUploadDialog } from '@/components/documents/document-upload-dialog';

export default function DocumentVaultPage() {
  const { documents, clients, projects, tasks, deleteDocument } = useStore();
  const [searchTerm, setSearchTerm] = useState('');

  const filteredDocs = documents.filter(doc => 
    doc.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getDocIcon = (type: string) => {
    switch(type) {
      case 'image': return 'bg-purple-500/20 text-purple-400';
      case 'xlsx': return 'bg-emerald-500/20 text-emerald-400';
      case 'docx': return 'bg-blue-500/20 text-blue-400';
      default: return 'bg-red-500/20 text-red-400';
    }
  };

  return (
    <AppLayout>
      <div className="space-y-8 animate-in-fade">
        <header className="flex items-center justify-between">
          <div className="space-y-1">
            <h2 className="text-3xl font-headline font-bold tracking-tight text-white flex items-center gap-3">
              <FileText className="w-8 h-8 text-accent" />
              Document Vault
            </h2>
            <p className="text-muted-foreground">Encrypted storage for SAP architecture and functional specs.</p>
          </div>
          <DocumentUploadDialog />
        </header>

        <div className="flex gap-4 items-center">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="bg-white/5 border-white/10 h-12 pl-12 rounded-xl focus-visible:ring-accent" 
              placeholder="Filter assets by filename..." 
            />
          </div>
          <Button variant="outline" className="h-12 border-white/10 bg-white/5 rounded-xl font-bold uppercase tracking-widest text-xs px-6">
            <Filter className="w-4 h-4 mr-2" /> Metadata
          </Button>
        </div>

        {documents.length === 0 ? (
          <div className="flex flex-col items-center justify-center p-20 glass-card rounded-2xl text-center space-y-6 border-dashed border-white/10">
            <div className="w-20 h-20 rounded-full bg-white/5 flex items-center justify-center text-accent/40 border border-white/5">
              <FileText className="w-10 h-10" />
            </div>
            <div className="max-w-xs space-y-2">
              <h3 className="text-xl font-headline font-bold text-white">Vault is Empty</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Commit technical documents, HANA screenshots, or functional specs to ensure project continuity.
              </p>
            </div>
            <DocumentUploadDialog />
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredDocs.map(doc => {
              const client = clients.find(c => c.id === doc.clientId);
              const project = projects.find(p => p.id === doc.projectId);
              const task = tasks.find(t => t.id === doc.taskId);

              return (
                <div key={doc.id} className="glass-card p-5 rounded-2xl border-none hover:bg-white/10 transition-all group flex flex-col h-full">
                  <div className="flex items-start justify-between mb-4">
                    <div className={cn("p-2.5 rounded-lg", getDocIcon(doc.type))}>
                      <File className="w-5 h-5" />
                    </div>
                    <div className="flex gap-1">
                       <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-white" onClick={() => window.open(doc.url)}>
                        <Download className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-red-400" onClick={() => deleteDocument(doc.id)}>
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>

                  <h4 className="text-sm font-bold text-white mb-2 line-clamp-2">{doc.name}</h4>
                  <div className="flex items-center gap-2 mb-4">
                    <span className="text-[9px] uppercase font-bold text-muted-foreground tracking-widest">{doc.size}</span>
                    <span className="text-[9px] text-muted-foreground/30">•</span>
                    <span className="text-[9px] uppercase font-bold text-muted-foreground tracking-widest">{doc.uploadDate.split('T')[0]}</span>
                  </div>

                  <div className="mt-auto space-y-2 pt-4 border-t border-white/5">
                    {client && (
                      <div className="flex items-center gap-2 text-[10px] text-muted-foreground">
                        <Building2 className="w-3 h-3 text-primary/60" />
                        <span className="truncate">{client.name}</span>
                      </div>
                    )}
                    {project && (
                      <div className="flex items-center gap-2 text-[10px] text-muted-foreground">
                        <Briefcase className="w-3 h-3 text-accent/60" />
                        <span className="truncate">{project.name}</span>
                      </div>
                    )}
                    {task && (
                      <div className="flex items-center gap-2 text-[10px] text-muted-foreground">
                        <CheckSquare className="w-3 h-3 text-emerald-400/60" />
                        <span className="truncate">{task.title}</span>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </AppLayout>
  );
}
