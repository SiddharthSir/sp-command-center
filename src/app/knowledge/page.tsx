
"use client";

import React from 'react';
import { AppLayout } from '@/components/layout/app-layout';
import { 
  Database, 
  ChevronRight,
  BookOpen,
  PieChart,
  Wallet,
  ShoppingCart,
  Package,
  Factory,
  Wrench,
  ShieldCheck
} from 'lucide-react';
import Link from 'next/link';
import { KnowledgeCreateDialog } from '@/components/knowledge/knowledge-create-dialog';
import { useStore } from '@/lib/store-context';

const modules = [
  { name: 'Finance', icon: Wallet, color: 'text-blue-400', bg: 'bg-blue-400/10', description: 'General Ledger, Banking, and Financial Reports.' },
  { name: 'Sales', icon: PieChart, color: 'text-emerald-400', bg: 'bg-emerald-400/10', description: 'A/R Invoices, Orders, and CRM workflows.' },
  { name: 'Purchasing', icon: ShoppingCart, color: 'text-amber-400', bg: 'bg-amber-400/10', description: 'A/P Invoices, Purchase Orders, and Landed Costs.' },
  { name: 'Inventory', icon: Package, color: 'text-purple-400', bg: 'bg-purple-400/10', description: 'Item Master Data, Warehouse Management, and Price Lists.' },
  { name: 'Production', icon: Factory, color: 'text-orange-400', bg: 'bg-orange-400/10', description: 'BOMs, Production Orders, and Resources.' },
  { name: 'Service', icon: Wrench, color: 'text-pink-400', bg: 'bg-pink-400/10', description: 'Service Calls, Contracts, and Equipment Cards.' },
  { name: 'Administration', icon: ShieldCheck, color: 'text-primary', bg: 'bg-primary/10', description: 'Setup, Authorization, and System Initialization.' },
];

export default function KnowledgePage() {
  const { knowledge } = useStore();

  return (
    <AppLayout>
      <div className="space-y-10 animate-in-fade">
        <header className="flex items-center justify-between">
          <div className="space-y-1">
            <h2 className="text-4xl font-headline font-bold tracking-tight text-white flex items-center gap-4">
              <div className="p-3 bg-primary/10 rounded-2xl">
                 <Database className="w-8 h-8 text-primary" />
              </div>
              Knowledge Vault
            </h2>
            <p className="text-muted-foreground font-medium">Strategic SAP Business One architecture and solution repository.</p>
          </div>
          <KnowledgeCreateDialog />
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {modules.map((mod) => {
            const count = knowledge.filter(k => k.module === mod.name).length;
            return (
              <Link key={mod.name} href={`/knowledge/${mod.name}`}>
                <div className="glass-card p-8 rounded-[2.5rem] border-none hover:bg-white/10 transition-all group flex flex-col h-full cursor-pointer relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 blur-3xl rounded-full -translate-y-1/2 translate-x-1/2 group-hover:bg-primary/10 transition-colors" />
                  
                  <div className="flex items-start justify-between mb-8">
                    <div className={cn("p-4 rounded-2xl shadow-lg transition-transform group-hover:scale-110", mod.bg, mod.color)}>
                      <mod.icon className="w-8 h-8" />
                    </div>
                    <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest bg-white/5 px-4 py-1.5 rounded-full">
                      {count} {count === 1 ? 'Entry' : 'Entries'}
                    </span>
                  </div>

                  <h3 className="text-2xl font-headline font-bold text-white mb-2 group-hover:text-primary transition-colors tracking-tight">{mod.name}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-8 flex-1">
                    {mod.description}
                  </p>

                  <div className="pt-6 border-t border-white/5 flex items-center justify-between">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-primary">Explore Directory</span>
                    <ChevronRight className="w-4 h-4 text-primary group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        {knowledge.length === 0 && (
          <div className="flex flex-col items-center justify-center p-20 glass-card rounded-[3rem] text-center space-y-6 border-dashed border-white/10">
            <div className="w-20 h-20 rounded-full bg-white/5 flex items-center justify-center text-primary/40 border border-white/5">
              <BookOpen className="w-10 h-10" />
            </div>
            <div className="max-w-md space-y-2">
              <h3 className="text-2xl font-headline font-bold text-white">Neural Repository Empty</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Initialize your consultant capital by committing technical solutions, SQL snippets, and architecture findings to the modules above.
              </p>
            </div>
          </div>
        )}
      </div>
    </AppLayout>
  );
}

import { cn } from '@/lib/utils';
