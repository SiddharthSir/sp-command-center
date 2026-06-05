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
  Filter
} from 'lucide-react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const modules = ['Finance', 'Logistics', 'Production', 'Service', 'Administration', 'HR'];

export default function KnowledgePage() {
  const [activeModule, setActiveModule] = useState<string | null>(null);

  const mockKnowledge = [
    {
      id: 'k1',
      module: 'Finance',
      problem: 'Exchange rate difference on AP Invoice reconciliation.',
      solution: 'Ensure the reconciliation date matches the invoice date to avoid automatic gain/loss entries.',
      sqlQuery: 'SELECT * FROM OINV T0 WHERE T0.DocStatus = \'O\' AND T0.DocTotal <> T0.PaidToDate',
      tags: ['Reconciliation', 'FX', 'AP'],
      createdAt: '2024-04-12'
    },
    {
      id: 'k2',
      module: 'Logistics',
      problem: 'Serial number allocation during Pick and Pack.',
      solution: 'Enable "Auto Allocation on Release" in Document Settings for Pick Lists.',
      sqlQuery: 'UPDATE OBTN SET Status = 1 WHERE ItemCode = \'ITM001\'',
      tags: ['Pick & Pack', 'Serial Numbers', 'WMS'],
      createdAt: '2024-03-28'
    }
  ];

  return (
    <AppLayout>
      <div className="space-y-8 animate-in-fade">
        <header className="flex flex-col gap-1">
          <h2 className="text-3xl font-headline font-bold tracking-tight text-white flex items-center gap-3">
            <Database className="w-8 h-8 text-primary" />
            Knowledge Vault
          </h2>
          <p className="text-muted-foreground">Optimized SAP Business One problem-solution mapping.</p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Filters */}
          <div className="lg:col-span-1 space-y-6">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input className="bg-white/5 border-white/10 pl-10" placeholder="Search knowledge..." />
            </div>

            <div className="space-y-2">
              <h3 className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-3 flex items-center gap-2">
                <Layers className="w-3 h-3" /> SAP Modules
              </h3>
              <div className="flex flex-col gap-1">
                <button 
                  onClick={() => setActiveModule(null)}
                  className={cn(
                    "flex items-center justify-between px-3 py-2 rounded-md text-sm transition-colors",
                    activeModule === null ? "bg-primary/20 text-primary font-bold" : "text-muted-foreground hover:bg-white/5"
                  )}
                >
                  All Modules <ChevronRight className="w-3 h-3" />
                </button>
                {modules.map(mod => (
                  <button 
                    key={mod}
                    onClick={() => setActiveModule(mod)}
                    className={cn(
                      "flex items-center justify-between px-3 py-2 rounded-md text-sm transition-colors",
                      activeModule === mod ? "bg-primary/20 text-primary font-bold" : "text-muted-foreground hover:bg-white/5"
                    )}
                  >
                    {mod} <ChevronRight className="w-3 h-3" />
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Entries Grid */}
          <div className="lg:col-span-3 space-y-4">
            {mockKnowledge.map(entry => (
              <Card key={entry.id} className="glass-card border-none hover:bg-card/80 transition-all duration-300">
                <CardHeader className="flex flex-row items-start justify-between">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 mb-2">
                      <Badge className="bg-primary/10 text-primary border-primary/20 text-[10px] uppercase">{entry.module}</Badge>
                      <span className="text-[10px] text-muted-foreground flex items-center gap-1">
                        <Calendar className="w-3 h-3" /> {entry.createdAt}
                      </span>
                    </div>
                    <CardTitle className="text-lg font-headline font-bold text-white">{entry.problem}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div>
                    <h4 className="text-[10px] font-bold uppercase text-muted-foreground tracking-widest mb-2">Solution</h4>
                    <p className="text-sm text-white/90 leading-relaxed">{entry.solution}</p>
                  </div>
                  
                  {entry.sqlQuery && (
                    <div className="rounded-lg bg-black/40 border border-white/5 overflow-hidden">
                      <div className="bg-white/5 px-4 py-2 flex items-center justify-between">
                        <span className="text-[10px] font-bold text-muted-foreground uppercase flex items-center gap-2">
                          <Terminal className="w-3 h-3" /> SQL Snippet
                        </span>
                        <Button variant="ghost" size="sm" className="h-6 text-[10px] hover:bg-primary/20 hover:text-primary transition-colors">COPY</Button>
                      </div>
                      <pre className="p-4 overflow-x-auto">
                        <code className="text-xs text-emerald-400 font-code">{entry.sqlQuery}</code>
                      </pre>
                    </div>
                  )}

                  <div className="flex items-center gap-2 pt-2">
                    <Tags className="w-3 h-3 text-muted-foreground" />
                    {entry.tags.map(tag => (
                      <Badge key={tag} variant="secondary" className="bg-white/5 text-muted-foreground text-[10px] border-none">#{tag}</Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </AppLayout>
  );
}

function cn(...inputs: any[]) {
  return inputs.filter(Boolean).join(' ');
}
