"use client";

import React from 'react';
import { AppLayout } from '@/components/layout/app-layout';
import { useStore } from '@/lib/store-context';
import { 
  Users, 
  Briefcase, 
  CheckCircle2, 
  Clock, 
  AlertCircle,
  Activity,
  ArrowUpRight,
  TrendingUp
} from 'lucide-react';
import { cn } from '@/lib/utils';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function DashboardPage() {
  const { clients, projects, tasks } = useStore();

  const openTasks = tasks.filter(t => t.status !== 'Completed').length;
  const completedTasks = tasks.filter(t => t.status === 'Completed').length;
  const inProgressTasks = tasks.filter(t => ['Analysis', 'Development', 'Assigned To Technical'].includes(t.status)).length;
  const deliveredTasks = tasks.filter(t => t.status === 'Delivered').length;

  const kpis = [
    { label: 'Total Clients', value: clients.length, icon: Users, color: 'text-blue-400', bg: 'bg-blue-400/10' },
    { label: 'Active Projects', value: projects.length, icon: Briefcase, color: 'text-purple-400', bg: 'bg-purple-400/10' },
    { label: 'Open Tasks', value: openTasks, icon: Clock, color: 'text-amber-400', bg: 'bg-amber-400/10' },
    { label: 'Delivered', value: deliveredTasks, icon: CheckCircle2, color: 'text-emerald-400', bg: 'bg-emerald-400/10' },
  ];

  return (
    <AppLayout>
      <div className="space-y-8 animate-in-fade">
        <header className="flex flex-col gap-1">
          <h2 className="text-3xl font-headline font-bold tracking-tight text-white flex items-center gap-3">
            Command Dashboard
            <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-primary/20 text-primary uppercase tracking-tighter">Live</span>
          </h2>
          <p className="text-muted-foreground">Strategic overview of your SAP consulting landscape.</p>
        </header>

        {/* KPI Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {kpis.map((kpi) => (
            <Card key={kpi.label} className="glass-card border-none hover:bg-card/80 transition-all duration-300">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className={cn("p-2.5 rounded-lg", kpi.bg)}>
                    <kpi.icon className={cn("w-5 h-5", kpi.color)} />
                  </div>
                  <div className="flex items-center gap-1 text-[10px] font-bold text-emerald-400 bg-emerald-400/10 px-1.5 py-0.5 rounded">
                    <TrendingUp className="w-3 h-3" /> +12%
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

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Chart Area */}
          <Card className="lg:col-span-2 glass-card border-none">
            <CardHeader>
              <CardTitle className="text-lg font-headline font-semibold text-white">Project Health Overview</CardTitle>
              <CardDescription>Visualizing project statuses and task distribution.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[300px] flex items-end gap-2 pb-4">
                {[45, 78, 56, 92, 64, 88, 72].map((height, i) => (
                  <div key={i} className="flex-1 flex flex-col items-center gap-2">
                    <div 
                      className="w-full bg-gradient-to-t from-primary/40 to-primary rounded-t-sm transition-all duration-1000"
                      style={{ height: `${height}%` }}
                    />
                    <span className="text-[10px] text-muted-foreground uppercase">Day {i+1}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Activity Timeline */}
          <Card className="glass-card border-none">
            <CardHeader>
              <CardTitle className="text-lg font-headline font-semibold text-white">Recent Activity</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {[
                { type: 'Task', label: 'Migration fix delivered', time: '2h ago', icon: Activity, color: 'text-primary' },
                { type: 'Project', label: 'New Client: Tech Solutions', time: '5h ago', icon: Briefcase, color: 'text-accent' },
                { type: 'Task', label: 'Query optimization complete', time: '1d ago', icon: CheckCircle2, color: 'text-emerald-400' },
                { type: 'Document', label: 'Blueprint uploaded', time: '2d ago', icon: AlertCircle, color: 'text-amber-400' },
              ].map((activity, i) => (
                <div key={i} className="flex items-start gap-4 group cursor-default">
                  <div className={cn("mt-1 p-2 rounded-full bg-white/5 group-hover:bg-white/10 transition-colors", activity.color)}>
                    <activity.icon className="w-4 h-4" />
                  </div>
                  <div className="flex-1 space-y-0.5">
                    <p className="text-sm font-medium text-white">{activity.label}</p>
                    <div className="flex items-center justify-between">
                      <p className="text-[10px] text-muted-foreground uppercase tracking-widest">{activity.type}</p>
                      <p className="text-[10px] text-muted-foreground">{activity.time}</p>
                    </div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </AppLayout>
  );
}
