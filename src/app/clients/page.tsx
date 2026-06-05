"use client";

import React, { useState } from 'react';
import { AppLayout } from '@/components/layout/app-layout';
import { useStore } from '@/lib/store-context';
import { 
  Users, 
  Plus, 
  Search, 
  Building2, 
  Mail,
  User,
  ArrowRight,
  Filter,
  Globe,
  Briefcase
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import Link from 'next/link';

export default function ClientsPage() {
  const { clients, addClient, projects } = useStore();
  const [searchTerm, setSearchTerm] = useState('');
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const [newClient, setNewClient] = useState({
    name: '',
    industry: '',
    contactPerson: '',
    email: ''
  });

  const handleCreateClient = () => {
    if (!newClient.name || !newClient.email) return;
    
    addClient({
      id: Math.random().toString(36).substr(2, 9),
      ...newClient,
      createdAt: new Date().toISOString()
    });
    
    setNewClient({ name: '', industry: '', contactPerson: '', email: '' });
    setIsDialogOpen(false);
  };

  const filteredClients = clients.filter(c => 
    c.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    c.industry.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <AppLayout>
      <div className="space-y-8 animate-in-fade">
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-1">
            <h2 className="text-3xl font-headline font-bold tracking-tight text-white flex items-center gap-3">
              <div className="p-2 bg-primary/10 rounded-xl">
                 <Users className="w-7 h-7 text-primary" />
              </div>
              Client Ecosystem
            </h2>
            <p className="text-muted-foreground/60 text-sm font-medium">Strategic partnership management and industry portfolio.</p>
          </div>
          
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button className="bg-primary hover:bg-primary/90 text-white font-bold rounded-2xl h-12 px-8 flex items-center gap-2 shadow-[0_4px_20px_rgba(59,130,246,0.3)]">
                <Plus className="w-5 h-5" /> REGISTER CLIENT
              </Button>
            </DialogTrigger>
            <DialogContent className="glass-card border-white/10 text-white max-w-md">
              <DialogHeader>
                <DialogTitle className="text-2xl font-headline font-bold">Register New Client</DialogTitle>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div className="space-y-2">
                  <Label className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground font-bold">Company Name</Label>
                  <Input 
                    value={newClient.name} 
                    onChange={e => setNewClient({...newClient, name: e.target.value})}
                    placeholder="e.g. Global Logistics Inc." 
                    className="bg-white/5 border-white/10 h-12 rounded-xl focus-visible:ring-primary" 
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground font-bold">Industry</Label>
                  <Input 
                    value={newClient.industry} 
                    onChange={e => setNewClient({...newClient, industry: e.target.value})}
                    placeholder="e.g. Manufacturing, Retail" 
                    className="bg-white/5 border-white/10 h-12 rounded-xl focus-visible:ring-primary" 
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground font-bold">Contact Person</Label>
                  <Input 
                    value={newClient.contactPerson} 
                    onChange={e => setNewClient({...newClient, contactPerson: e.target.value})}
                    placeholder="Name of primary contact" 
                    className="bg-white/5 border-white/10 h-12 rounded-xl focus-visible:ring-primary" 
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground font-bold">Email Address</Label>
                  <Input 
                    value={newClient.email} 
                    onChange={e => setNewClient({...newClient, email: e.target.value})}
                    placeholder="contact@company.com" 
                    className="bg-white/5 border-white/10 h-12 rounded-xl focus-visible:ring-primary" 
                  />
                </div>
                <Button 
                  onClick={handleCreateClient}
                  className="w-full bg-primary hover:bg-primary/90 font-bold h-12 rounded-xl mt-4"
                >
                  INITIALIZE PARTNERSHIP
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </header>

        <div className="flex gap-4 items-center">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground/40" />
            <Input 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="bg-white/[0.03] border-white/5 h-14 pl-12 rounded-2xl focus-visible:ring-primary text-base" 
              placeholder="Search global ecosystem..." 
            />
          </div>
          <Button variant="outline" className="h-14 border-white/5 bg-white/[0.03] rounded-2xl font-bold uppercase tracking-widest text-[10px] px-8 hover:bg-white/5">
            <Filter className="w-4 h-4 mr-2 text-primary" /> Refine
          </Button>
        </div>

        {clients.length === 0 ? (
          <div className="flex flex-col items-center justify-center p-24 glass-card rounded-[3rem] text-center space-y-8 border-dashed border-white/5 relative group overflow-hidden">
            <div className="absolute inset-0 bg-primary/[0.02] -z-10 group-hover:bg-primary/[0.04] transition-colors" />
            <div className="w-32 h-32 rounded-[2.5rem] bg-white/[0.02] flex items-center justify-center text-primary/20 border border-white/5 shadow-2xl">
              <Globe className="w-16 h-16 animate-pulse" />
            </div>
            <div className="max-w-md space-y-4">
              <h3 className="text-3xl font-headline font-bold text-white tracking-tight">Ecosystem Awaiting Signals</h3>
              <p className="text-sm text-muted-foreground/60 leading-relaxed font-medium">
                Your tactical environment is optimized. Register your first SAP Business One client to initialize the project ecosystem and lifecycle tracking.
              </p>
            </div>
            <Button onClick={() => setIsDialogOpen(true)} size="lg" className="bg-primary hover:bg-primary/90 text-white font-bold h-14 px-12 rounded-2xl shadow-xl hover:scale-105 transition-all">
              INITIAL REGISTRATION
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredClients.map(client => {
              const clientProjects = projects.filter(p => p.clientId === client.id);
              return (
                <Link key={client.id} href={`/clients/${client.id}`}>
                  <div className="glass-card p-8 rounded-[2.5rem] border-none hover-glow group cursor-pointer relative overflow-hidden flex flex-col h-full">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 blur-3xl rounded-full -translate-y-1/2 translate-x-1/2 group-hover:bg-primary/10 transition-colors" />
                    
                    <div className="flex items-start justify-between mb-8 relative">
                      <div className="p-4 rounded-2xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-white transition-all duration-500 shadow-lg">
                        <Building2 className="w-7 h-7" />
                      </div>
                      <Badge variant="secondary" className="bg-white/5 text-muted-foreground/60 border-none text-[9px] uppercase tracking-widest px-4 h-6 font-bold">
                        {client.industry || 'General'}
                      </Badge>
                    </div>
                    
                    <h3 className="text-2xl font-headline font-bold text-white mb-2 group-hover:text-primary transition-colors tracking-tight">{client.name}</h3>
                    
                    <div className="space-y-4 mt-4 flex-1">
                      <div className="flex items-center gap-3 text-sm text-muted-foreground/80 font-medium">
                        <div className="p-1.5 rounded-lg bg-white/5"><User className="w-3.5 h-3.5 text-primary/60" /></div>
                        {client.contactPerson}
                      </div>
                      <div className="flex items-center gap-3 text-sm text-muted-foreground/80 font-medium">
                        <div className="p-1.5 rounded-lg bg-white/5"><Mail className="w-3.5 h-3.5 text-primary/60" /></div>
                        {client.email}
                      </div>
                    </div>
                    
                    <div className="mt-8 pt-6 border-t border-white/5 flex items-center justify-between">
                      <div className="flex flex-col">
                         <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground/40 mb-1">Status</span>
                         <span className="text-xs font-bold text-primary flex items-center gap-2">
                           <Briefcase className="w-3 h-3" /> {clientProjects.length} Active Missions
                         </span>
                      </div>
                      <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center opacity-0 group-hover:opacity-100 -translate-x-4 group-hover:translate-x-0 transition-all duration-500">
                        <ArrowRight className="w-5 h-5 text-primary" />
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
