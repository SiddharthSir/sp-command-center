
"use client";

import React, { useState } from 'react';
import { AppLayout } from '@/components/layout/app-layout';
import { useStore } from '@/lib/store-context';
import { 
  Users, 
  Plus, 
  Search, 
  Building2, 
  ExternalLink,
  Mail,
  User,
  LayoutGrid,
  Filter
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';

export default function ClientsPage() {
  const { clients } = useStore();
  const [searchTerm, setSearchTerm] = useState('');

  const filteredClients = clients.filter(c => 
    c.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    c.industry.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <AppLayout>
      <div className="space-y-8 animate-in-fade">
        <header className="flex items-center justify-between">
          <div className="space-y-1">
            <h2 className="text-3xl font-headline font-bold tracking-tight text-white flex items-center gap-3">
              <Users className="w-8 h-8 text-primary" />
              Client Directory
            </h2>
            <p className="text-muted-foreground">Strategic partnership management and industry classification.</p>
          </div>
          <Button className="bg-primary hover:bg-primary/90 text-white font-bold rounded-xl h-12 px-6 flex items-center gap-2">
            <Plus className="w-5 h-5" /> New Client
          </Button>
        </header>

        <div className="flex gap-4 items-center">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="bg-white/5 border-white/10 h-12 pl-12 rounded-xl focus-visible:ring-primary" 
              placeholder="Filter clients by name or industry..." 
            />
          </div>
          <Button variant="outline" className="h-12 border-white/10 bg-white/5 rounded-xl font-bold uppercase tracking-widest text-xs px-6">
            <Filter className="w-4 h-4 mr-2" /> Sort
          </Button>
        </div>

        {clients.length === 0 ? (
          <div className="flex flex-col items-center justify-center p-20 glass-card rounded-2xl text-center space-y-6">
            <div className="w-20 h-20 rounded-full bg-white/5 flex items-center justify-center text-primary/40 border border-white/5">
              <Building2 className="w-10 h-10" />
            </div>
            <div className="max-w-xs space-y-2">
              <h3 className="text-xl font-headline font-bold text-white">No clients added yet</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Start building your consultant ecosystem by adding your first SAP Business One client.
              </p>
            </div>
            <Button variant="outline" className="border-primary/20 bg-primary/5 text-primary hover:bg-primary/10 font-bold px-8 h-12 rounded-xl">
              REGISTER NEW CLIENT
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredClients.map(client => (
              <Link key={client.id} href={`/clients/${client.id}`}>
                <div className="glass-card p-6 rounded-2xl border-none hover:bg-white/10 transition-all duration-300 group">
                  <div className="flex items-start justify-between mb-6">
                    <div className="p-3 rounded-xl bg-primary/10 text-primary">
                      <Building2 className="w-6 h-6" />
                    </div>
                    <Badge variant="secondary" className="bg-white/5 text-muted-foreground border-none text-[10px] uppercase tracking-widest">
                      {client.industry}
                    </Badge>
                  </div>
                  <h3 className="text-xl font-headline font-bold text-white mb-1 group-hover:text-primary transition-colors">{client.name}</h3>
                  <div className="space-y-3 mt-4">
                    <div className="flex items-center gap-3 text-sm text-muted-foreground">
                      <User className="w-4 h-4 text-primary/60" />
                      {client.contactPerson}
                    </div>
                    <div className="flex items-center gap-3 text-sm text-muted-foreground">
                      <Mail className="w-4 h-4 text-primary/60" />
                      {client.email}
                    </div>
                  </div>
                  <div className="mt-6 pt-6 border-t border-white/5 flex items-center justify-between">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Member since {new Date(client.createdAt).getFullYear()}</span>
                    <ArrowRight className="w-4 h-4 text-primary opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all" />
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
