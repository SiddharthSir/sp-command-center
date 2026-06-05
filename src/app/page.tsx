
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
  ArrowRight,
  ClipboardCheck,
  RotateCcw,
  Zap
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
  const { clients, projects, tasks } = useStore();

  const openTasks = tasks.filter(t => t.status !== 'Completed').length;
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
          <h2 className="text-3xl font-headline font-bold tracking-tight text-white flex items-center gap-3">
            Strategic Dashboard
            <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-primary/20 text-primary uppercase tracking-tighter border border-primary/20">Active Session</span>
          </h2>
          <p className="text-muted-foreground">Neural overview of your SAP Business One consulting ecosystem.</p>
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
                  <p className="text-sm font-medium text-muted-foreground">{kpi.label}</p>
                  <p className="text-3xl font-headline font-bold text-white tracking-tight">{kpi.value}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {isEmpty ? (
          <div className="flex flex-col items-center justify-center p-20 glass-card rounded-2xl text-center space-y-6">
            <div className="w-20 h-20 rounded-full bg-white/5 flex items-center justify-center text-primary shadow-[0_0_30px_rgba(46,98,255,0.1)]">
              <Zap className="w-10 h-10" />
            </div>
            <div className="max-w-md space-y-2">
              <h3 className="text-2xl font-headline font-bold text-white">Initialize Your Workspace</h3>
              <p className="text-muted-foreground leading-relaxed">
                Your command center is ready. Start by registering your first client to begin tracking projects and technical lifecycles.
              </p>
            </div>
            <Link href="/clients">
              <Button className="bg-primary hover:bg-primary/90 text-white font-bold h-12 px-8 rounded-xl flex items-center gap-2">
                <Plus className="w-5 h-5" />
                CREATE FIRST CLIENT
              </Button>
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <Card className="lg:col-span-2 glass-card border-none">
              <CardHeader>
                <CardTitle className="text-lg font-headline font-semibold text-white">Operational Velocity</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-[300px] flex items-center justify-center border border-dashed border-white/10 rounded-xl">
                  <p className="text-xs text-muted-foreground uppercase tracking-widest font-bold">Analytics data will populate as tasks advance</p>
                </div>
              </CardContent>
            </Card>

            <Card className="glass-card border-none">
              <CardHeader>
                <CardTitle className="text-lg font-headline font-semibold text-white">Recent Signals</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col items-center justify-center h-[300px] text-center p-6">
                <Clock className="w-8 h-8 text-muted-foreground/30 mb-4" />
                <p className="text-xs text-muted-foreground uppercase tracking-widest font-bold">No activity history detected</p>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </AppLayout>
  );
}
