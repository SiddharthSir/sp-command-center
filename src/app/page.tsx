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
  Download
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
  const { clients, projects, tasks, documents } = useStore();

  const openTasks = tasks.filter(t => !['Completed', 'Delivered'].includes(t.status)).length;
  const inProgressTasks = tasks.filter(t => ['Analysis', 'Assigned To Technical', 'Development'].includes(t.status)).length;
  const deliveredTasks = tasks.filter(t => t.status === 'Delivered').length;
  const reopenedTasks = tasks.filter(t => t.status === 'Reopened').length;
  const completedTasks = tasks.filter(t => t.status === 'Completed').length;

  const kpis = [
    { label: 'Total Clients', value: clients.length, icon: Users, color: 'text-blue-400', bg: 'bg-blue-400/10' },
    { label: 'Total Projects', value: projects.length, icon: Briefcase, color: 'text-purple-400', bg: 'bg-purple-400/10' },
    { label: 'Open Tasks', value: openTasks, icon: Clock, color: 'text-amber-400', bg: 'bg-amber-400/10' },
    { label: 'In Progress', value: inProgressTasks, icon: Activity, color: 'text-primary', bg: 'bg-primary/10' },
    { label: 'Delivered', value: deliveredTasks, icon: ClipboardCheck, color: 'text-emerald-400', bg: 'bg-emerald-400/10' },
    { label: 'Reopened', value: reopenedTasks, icon: RotateCcw, color: 'text-red-400', bg: 'bg-red-400/10' },
    { label: 'Completed', value: completedTasks, icon: CheckCircle2, color: 'text-emerald-500', bg: 'bg-emerald-500/10' },
  ];

  const isEmpty = clients.length === 0;

  return (
    <AppLayout>
      <div className="space-y-8 animate-in-fade">
        <header className="flex flex-col gap-1">
          <div className="flex items-center gap-3 mb-1">
            <div className="p-2 bg-primary/20 rounded-lg">
              <Zap className="w-5 h-5 text-primary" />
            </div>
            <h2 className="text-3xl font-headline font-bold tracking-tight text-white flex items-center gap-3">
              Consultant Command Center
            </h2>
          </div>
          <p className="text-muted-foreground ml-12 italic">Precision monitoring for SAP Business One implementations.</p>
        </header>

        {/* KPI Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {kpis.map((kpi) => (
            <Card key={kpi.label} className="glass-card border-none hover:bg-card/80 transition-all duration-300">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className={cn("p-2.5 rounded-lg", kpi.bg)}>
                    <kpi.icon className={cn("w-5 h-5", kpi.color)} />
                  </div>
                </div>
                <div className="space-y-1">
                  <p className="text-sm font-medium text-muted-foreground uppercase tracking-widest text-[10px]">{kpi.label}</p>
                  <p className="text-3xl font-headline font-bold text-white tracking-tight">{kpi.value}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {isEmpty ? (
          <div className="flex flex-col items-center justify-center p-20 glass-card rounded-2xl text-center space-y-8 border-dashed border-white/10">
            <div className="relative">
              <div className="w-24 h-24 rounded-full bg-primary/5 flex items-center justify-center text-primary/40">
                <Target className="w-12 h-12 animate-pulse" />
              </div>
              <div className="absolute -inset-4 bg-primary/5 blur-2xl rounded-full -z-10" />
            </div>
            <div className="max-w-md space-y-3">
              <h3 className="text-2xl font-headline font-bold text-white">Workspace Initialized</h3>
              <p className="text-muted-foreground leading-relaxed">
                Your tactical environment is ready. Start by registering your first client to begin tracking projects and technical lifecycles.
              </p>
            </div>
            <Link href="/clients">
              <Button className="bg-primary hover:bg-primary/90 text-white font-bold h-12 px-8 rounded-xl shadow-[0_0_20px_rgba(46,98,255,0.2)]">
                <Plus className="w-5 h-5 mr-2" />
                REGISTER NEW CLIENT
              </Button>
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <Card className="lg:col-span-2 glass-card border-none">
              <CardHeader>
                <CardTitle className="text-sm font-headline font-bold uppercase tracking-widest text-white/70 flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-primary" />
                  Operational Velocity
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-[300px] flex flex-col items-center justify-center border border-dashed border-white/5 rounded-xl bg-black/20">
                  <Activity className="w-10 h-10 text-white/5 mb-4" />
                  <p className="text-[10px] text-muted-foreground uppercase tracking-widest font-bold">Flow metrics will populate as tasks advance</p>
                </div>
              </CardContent>
            </Card>

            <Card className="glass-card border-none">
              <CardHeader className="flex items-center justify-between">
                <CardTitle className="text-sm font-headline font-bold uppercase tracking-widest text-white/70 flex items-center gap-2">
                  <FileText className="w-4 h-4 text-accent" />
                  Recent Assets
                </CardTitle>
                <Link href="/documents">
                  <Button variant="link" className="text-[10px] text-accent font-bold uppercase tracking-widest h-auto p-0">View All</Button>
                </Link>
              </CardHeader>
              <CardContent className="space-y-4">
                {documents.length === 0 ? (
                  <div className="flex flex-col items-center justify-center h-[250px] text-center p-6 bg-black/10 rounded-xl">
                    <p className="text-[10px] text-muted-foreground uppercase tracking-widest font-bold opacity-30">No active signals</p>
                  </div>
                ) : (
                  documents.slice(0, 5).map(doc => (
                    <div key={doc.id} className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/5 group hover:bg-white/10 transition-colors">
                      <div className="flex items-center gap-3">
                        <div className="p-2 rounded-lg bg-accent/10 text-accent">
                          <FileText className="w-4 h-4" />
                        </div>
                        <div className="flex flex-col">
                          <span className="text-xs font-bold text-white truncate max-w-[150px]">{doc.name}</span>
                          <span className="text-[10px] text-muted-foreground uppercase">{doc.uploadDate.split('T')[0]}</span>
                        </div>
                      </div>
                      <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" onClick={() => window.open(doc.url)}>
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
