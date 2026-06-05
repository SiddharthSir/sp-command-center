"use client";

import React from 'react';
import { AppLayout } from '@/components/layout/app-layout';
import { useStore } from '@/lib/store-context';
import { 
  Users, 
  Briefcase, 
  CheckCircle2, 
  Clock, 
  Activity,
  Plus,
  ClipboardCheck,
  RotateCcw,
  Zap,
  TrendingUp,
  Target,
  FileText,
  ArrowRight,
  Download,
  Quote,
  LayoutGrid,
  Database,
  Search
} from 'lucide-react';
import { cn } from '@/lib/utils';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from 'next/link';

export default function DashboardPage() {
  const { clients, projects, tasks, documents, knowledge } = useStore();

  const activeProjects = projects.filter(p => p.status === 'Active').length;
  const openTasks = tasks.filter(t => !['Completed', 'Delivered'].includes(t.status)).length;
  const inProgressTasks = tasks.filter(t => ['Analysis', 'Assigned To Technical', 'Development'].includes(t.status)).length;
  const pendingReviews = tasks.filter(t => t.status === 'Client Review').length;
  const deliveredTasks = tasks.filter(t => t.status === 'Delivered').length;
  const reopenedTasks = tasks.filter(t => t.status === 'Reopened').length;
  const completedTasks = tasks.filter(t => t.status === 'Completed').length;

  const headerKpis = [
    { label: 'Active Clients', value: clients.length, icon: Users, color: 'text-blue-400' },
    { label: 'Active Projects', value: activeProjects, icon: Briefcase, color: 'text-primary' },
    { label: 'Knowledge Base', value: knowledge.length, icon: Database, color: 'text-emerald-400' },
    { label: 'Pending Reviews', value: pendingReviews, icon: ClipboardCheck, color: 'text-purple-400' },
  ];

  const secondaryKpis = [
    { label: 'In Progress', value: inProgressTasks, icon: Activity, color: 'text-primary', bg: 'bg-primary/10' },
    { label: 'Open Backlog', value: openTasks, icon: Clock, color: 'text-amber-400', bg: 'bg-amber-400/10' },
    { label: 'Delivered', value: deliveredTasks, icon: Target, color: 'text-emerald-400', bg: 'bg-emerald-400/10' },
    { label: 'Completed', value: completedTasks, icon: CheckCircle2, color: 'text-emerald-500', bg: 'bg-emerald-500/10' },
  ];

  return (
    <AppLayout>
      <div className="space-y-10 animate-in-fade">
        {/* Personalized Welcome Section */}
        <header className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-primary/10 rounded-xl border border-primary/20">
                <LayoutGrid className="w-5 h-5 text-primary" />
              </div>
              <h2 className="text-4xl font-headline font-bold tracking-tight text-white">
                Welcome back, <span className="text-primary">Siddharth</span>
              </h2>
            </div>
            <div className="flex items-center gap-3 pl-1">
              <Quote className="w-4 h-4 text-primary/40 rotate-180" />
              <p className="text-muted-foreground italic text-sm font-medium">
                "Turning business requirements into enterprise solutions."
              </p>
            </div>
          </div>
          <div className="flex gap-4">
            <Link href="/clients">
              <Button className="bg-primary hover:bg-primary/90 text-white font-bold h-12 px-8 rounded-2xl shadow-[0_0_20px_rgba(59,130,246,0.2)]">
                <Plus className="w-5 h-5 mr-2" /> REGISTER CLIENT
              </Button>
            </Link>
          </div>
        </header>

        {/* Primary Command Hub Header */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {headerKpis.map((kpi) => (
            <div key={kpi.label} className="glass-card p-6 rounded-3xl flex flex-col gap-4 hover:bg-white/[0.05] transition-colors group">
              <div className="flex items-center justify-between">
                <div className={cn("p-2 rounded-lg bg-white/5", kpi.color)}>
                  <kpi.icon className="w-5 h-5" />
                </div>
                <TrendingUp className="w-4 h-4 text-white/10 group-hover:text-primary transition-colors" />
              </div>
              <div className="space-y-1">
                <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">{kpi.label}</p>
                <p className="text-4xl font-headline font-bold text-white tracking-tighter">{kpi.value}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Secondary KPI Cluster */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {secondaryKpis.map((kpi) => (
            <Card key={kpi.label} className="glass-card border-none hover:bg-white/[0.03] transition-all">
              <CardContent className="p-5 flex items-center gap-4">
                <div className={cn("p-2 rounded-xl", kpi.bg)}>
                  <kpi.icon className={cn("w-4 h-4", kpi.color)} />
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-tighter">{kpi.label}</span>
                  <span className="text-xl font-headline font-bold text-white">{kpi.value}</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {clients.length === 0 ? (
          <div className="flex flex-col items-center justify-center p-24 glass-card rounded-[2.5rem] text-center space-y-8 border-dashed border-white/5 relative overflow-hidden group">
            <div className="absolute inset-0 bg-primary/[0.02] -z-10 group-hover:bg-primary/[0.04] transition-colors" />
            <div className="relative">
              <div className="w-28 h-28 rounded-[2rem] bg-primary/5 flex items-center justify-center text-primary/30 border border-primary/10">
                <Target className="w-14 h-14 animate-pulse" />
              </div>
              <div className="absolute -inset-6 bg-primary/10 blur-3xl rounded-full -z-10 opacity-50" />
            </div>
            <div className="max-w-md space-y-4">
              <h3 className="text-3xl font-headline font-bold text-white">System Ready for Deployment</h3>
              <p className="text-muted-foreground leading-relaxed text-sm">
                Your tactical environment is optimized. Register your first SAP Business One client to initialize the project ecosystem and lifecycle tracking.
              </p>
            </div>
            <Link href="/clients">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-white font-bold h-14 px-10 rounded-2xl shadow-xl hover:scale-105 transition-all">
                START INITIAL REGISTRATION
              </Button>
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <Card className="lg:col-span-2 glass-card border-none rounded-[2rem] flex flex-col">
              <CardHeader className="p-8 pb-4 flex flex-row items-center justify-between">
                <CardTitle className="text-xs font-headline font-bold uppercase tracking-[0.2em] text-primary flex items-center gap-3">
                  <Database className="w-4 h-4" />
                  Recent Knowledge Assets
                </CardTitle>
                <Link href="/knowledge">
                  <Button variant="link" className="text-[10px] text-muted-foreground hover:text-primary font-bold uppercase tracking-widest p-0">View Repository</Button>
                </Link>
              </CardHeader>
              <CardContent className="p-8 pt-0 flex-1">
                {knowledge.length === 0 ? (
                   <div className="h-full min-h-[300px] flex flex-col items-center justify-center border border-dashed border-white/5 rounded-3xl bg-black/40 relative overflow-hidden group">
                    <Database className="w-12 h-12 text-white/5 mb-6 animate-pulse" />
                    <p className="text-[10px] text-muted-foreground uppercase tracking-widest font-bold">Repository awaiting technical contributions</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {knowledge.slice(0, 4).map(article => (
                      <div key={article.id} className="p-5 rounded-2xl bg-white/5 border border-white/5 group hover:bg-primary/10 hover:border-primary/30 transition-all">
                        <div className="flex items-start justify-between mb-2">
                           <Badge className="bg-primary/10 text-primary border-none text-[8px] uppercase font-bold tracking-widest">{article.module}</Badge>
                           <span className="text-[9px] text-muted-foreground font-bold uppercase tracking-tighter">{article.createdAt.split('T')[0]}</span>
                        </div>
                        <h4 className="text-sm font-bold text-white group-hover:text-primary transition-colors mb-2">{article.title}</h4>
                        <p className="text-[11px] text-muted-foreground line-clamp-1 italic">{article.problem}</p>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>

            <Card className="glass-card border-none rounded-[2rem]">
              <CardHeader className="p-8 flex items-center justify-between">
                <CardTitle className="text-xs font-headline font-bold uppercase tracking-[0.2em] text-accent flex items-center gap-3">
                  <FileText className="w-4 h-4" />
                  Latest Digital Assets
                </CardTitle>
                <Link href="/documents">
                  <Button variant="link" className="text-[10px] text-accent font-bold uppercase tracking-widest h-auto p-0 hover:no-underline hover:text-white transition-colors">Vault</Button>
                </Link>
              </CardHeader>
              <CardContent className="p-8 pt-0 space-y-4">
                {documents.length === 0 ? (
                  <div className="flex flex-col items-center justify-center h-[300px] text-center p-8 bg-black/20 rounded-3xl border border-white/5">
                    <p className="text-[10px] text-muted-foreground uppercase tracking-widest font-bold opacity-30">No active signals</p>
                  </div>
                ) : (
                  documents.slice(0, 6).map(doc => (
                    <div key={doc.id} className="flex items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/5 group hover:bg-primary/10 hover:border-primary/30 transition-all cursor-pointer">
                      <div className="flex items-center gap-4">
                        <div className="p-2.5 rounded-xl bg-accent/10 text-accent group-hover:bg-accent group-hover:text-white transition-all">
                          <FileText className="w-4 h-4" />
                        </div>
                        <div className="flex flex-col">
                          <span className="text-sm font-bold text-white truncate max-w-[140px] group-hover:text-primary transition-colors">{doc.name}</span>
                          <span className="text-[10px] text-muted-foreground font-bold uppercase tracking-tighter">{doc.uploadDate.split('T')[0]}</span>
                        </div>
                      </div>
                      <Button variant="ghost" size="icon" className="h-9 w-9 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" onClick={() => window.open(doc.url)}>
                        <Download className="w-4 h-4" />
                      </Button>
                    </div>
                  ))
                )}
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </AppLayout>
  );
}
