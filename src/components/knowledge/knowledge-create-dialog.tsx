
"use client";

import React, { useState, useRef } from 'react';
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogTrigger 
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Plus, BookOpen, Paperclip, X, FileText, Loader2 } from 'lucide-react';
import { useStore } from '@/lib/store-context';
import { SAPModule } from '@/lib/types';

interface KnowledgeCreateDialogProps {
  defaultModule?: SAPModule;
}

export function KnowledgeCreateDialog({ defaultModule }: KnowledgeCreateDialogProps) {
  const { addKnowledge, clients, projects } = useStore();
  const [isOpen, setIsOpen] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const [formData, setFormData] = useState({
    title: '',
    module: defaultModule || 'Administration' as SAPModule,
    problem: '',
    rootCause: '',
    solution: '',
    sqlQuery: '',
    tags: '',
    clientId: '',
    projectId: '',
    screenshots: [] as string[]
  });

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    const reader = new FileReader();
    reader.onload = (e) => {
      const url = e.target?.result as string;
      setTimeout(() => {
        setFormData(prev => ({ ...prev, screenshots: [...prev.screenshots, url] }));
        setIsUploading(false);
      }, 1000);
    };
    reader.readAsDataURL(file);
  };

  const removeFile = (index: number) => {
    setFormData(prev => ({
      ...prev,
      screenshots: prev.screenshots.filter((_, i) => i !== index)
    }));
  };

  const handleSubmit = () => {
    if (!formData.title || !formData.problem || !formData.solution) return;

    addKnowledge({
      id: Math.random().toString(36).substr(2, 9),
      title: formData.title,
      module: formData.module,
      problem: formData.problem,
      rootCause: formData.rootCause,
      solution: formData.solution,
      sqlQuery: formData.sqlQuery,
      tags: formData.tags.split(',').map(t => t.trim()).filter(t => t !== ''),
      screenshots: formData.screenshots,
      clientId: formData.clientId || undefined,
      projectId: formData.projectId || undefined,
      createdAt: new Date().toISOString()
    });

    setFormData({
      title: '',
      module: defaultModule || 'Administration',
      problem: '',
      rootCause: '',
      solution: '',
      sqlQuery: '',
      tags: '',
      clientId: '',
      projectId: '',
      screenshots: []
    });
    setIsOpen(false);
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button className="bg-primary hover:bg-primary/90 text-white font-bold rounded-2xl h-12 px-8 flex items-center gap-2 shadow-[0_4px_20px_rgba(59,130,246,0.3)]">
          <Plus className="w-5 h-5" /> CREATE ARTICLE
        </Button>
      </DialogTrigger>
      <DialogContent className="glass-card border-white/10 text-white max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-3xl font-headline font-bold flex items-center gap-3">
            <div className="p-2 bg-primary/10 rounded-xl">
               <BookOpen className="w-7 h-7 text-primary" />
            </div>
            Neural Intelligence Article
          </DialogTitle>
        </DialogHeader>
        <div className="space-y-6 py-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label className="text-[10px] uppercase tracking-widest text-muted-foreground font-bold">Article Title</Label>
              <Input 
                value={formData.title}
                onChange={e => setFormData({...formData, title: e.target.value})}
                placeholder="e.g. Di-Server Connection Timeout" 
                className="bg-white/[0.03] border-white/10 h-12 rounded-xl focus-visible:ring-primary"
              />
            </div>
            <div className="space-y-2">
              <Label className="text-[10px] uppercase tracking-widest text-muted-foreground font-bold">SAP Module</Label>
              <Select value={formData.module} onValueChange={v => setFormData({...formData, module: v as SAPModule})}>
                <SelectTrigger className="bg-white/[0.03] border-white/10 h-12 rounded-xl focus:ring-primary">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-card border-white/10 text-white">
                  {['Finance', 'Sales', 'Purchasing', 'Inventory', 'Production', 'Service', 'Administration'].map(m => (
                    <SelectItem key={m} value={m}>{m}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label className="text-[10px] uppercase tracking-widest text-muted-foreground font-bold">The Problem (Description)</Label>
            <Textarea 
              value={formData.problem}
              onChange={e => setFormData({...formData, problem: e.target.value})}
              placeholder="Describe the technical issue or business requirement..."
              className="bg-white/[0.03] border-white/10 min-h-[100px] rounded-xl focus-visible:ring-primary"
            />
          </div>

          <div className="space-y-2">
            <Label className="text-[10px] uppercase tracking-widest text-muted-foreground font-bold">Technical Resolution (Solution)</Label>
            <Textarea 
              value={formData.solution}
              onChange={e => setFormData({...formData, solution: e.target.value})}
              placeholder="Step-by-step resolution or solution architecture..."
              className="bg-white/[0.03] border-white/10 min-h-[120px] rounded-xl focus-visible:ring-primary"
            />
          </div>

          <div className="space-y-2">
            <Label className="text-[10px] uppercase tracking-widest text-muted-foreground font-bold">HANA SQL Snippet (Optional)</Label>
            <Textarea 
              value={formData.sqlQuery}
              onChange={e => setFormData({...formData, sqlQuery: e.target.value})}
              placeholder="SELECT * FROM..."
              className="bg-black/40 border-white/10 font-code text-xs p-6 min-h-[120px] rounded-2xl focus-visible:ring-emerald-400"
            />
          </div>

          <div className="space-y-3">
            <Label className="text-[10px] uppercase tracking-widest text-muted-foreground font-bold">Optional File Attachments</Label>
            <div className="flex flex-col gap-3">
               <div className="flex flex-wrap gap-2">
                  {formData.screenshots.map((file, idx) => (
                    <div key={idx} className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-[10px] font-bold">
                       <FileText className="w-3 h-3 text-primary" />
                       Asset {idx + 1}
                       <button onClick={() => removeFile(idx)} className="ml-1 hover:text-red-400">
                         <X className="w-3 h-3" />
                       </button>
                    </div>
                  ))}
               </div>
               <input 
                type="file" 
                ref={fileInputRef} 
                onChange={handleFileChange} 
                className="hidden" 
               />
               <Button 
                variant="outline" 
                size="sm" 
                disabled={isUploading}
                onClick={() => fileInputRef.current?.click()}
                className="border-dashed border-white/10 bg-transparent hover:bg-white/5 h-10 rounded-xl flex items-center gap-2"
               >
                 {isUploading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Paperclip className="w-4 h-4" />}
                 Attach Project Artifact
               </Button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label className="text-[10px] uppercase tracking-widest text-muted-foreground font-bold">Related Client context</Label>
              <Select value={formData.clientId} onValueChange={v => setFormData({...formData, clientId: v})}>
                <SelectTrigger className="bg-white/[0.03] border-white/10 h-12 rounded-xl">
                  <SelectValue placeholder="Contextualize with Client" />
                </SelectTrigger>
                <SelectContent className="bg-card border-white/10 text-white">
                  {clients.map(c => (
                    <SelectItem key={c.id} value={c.id}>{c.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label className="text-[10px] uppercase tracking-widest text-muted-foreground font-bold">Strategic Tags</Label>
              <Input 
                value={formData.tags}
                onChange={e => setFormData({...formData, tags: e.target.value})}
                placeholder="HANA, SDK, DTW (comma separated)" 
                className="bg-white/[0.03] border-white/10 h-12 rounded-xl focus-visible:ring-primary"
              />
            </div>
          </div>

          <Button 
            onClick={handleSubmit}
            className="w-full bg-primary hover:bg-primary/90 font-bold h-14 rounded-2xl mt-6 shadow-xl hover:scale-[1.01] transition-all"
          >
            PUBLISH TO NEURAL VAULT
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
