"use client";

import React, { useState } from 'react';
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
import { Plus, BookOpen } from 'lucide-react';
import { useStore } from '@/lib/store-context';
import { SAPModule } from '@/lib/types';

export function KnowledgeCreateDialog() {
  const { addKnowledge, clients, projects } = useStore();
  const [isOpen, setIsOpen] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    module: 'Administration' as SAPModule,
    problem: '',
    rootCause: '',
    solution: '',
    sqlQuery: '',
    tags: '',
    clientId: '',
    projectId: ''
  });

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
      screenshots: [],
      clientId: formData.clientId || undefined,
      projectId: formData.projectId || undefined,
      createdAt: new Date().toISOString()
    });

    setFormData({
      title: '',
      module: 'Administration',
      problem: '',
      rootCause: '',
      solution: '',
      sqlQuery: '',
      tags: '',
      clientId: '',
      projectId: ''
    });
    setIsOpen(false);
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button className="bg-primary hover:bg-primary/90 text-white font-bold rounded-xl h-12 px-6 flex items-center gap-2">
          <Plus className="w-5 h-5" /> CREATE ARTICLE
        </Button>
      </DialogTrigger>
      <DialogContent className="glass-card border-white/10 text-white max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl font-headline font-bold flex items-center gap-3">
            <BookOpen className="w-6 h-6 text-primary" />
            New Knowledge Article
          </DialogTitle>
        </DialogHeader>
        <div className="space-y-6 py-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label className="text-xs uppercase tracking-widest text-muted-foreground">Article Title</Label>
              <Input 
                value={formData.title}
                onChange={e => setFormData({...formData, title: e.target.value})}
                placeholder="e.g. Di-Server Connection Timeout" 
                className="bg-white/5 border-white/10"
              />
            </div>
            <div className="space-y-2">
              <Label className="text-xs uppercase tracking-widest text-muted-foreground">SAP Module</Label>
              <Select value={formData.module} onValueChange={v => setFormData({...formData, module: v as SAPModule})}>
                <SelectTrigger className="bg-white/5 border-white/10">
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
            <Label className="text-xs uppercase tracking-widest text-muted-foreground">Problem Description</Label>
            <Textarea 
              value={formData.problem}
              onChange={e => setFormData({...formData, problem: e.target.value})}
              placeholder="Describe the issue..."
              className="bg-white/5 border-white/10 min-h-[80px]"
            />
          </div>

          <div className="space-y-2">
            <Label className="text-xs uppercase tracking-widest text-muted-foreground">Root Cause</Label>
            <Textarea 
              value={formData.rootCause}
              onChange={e => setFormData({...formData, rootCause: e.target.value})}
              placeholder="What caused the issue?"
              className="bg-white/5 border-white/10 min-h-[80px]"
            />
          </div>

          <div className="space-y-2">
            <Label className="text-xs uppercase tracking-widest text-muted-foreground">Solution</Label>
            <Textarea 
              value={formData.solution}
              onChange={e => setFormData({...formData, solution: e.target.value})}
              placeholder="Detailed resolution steps..."
              className="bg-white/5 border-white/10 min-h-[100px]"
            />
          </div>

          <div className="space-y-2">
            <Label className="text-xs uppercase tracking-widest text-muted-foreground">SQL Query (Optional)</Label>
            <Textarea 
              value={formData.sqlQuery}
              onChange={e => setFormData({...formData, sqlQuery: e.target.value})}
              placeholder="SELECT * FROM..."
              className="bg-white/5 border-white/10 font-code text-xs"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label className="text-xs uppercase tracking-widest text-muted-foreground">Related Client</Label>
              <Select value={formData.clientId} onValueChange={v => setFormData({...formData, clientId: v})}>
                <SelectTrigger className="bg-white/5 border-white/10">
                  <SelectValue placeholder="Select Client" />
                </SelectTrigger>
                <SelectContent className="bg-card border-white/10 text-white">
                  {clients.map(c => (
                    <SelectItem key={c.id} value={c.id}>{c.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label className="text-xs uppercase tracking-widest text-muted-foreground">Tags</Label>
              <Input 
                value={formData.tags}
                onChange={e => setFormData({...formData, tags: e.target.value})}
                placeholder="HANA, UI, SDK (comma separated)" 
                className="bg-white/5 border-white/10"
              />
            </div>
          </div>

          <Button 
            onClick={handleSubmit}
            className="w-full bg-primary hover:bg-primary/90 font-bold h-12 rounded-xl mt-4"
          >
            PUBLISH TO VAULT
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
