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
  Zap,
  TrendingUp,
  Target,
  FileText,
  ArrowRight,
  Download,
  Quote,
  LayoutGrid,
  Database,
  Search,
  AlertCircle,
  Calendar,
  History,
  Terminal,
  ChevronRight
} from 'lucide-react';
import { cn } from '@/lib/utils';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Link from 'next/link';

export default function DashboardPage() {
  const { clients, projects, tasks, documents, knowledge } = useStore();

  const activeProjects = projects.filter(p => p.status === 'Active').length;
  const openTasks = tasks.filter(t => !['Completed', 'Delivered'].includes(t.status));
  const pendingReviews = tasks.filter(t => t.status === 'Client Review');
  const urgentTasks = tasks.filter(t => t.priority === 'Urgent' && t.status !== 'Completed').slice(0, 3);
  const recentKnowledge = knowledge.slice(0, 3);
  const recentDocs = documents.slice(0, 5);

  const headerKpis = [
    { label: 'Active Clients', value: clients.length, icon: Users, color: 'text-blue-400', bg: 'bg-blue-400/10' },
    { label: 'Active Projects', value: activeProjects, icon: Briefcase, color: 'text-primary', bg: 'bg-primary/10' },
    { label: 'Knowledge Base', value: knowledge.length, icon: Database, color: 'text-emerald-400', bg: 'bg-emerald-400/10' },
    { label: 'Pending Reviews', value: pendingReviews.length, icon: ClipboardCheck, color: 'text-purple-400', bg: 'bg-purple-400/10' },
  ];

  return (
    <AppLayout>
      <div className="space-y-10 animate-in-fade">
        {/* Personalized Welcome Section */}
        <header className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-primary/10 rounded-2xl border border-primary/20 shadow-[0_0_20px_rgba(59,130,246,0.1)]">
                <Terminal className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h2 className="text-4xl font-headline font-bold tracking-tight text-white">
                  Welcome back, <span className="text-primary">Siddharth</span>
                </h2>
                <div className="flex items-center gap-3 mt-1 text-muted-foreground/60">
                   <Quote className="w-3 h-3 rotate-180" />
                   <p className="italic text-xs font-medium tracking-wide">
                     "Turning business requirements into enterprise solutions."
                   </p>
                </div>
              </div>
            </div>
          </div>
          <div className="flex gap-4">
            <Link href="/clients">
              <Button className="bg-primary hover:bg-primary/90 text-white font-bold h-12 px-8 rounded-2xl shadow-[0_4px_20px_rgba(59,130,246,0.3)] hover:scale-[1.02] transition-all">
                <Plus className="w-5 h-5 mr-2" /> REGISTER CLIENT
              </Button>
            </Link>
          </div>
        </header>

        {/* Primary Command Hub Header */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {headerKpis.map((kpi) => (
            <div key={kpi.label} className="glass-card p-6 rounded-[2rem] flex flex-col gap-4 hover-glow group relative overflow-hidden">
              <div className="absolute -right-4 -top-4 w-24 h-24 bg-white/5 rounded-full blur-2xl group-hover:bg-primary/10 transition-colors" />
              <div className="flex items-center justify-between">
                <div className={cn("p-2.5 rounded-xl", kpi.bg, kpi.color)}>
                  <kpi.icon className="w-5 h-5" />
                </div>
                <Badge variant="outline" className="text-[8px] uppercase border-white/5 opacity-50 font-bold">Live Feed</Badge>
              </div>
              <div className="space-y-1">
                <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">{kpi.label}</p>
                <div className="flex items-baseline gap-2">
                  <p className="text-4xl font-headline font-bold text-white tracking-tighter">{kpi.value}</p>
                  <span className="text-[10px] text-emerald-400 font-bold">+12%</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Intelligence Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Main Action Hub */}
          <div className="lg:col-span-2 space-y-8">
            
            {/* Attention Required */}
            <Card className="glass-card border-none rounded-[2rem] overflow-hidden">
               <div className="h-1 w-full bg-gradient-to-r from-red-500/50 via-primary/50 to-emerald-500/50" />
              <CardHeader className="p-8 pb-4 flex flex-row items-center justify-between">
                <CardTitle className="text-xs font-bold uppercase tracking-[0.2em] text-primary flex items-center gap-3">
                  <AlertCircle className="w-4 h-4 text-red-400" />
                  Tactical Attention Required
                </CardTitle>
                <Link href="/tasks">
                   <Button variant="ghost" className="text-[9px] font-bold uppercase tracking-widest text-muted-foreground hover:text-white">Full Backlog</Button>
                </Link>
              </CardHeader>
              <CardContent className="p-8 pt-0">
                {urgentTasks.length === 0 ? (
                  <div className="h-40 flex flex-col items-center justify-center border border-dashed border-white/5 rounded-3xl bg-black/20">
                    <CheckCircle2 className="w-8 h-8 text-emerald-500/20 mb-3" />
                    <p className="text-[10px] text-muted-foreground uppercase tracking-widest font-bold">All high-priority signals clear</p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {urgentTasks.map(task => (
                      <Link key={task.id} href={`/tasks/${task.id}`}>
                        <div className="flex items-center justify-between p-4 rounded-2xl bg-white/[0.03] border border-white/5 hover:bg-white/5 hover:border-red-500/30 transition-all group">
                          <div className="flex items-center gap-4">
                            <div className="p-2 rounded-lg bg-red-500/10 text-red-500 group-hover:scale-110 transition-transform">
                              <Zap className="w-4 h-4" />
                            </div>
                            <div className="flex flex-col">
                              <span className="text-sm font-bold text-white group-hover:text-red-400 transition-colors">{task.title}</span>
                              <span className="text-[10px] text-muted-foreground uppercase tracking-tighter font-bold">Due {task.dueDate} • {task.status}</span>
                            </div>
                          </div>
                          <ChevronRight className="w-4 h-4 text-muted-foreground/30 group-hover:text-red-400 transition-colors" />
                        </div>
                      </Link>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Knowledge Repository Highlights */}
            <Card className="glass-card border-none rounded-[2rem]">
              <CardHeader className="p-8 pb-4 flex flex-row items-center justify-between">
                <CardTitle className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-400 flex items-center gap-3">
                  <Database className="w-4 h-4" />
                  Strategic Intelligence Vault
                </CardTitle>
                <Link href="/knowledge">
                   <Button variant="ghost" className="text-[9px] font-bold uppercase tracking-widest text-muted-foreground hover:text-white">Explore All</Button>
                </Link>
              </CardHeader>
              <CardContent className="p-8 pt-0">
                {recentKnowledge.length === 0 ? (
                   <div className="h-40 flex flex-col items-center justify-center border border-dashed border-white/5 rounded-3xl bg-black/20">
                    <p className="text-[10px] text-muted-foreground uppercase tracking-widest font-bold opacity-30">No intelligence articles committed</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {recentKnowledge.map(item => (
                      <div key={item.id} className="p-4 rounded-2xl bg-white/[0.03] border border-white/5 hover:bg-emerald-500/5 hover:border-emerald-500/30 transition-all group cursor-pointer">
                        <Badge className="bg-emerald-500/10 text-emerald-400 text-[8px] mb-3 uppercase font-bold tracking-widest border-none">
                          {item.module}
                        </Badge>
                        <h4 className="text-xs font-bold text-white mb-2 line-clamp-2 group-hover:text-emerald-400">{item.title}</h4>
                        <div className="flex items-center gap-2 text-[9px] text-muted-foreground font-bold uppercase">
                          <History className="w-3 h-3" /> {item.createdAt.split('T')[0]}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Side Panels */}
          <div className="space-y-8">
            
            {/* Digital Assets Hub */}
            <Card className="glass-card border-none rounded-[2rem]">
              <CardHeader className="p-8 pb-2">
                <CardTitle className="text-xs font-bold uppercase tracking-[0.2em] text-accent flex items-center gap-3">
                  <FileText className="w-4 h-4" />
                  Technical Evidence
                </CardTitle>
              </CardHeader>
              <CardContent className="p-8 pt-4 space-y-4">
                {recentDocs.length === 0 ? (
                  <div className="h-[300px] flex flex-col items-center justify-center bg-black/20 rounded-3xl border border-white/5">
                    <FileText className="w-10 h-10 text-white/5 mb-4" />
                    <p className="text-[10px] text-muted-foreground uppercase tracking-widest font-bold opacity-30 text-center">No assets committed to vault</p>
                  </div>
                ) : (
                  <div className="space-y-2">
                    {recentDocs.map(doc => (
                      <div key={doc.id} className="flex items-center justify-between p-3 rounded-xl bg-white/[0.03] border border-white/5 hover:bg-accent/5 hover:border-accent/30 transition-all group cursor-pointer">
                        <div className="flex items-center gap-3 overflow-hidden">
                          <div className="p-2 rounded-lg bg-accent/10 text-accent group-hover:bg-accent group-hover:text-white transition-all">
                            <FileText className="w-3 h-3" />
                          </div>
                          <div className="flex flex-col overflow-hidden">
                            <span className="text-xs font-bold text-white truncate">{doc.name}</span>
                            <span className="text-[9px] text-muted-foreground font-bold uppercase tracking-widest">{doc.uploadDate.split('T')[0]}</span>
                          </div>
                        </div>
                        <Download className="w-3 h-3 text-muted-foreground group-hover:text-white opacity-0 group-hover:opacity-100 transition-all" />
                      </div>
                    ))}
                  </div>
                )}
                <Link href="/documents" className="block w-full">
                   <Button variant="outline" className="w-full h-12 rounded-xl border-white/5 bg-white/5 text-[10px] font-bold uppercase tracking-widest hover:bg-accent hover:text-white transition-all">
                     Open Command Vault
                   </Button>
                </Link>
              </CardContent>
            </Card>

            {/* Upcoming Milestones */}
            <Card className="glass-card border-none rounded-[2rem] bg-accent/5">
              <CardHeader className="p-8 pb-2">
                <CardTitle className="text-xs font-bold uppercase tracking-[0.2em] text-white/40 flex items-center gap-3">
                  <Calendar className="w-4 h-4" />
                  Upcoming Deadlines
                </CardTitle>
              </CardHeader>
              <CardContent className="p-8 pt-4 space-y-4">
                 {openTasks.length === 0 ? (
                   <p className="text-xs text-muted-foreground italic">No active tactical deadlines detected.</p>
                 ) : (
                   openTasks.slice(0, 3).map(task => (
                    <div key={task.id} className="flex flex-col gap-1.5 pb-3 border-b border-white/5 last:border-0">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-white/90">{task.title}</span>
                        <Badge variant="outline" className="text-[8px] bg-white/5 border-white/5">{task.dueDate}</Badge>
                      </div>
                      <span className="text-[10px] text-muted-foreground uppercase font-medium">{projects.find(p => p.id === task.projectId)?.name}</span>
                    </div>
                   ))
                 )}
              </CardContent>
            </Card>

          </div>
        </div>
      </div>
    </AppLayout>
  );
}
