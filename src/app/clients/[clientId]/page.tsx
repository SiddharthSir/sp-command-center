"use client";

import React, { useState } from 'react';
import { AppLayout } from '@/components/layout/app-layout';
import { useStore } from '@/lib/store-context';
import { 
  Briefcase, 
  Plus, 
  Search, 
  Clock,
  Building2,
  ChevronLeft,
  Calendar,
  ArrowRight,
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
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { DocumentUploadDialog } from '@/components/documents/document-upload-dialog';

export default function ClientProjectsPage() {
  const { clientId } = useParams();
  const { clients, projects, documents, addProject } = useStore();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const client = clients.find(c => c.id === clientId);
  const clientProjects = projects.filter(p => p.clientId === clientId);
  const clientDocsCount = documents.filter(d => d.clientId === clientId).length;

  const [newProject, setNewProject] = useState({
    name: '',
    description: '',
    status: 'Active' as any,
    startDate: new Date().toISOString().split('T')[0]
  });

  if (!client) return (
    <AppLayout>
      <div className="flex items-center justify-center h-full text-white">Client not found</div>
    </AppLayout>
  );

  const handleCreateProject = () => {
    if (!newProject.name) return;
    
    addProject({
      id: Math.random().toString(36).substr(2, 9),
      clientId: clientId as string,
      ...newProject
    });
    
    setNewProject({
      name: '',
      description: '',
      status: 'Active',
      startDate: new Date().toISOString().split('T')[0]
    });
    setIsDialogOpen(false);
  };

  const filteredProjects = clientProjects.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <AppLayout>
      <div className="space-y-8 animate-in-fade">
        <header className="flex flex-col gap-6">
          <Link href="/clients" className="flex items-center gap-2 text-xs font-bold text-muted-foreground hover:text-white transition-colors uppercase tracking-widest group">
            <ChevronLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" /> Back to Clients
          </Link>
          
          <div className="flex items-center justify-between">
            <div className="space-y-2">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-primary/10 rounded-xl text-primary">
                  <Building2 className="w-6 h-6" />
                </div>
                <div>
                  <h2 className="text-3xl font-headline font-bold tracking-tight text-white">{client.name}</h2>
                  <div className="flex items-center gap-3">
                    <p className="text-muted-foreground text-sm">{client.industry} • Project Ecosystem</p>
                    <Badge variant="secondary" className="bg-white/5 border-white/5 text-[9px] font-bold uppercase tracking-widest px-2 h-5">
                      <FileText className="w-2.5 h-2.5 mr-1" /> {clientDocsCount} Assets
                    </Badge>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex gap-3">
              <DocumentUploadDialog clientId={clientId as string} />
              <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                <DialogTrigger asChild>
                  <Button className="bg-accent hover:bg-accent/90 text-white font-bold rounded-xl h-12 px-6 flex items-center gap-2">
                    <Plus className="w-5 h-5" /> INITIALIZE PROJECT
                  </Button>
                </DialogTrigger>
                <DialogContent className="glass-card border-white/10 text-white max-w-lg">
                  <DialogHeader>
                    <DialogTitle className="text-2xl font-headline font-bold">Initialize New Project</DialogTitle>
                  </DialogHeader>
                  <div className="space-y-4 py-4">
                    <div className="space-y-2">
                      <Label className="text-xs uppercase tracking-widest text-muted-foreground">Project Name</Label>
                      <Input 
                        value={newProject.name}
                        onChange={e => setNewProject({...newProject, name: e.target.value})}
                        placeholder="e.g. HANA Migration 2025" 
                        className="bg-white/5 border-white/10 focus-visible:ring-accent" 
                      />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-xs uppercase tracking-widest text-muted-foreground">Description</Label>
                      <Textarea 
                        value={newProject.description}
                        onChange={e => setNewProject({...newProject, description: e.target.value})}
                        placeholder="High-level project goals and scope..." 
                        className="bg-white/5 border-white/10 focus-visible:ring-accent min-h-[100px]" 
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label className="text-xs uppercase tracking-widest text-muted-foreground">Status</Label>
                        <Select 
                          value={newProject.status} 
                          onValueChange={v => setNewProject({...newProject, status: v as any})}
                        >
                          <SelectTrigger className="bg-white/5 border-white/10 focus:ring-accent">
                            <SelectValue placeholder="Status" />
                          </SelectTrigger>
                          <SelectContent className="bg-card border-white/10 text-white">
                            <SelectItem value="Active">Active</SelectItem>
                            <SelectItem value="On Hold">On Hold</SelectItem>
                            <SelectItem value="At Risk">At Risk</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label className="text-xs uppercase tracking-widest text-muted-foreground">Start Date</Label>
                        <Input 
                          type="date"
                          value={newProject.startDate}
                          onChange={e => setNewProject({...newProject, startDate: e.target.value})}
                          className="bg-white/5 border-white/10 focus-visible:ring-accent" 
                        />
                      </div>
                    </div>
                    <Button 
                      onClick={handleCreateProject}
                      className="w-full bg-accent hover:bg-accent/90 font-bold h-12 rounded-xl mt-4"
                    >
                      DEPLOY PROJECT SCOPE
                    </Button>
                  </div>
                </DialogContent>
              </Dialog>
            </div>
          </div>
        </header>

        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="bg-white/5 border-white/10 h-12 pl-12 rounded-xl focus-visible:ring-accent max-w-md" 
            placeholder="Search projects for this client..." 
          />
        </div>

        {clientProjects.length === 0 ? (
          <div className="flex flex-col items-center justify-center p-20 glass-card rounded-2xl text-center space-y-6 border-dashed border-white/10">
            <div className="w-20 h-20 rounded-full bg-white/5 flex items-center justify-center text-accent/40 border border-white/5">
              <Briefcase className="w-10 h-10" />
            </div>
            <div className="max-w-xs space-y-2">
              <h3 className="text-xl font-headline font-bold text-white">No projects for this client</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Initialize a project to start tracking technical deliverables and lifecycle milestones.
              </p>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map(project => (
              <Link key={project.id} href={`/projects/${project.id}`}>
                <div className="glass-card p-6 rounded-2xl border-none hover:bg-white/10 transition-all duration-300 group flex flex-col h-full cursor-pointer relative overflow-hidden">
                  <div className="flex items-start justify-between mb-4">
                    <div className="space-y-1">
                      <h3 className="text-xl font-headline font-bold text-white group-hover:text-accent transition-colors">{project.name}</h3>
                      <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <Calendar className="w-3 h-3" />
                        Started {project.startDate}
                      </div>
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
                  <p className="text-sm text-muted-foreground line-clamp-3 mb-6 flex-1 italic leading-relaxed">
                    {project.description || 'No description provided.'}
                  </p>
                  <div className="pt-4 border-t border-white/5 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="p-1.5 rounded-md bg-accent/10 text-accent">
                        <FileText className="w-3 h-3" />
                      </div>
                      <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                        {documents.filter(d => d.projectId === project.id).length} Technical Assets
                      </span>
                    </div>
                    <ArrowRight className="w-4 h-4 text-accent opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all" />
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
