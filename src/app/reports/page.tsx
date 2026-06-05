"use client";

import React from 'react';
import { AppLayout } from '@/components/layout/app-layout';
import { useStore } from '@/lib/store-context';
import { 
  BarChart3, 
  Download, 
  TrendingUp, 
  Users, 
  Briefcase, 
  CheckCircle2, 
  Database, 
  FileText,
  Clock,
  RotateCcw,
  ArrowUpRight,
  Calendar
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  LineChart, 
  Line, 
  Cell,
  PieChart,
  Pie
} from 'recharts';
import { cn } from '@/lib/utils';

export default function ReportsPage() {
  const { clients, projects, tasks, knowledge, documents } = useStore();

  // Analytics Calculations
  const completedTasks = tasks.filter(t => t.status === 'Completed');
  const reopenedTasks = tasks.filter(t => t.status === 'Reopened');
  
  const avgResolutionTime = completedTasks.length > 0
    ? completedTasks.reduce((acc, t) => {
        const start = new Date(t.createdAt).getTime();
        const end = new Date(t.completedAt || t.createdAt).getTime();
        return acc + (end - start);
      }, 0) / completedTasks.length / (1000 * 60 * 60 * 24)
    : 0;

  // Data for Charts
  const tasksByClient = clients.map(client => ({
    name: client.name,
    value: tasks.filter(t => projects.find(p => p.id === t.projectId)?.clientId === client.id).length
  })).filter(c => c.value > 0);

  const taskTrend = tasks.reduce((acc: any[], task) => {
    const month = new Date(task.createdAt).toLocaleString('default', { month: 'short' });
    const existing = acc.find(a => a.name === month);
    if (existing) {
      existing.total += 1;
      if (task.status === 'Completed') existing.completed += 1;
    } else {
      acc.push({ name: month, total: 1, completed: task.status === 'Completed' ? 1 : 0 });
    }
    return acc;
  }, []);

  const COLORS = ['#3b82f6', '#8b5cf6', '#10b981', '#f59e0b', '#ef4444'];

  const exportToCSV = (data: any[], fileName: string) => {
    if (data.length === 0) return;
    const headers = Object.keys(data[0]);
    const csvRows = [
      headers.join(','),
      ...data.map(row => headers.map(header => JSON.stringify(row[header] || '')).join(','))
    ];
    const blob = new Blob([csvRows.join('\n')], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.setAttribute('hidden', '');
    a.setAttribute('href', url);
    a.setAttribute('download', `${fileName}.csv`);
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  const kpis = [
    { label: 'Total Clients', value: clients.length, icon: Users, color: 'text-blue-400' },
    { label: 'Total Projects', value: projects.length, icon: Briefcase, color: 'text-primary' },
    { label: 'Total Backlog', value: tasks.length, icon: Clock, color: 'text-accent' },
    { label: 'Completed', value: completedTasks.length, icon: CheckCircle2, color: 'text-emerald-400' },
    { label: 'Reopened', value: reopenedTasks.length, icon: RotateCcw, color: 'text-red-400' },
    { label: 'Avg. Resolution', value: `${avgResolutionTime.toFixed(1)}d`, icon: TrendingUp, color: 'text-blue-400' },
  ];

  return (
    <AppLayout>
      <div className="space-y-10 animate-in-fade">
        <header className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-1">
            <h2 className="text-4xl font-headline font-bold tracking-tight text-white flex items-center gap-4">
              <div className="p-3 bg-primary/10 rounded-2xl">
                 <BarChart3 className="w-8 h-8 text-primary" />
              </div>
              Strategic Analytics & Reports
            </h2>
            <p className="text-muted-foreground font-medium">Automated intelligence extraction from your SAP ecosystem.</p>
          </div>
          
          <div className="flex flex-wrap gap-3">
             <Button 
                onClick={() => exportToCSV(tasks, 'sp_full_backlog')}
                className="bg-white/5 border border-white/10 hover:bg-white/10 text-xs font-bold uppercase tracking-widest h-12 rounded-xl"
             >
                <Download className="w-4 h-4 mr-2" /> Global Tasks Export
             </Button>
             <Button 
                onClick={() => exportToCSV(knowledge, 'sp_knowledge_vault')}
                className="bg-primary/20 border border-primary/20 hover:bg-primary/30 text-primary text-xs font-bold uppercase tracking-widest h-12 rounded-xl"
             >
                <Database className="w-4 h-4 mr-2" /> Knowledge Export
             </Button>
          </div>
        </header>

        {/* Intelligence KPIs */}
        <div className="grid grid-cols-2 lg:grid-cols-6 gap-4">
          {kpis.map((kpi) => (
            <div key={kpi.label} className="glass-card p-5 rounded-3xl flex flex-col gap-3 group relative overflow-hidden">
               <div className="absolute inset-0 bg-white/[0.01] group-hover:bg-primary/[0.03] transition-colors" />
               <kpi.icon className={cn("w-5 h-5", kpi.color)} />
               <div className="space-y-0.5">
                  <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">{kpi.label}</p>
                  <p className="text-2xl font-headline font-bold text-white tracking-tighter">{kpi.value}</p>
               </div>
            </div>
          ))}
        </div>

        {/* Visual Analytics */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
           
           {/* Task Volume Trend */}
           <Card className="glass-card border-none lg:col-span-2 rounded-[2.5rem]">
              <CardHeader className="p-8 pb-0">
                 <CardTitle className="text-sm font-bold uppercase tracking-[0.2em] text-primary flex items-center gap-3">
                   <TrendingUp className="w-4 h-4" /> Operational Velocity
                 </CardTitle>
              </CardHeader>
              <CardContent className="p-8 h-[400px]">
                 <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={taskTrend}>
                       <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" vertical={false} />
                       <XAxis 
                          dataKey="name" 
                          stroke="#ffffff30" 
                          fontSize={10} 
                          tickLine={false} 
                          axisLine={false}
                          dy={10}
                       />
                       <YAxis 
                          stroke="#ffffff30" 
                          fontSize={10} 
                          tickLine={false} 
                          axisLine={false} 
                       />
                       <Tooltip 
                          contentStyle={{ backgroundColor: '#0a0a0b', border: '1px solid #ffffff10', borderRadius: '12px' }}
                          itemStyle={{ fontSize: '10px', color: '#fff' }}
                       />
                       <Line 
                          type="monotone" 
                          dataKey="total" 
                          stroke="#3b82f6" 
                          strokeWidth={3} 
                          dot={{ fill: '#3b82f6', r: 4 }} 
                          activeDot={{ r: 6, strokeWidth: 0 }}
                          name="Total Tasks"
                       />
                       <Line 
                          type="monotone" 
                          dataKey="completed" 
                          stroke="#10b981" 
                          strokeWidth={3} 
                          dot={{ fill: '#10b981', r: 4 }} 
                          name="Completed"
                       />
                    </LineChart>
                 </ResponsiveContainer>
              </CardContent>
           </Card>

           {/* Client Distribution */}
           <Card className="glass-card border-none rounded-[2.5rem]">
              <CardHeader className="p-8 pb-0">
                 <CardTitle className="text-sm font-bold uppercase tracking-[0.2em] text-accent flex items-center gap-3">
                   <Users className="w-4 h-4" /> Client Ecosystem Balance
                 </CardTitle>
              </CardHeader>
              <CardContent className="p-8 h-[400px]">
                 <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                       <Pie
                          data={tasksByClient}
                          innerRadius={80}
                          outerRadius={120}
                          paddingAngle={8}
                          dataKey="value"
                       >
                          {tasksByClient.map((entry, index) => (
                             <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                          ))}
                       </Pie>
                       <Tooltip 
                          contentStyle={{ backgroundColor: '#0a0a0b', border: '1px solid #ffffff10', borderRadius: '12px' }}
                       />
                    </PieChart>
                 </ResponsiveContainer>
                 <div className="grid grid-cols-2 gap-2 mt-4">
                    {tasksByClient.map((c, i) => (
                       <div key={c.name} className="flex items-center gap-2">
                          <div className="w-2 h-2 rounded-full" style={{ backgroundColor: COLORS[i % COLORS.length] }} />
                          <span className="text-[10px] text-muted-foreground truncate uppercase font-bold tracking-tighter">{c.name}</span>
                       </div>
                    ))}
                 </div>
              </CardContent>
           </Card>

           {/* Export Hub & Ready Reports */}
           <Card className="glass-card border-none lg:col-span-3 rounded-[2.5rem] bg-accent/[0.02]">
              <CardHeader className="p-8">
                 <CardTitle className="text-sm font-bold uppercase tracking-[0.2em] text-white flex items-center gap-3">
                   <FileText className="w-4 h-4 text-accent" /> Ready Reports & Data Exports
                 </CardTitle>
              </CardHeader>
              <CardContent className="p-8 pt-0">
                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    {[
                       { title: 'Clients Registry', count: clients.length, data: clients, file: 'clients' },
                       { title: 'Project Portfolio', count: projects.length, data: projects, file: 'projects' },
                       { title: 'Technical Vault', count: documents.length, data: documents, file: 'documents' },
                       { title: 'Knowledge Base', count: knowledge.length, data: knowledge, file: 'knowledge' }
                    ].map(report => (
                       <div key={report.title} className="p-6 rounded-[2rem] bg-white/[0.03] border border-white/5 group hover:bg-accent/5 hover:border-accent/30 transition-all">
                          <div className="flex items-center justify-between mb-4">
                             <div className="p-3 bg-white/5 rounded-2xl group-hover:bg-accent/10 transition-colors">
                                <FileText className="w-5 h-5 text-muted-foreground group-hover:text-accent" />
                             </div>
                             <ArrowUpRight className="w-4 h-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-all" />
                          </div>
                          <h4 className="text-sm font-bold text-white mb-1">{report.title}</h4>
                          <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-widest mb-6">{report.count} Recorded Nodes</p>
                          <Button 
                             onClick={() => exportToCSV(report.data, `sp_${report.file}_report`)}
                             variant="ghost" 
                             className="w-full h-10 rounded-xl bg-white/5 hover:bg-accent hover:text-white text-[9px] font-bold uppercase tracking-widest"
                          >
                             Generate Report
                          </Button>
                       </div>
                    ))}
                 </div>
              </CardContent>
           </Card>
        </div>

        {/* Global Monthly Summary */}
        <div className="glass-card p-10 rounded-[3rem] border-none relative overflow-hidden group">
           <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 blur-[120px] -z-10" />
           <div className="flex flex-col md:flex-row items-center justify-between gap-8">
              <div className="space-y-4 max-w-xl text-center md:text-left">
                 <h3 className="text-3xl font-headline font-bold text-white tracking-tight">Executive Summary Report</h3>
                 <p className="text-sm text-muted-foreground leading-relaxed">
                   The Command Center is currently monitoring {tasks.length} tactical nodes across {projects.length} strategic missions. 
                   With an average resolution time of {avgResolutionTime.toFixed(1)} days, your technical velocity is optimized for enterprise delivery.
                 </p>
              </div>
              <Button size="lg" className="h-16 px-10 rounded-2xl bg-primary hover:bg-primary/90 text-white font-bold shadow-2xl">
                 <Calendar className="w-5 h-5 mr-3" /> MONTHLY CONSULTANT RECAP
              </Button>
           </div>
        </div>
      </div>
    </AppLayout>
  );
}
