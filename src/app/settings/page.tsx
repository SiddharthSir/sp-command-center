"use client";

import React, { useState, useEffect } from 'react';
import { AppLayout } from '@/components/layout/app-layout';
import { useStore } from '@/lib/store-context';
import { 
  Database, 
  Download, 
  Upload, 
  RefreshCw, 
  ShieldCheck, 
  History, 
  FileJson,
  AlertTriangle,
  Settings as SettingsIcon,
  Trash2,
  CheckCircle2,
  FileText,
  BarChart3
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';
import { 
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

export default function SettingsPage() {
  const { clients, projects, tasks, knowledge, documents, importData } = useStore();
  const { toast } = useToast();
  const [backupHistory, setBackupHistory] = useState<{ id: string; date: string; size: string }[]>([]);

  useEffect(() => {
    const history = localStorage.getItem('sp_backup_history');
    if (history) setBackupHistory(JSON.parse(history));
  }, []);

  const handleBackup = () => {
    const data = { clients, projects, tasks, knowledge, documents };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    link.href = url;
    link.download = `sp_command_center_backup_${timestamp}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    // Save to history
    const newBackup = {
      id: Math.random().toString(36).substr(2, 9),
      date: new Date().toLocaleString(),
      size: (blob.size / 1024).toFixed(2) + ' KB'
    };
    const updatedHistory = [newBackup, ...backupHistory].slice(0, 10);
    setBackupHistory(updatedHistory);
    localStorage.setItem('sp_backup_history', JSON.stringify(updatedHistory));

    toast({
      title: "Tactical Backup Initiated",
      description: "Full system snapshot has been exported successfully.",
    });
  };

  const handleRestore = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const content = e.target?.result as string;
        const data = JSON.parse(content);
        
        // Basic validation
        if (!data.clients || !data.projects || !data.tasks) {
          throw new Error("Invalid backup manifest structure.");
        }

        importData(data);
        toast({
          title: "Neural Re-sync Complete",
          description: "System has been restored to the selected snapshot.",
        });
      } catch (err: any) {
        toast({
          variant: "destructive",
          title: "Restoration Failed",
          description: err.message || "Failed to parse backup file.",
        });
      }
    };
    reader.readAsText(file);
  };

  const clearHistory = () => {
    setBackupHistory([]);
    localStorage.removeItem('sp_backup_history');
  };

  return (
    <AppLayout>
      <div className="space-y-10 animate-in-fade">
        <header className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-1">
            <h2 className="text-4xl font-headline font-bold tracking-tight text-white flex items-center gap-4">
              <div className="p-3 bg-primary/10 rounded-2xl">
                 <SettingsIcon className="w-8 h-8 text-primary" />
              </div>
              System Configuration
            </h2>
            <p className="text-muted-foreground font-medium">Manage infrastructure, data integrity, and recovery protocols.</p>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Control Panel */}
          <div className="lg:col-span-2 space-y-8">
            <Card className="glass-card border-none rounded-[2.5rem] overflow-hidden">
               <div className="h-1.5 w-full bg-gradient-to-r from-primary via-accent to-primary" />
               <CardHeader className="p-8">
                  <CardTitle className="text-xl font-bold text-white flex items-center gap-3">
                    <ShieldCheck className="w-6 h-6 text-primary" />
                    Data Sovereignty & Recovery
                  </CardTitle>
               </CardHeader>
               <CardContent className="p-8 pt-0 space-y-8">
                  <div className="p-6 rounded-3xl bg-primary/5 border border-primary/10 flex items-start gap-4">
                     <AlertTriangle className="w-6 h-6 text-primary mt-1 shrink-0" />
                     <div className="space-y-1">
                        <p className="text-sm font-bold text-white">Security Protocol</p>
                        <p className="text-xs text-muted-foreground leading-relaxed">
                          Restoring data will overwrite your current active environment. Ensure you have a current backup before performing a neural re-sync.
                        </p>
                     </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                     <div className="p-8 rounded-[2rem] bg-white/[0.03] border border-white/5 flex flex-col gap-6">
                        <div className="space-y-1">
                           <h4 className="text-lg font-bold text-white">Full System Export</h4>
                           <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-widest">Snapshot all tactical nodes</p>
                        </div>
                        <Button onClick={handleBackup} className="h-14 bg-primary hover:bg-primary/90 text-white font-bold rounded-2xl w-full">
                           <Download className="w-5 h-5 mr-2" /> GENERATE BACKUP
                        </Button>
                     </div>

                     <div className="p-8 rounded-[2rem] bg-white/[0.03] border border-white/5 flex flex-col gap-6">
                        <div className="space-y-1">
                           <h4 className="text-lg font-bold text-white">Environment Restore</h4>
                           <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-widest">Re-sync from JSON manifest</p>
                        </div>
                        <div className="relative">
                           <input 
                              type="file" 
                              accept=".json"
                              onChange={handleRestore}
                              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10" 
                           />
                           <Button variant="outline" className="h-14 border-white/10 bg-white/5 font-bold rounded-2xl w-full">
                              <Upload className="w-5 h-5 mr-2" /> UPLOAD MANIFEST
                           </Button>
                        </div>
                     </div>
                  </div>
               </CardContent>
            </Card>

            {/* Quick Stats Summary */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
               {[
                  { label: 'Tactical Backlog', value: tasks.length, icon: FileText, color: 'text-primary' },
                  { label: 'Intelligence Vault', value: knowledge.length, icon: Database, color: 'text-emerald-400' },
                  { label: 'Analytic Reports', value: '8 Ready', icon: BarChart3, color: 'text-accent' },
               ].map((stat) => (
                  <div key={stat.label} className="glass-card p-6 rounded-3xl flex items-center gap-4">
                     <div className="p-3 bg-white/5 rounded-2xl">
                        <stat.icon className={cn("w-5 h-5", stat.color)} />
                     </div>
                     <div>
                        <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">{stat.label}</p>
                        <p className="text-xl font-headline font-bold text-white">{stat.value}</p>
                     </div>
                  </div>
               ))}
            </div>
          </div>

          {/* Backup History Sidebar */}
          <div className="space-y-8">
            <Card className="glass-card border-none rounded-[2.5rem]">
               <CardHeader className="p-8 pb-4 flex flex-row items-center justify-between">
                  <CardTitle className="text-sm font-bold uppercase tracking-widest text-muted-foreground flex items-center gap-2">
                    <History className="w-4 h-4" /> Export History
                  </CardTitle>
                  <Button variant="ghost" size="icon" onClick={clearHistory} className="text-muted-foreground hover:text-red-400">
                    <Trash2 className="w-4 h-4" />
                  </Button>
               </CardHeader>
               <CardContent className="p-8 pt-0 space-y-4">
                  {backupHistory.length === 0 ? (
                     <div className="p-8 text-center rounded-3xl border border-dashed border-white/10 bg-black/20">
                        <RefreshCw className="w-8 h-8 text-white/5 mx-auto mb-3" />
                        <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-widest">No previous backups</p>
                     </div>
                  ) : (
                     <div className="space-y-3">
                        {backupHistory.map((item) => (
                           <div key={item.id} className="p-4 rounded-2xl bg-white/[0.03] border border-white/5 flex items-center justify-between group">
                              <div className="flex items-center gap-3">
                                 <FileJson className="w-4 h-4 text-primary" />
                                 <div className="flex flex-col">
                                    <span className="text-xs font-bold text-white/90">{item.date}</span>
                                    <span className="text-[10px] text-muted-foreground font-bold uppercase">{item.size}</span>
                                 </div>
                              </div>
                              <CheckCircle2 className="w-3 h-3 text-emerald-500 opacity-50" />
                           </div>
                        ))}
                     </div>
                  )}
               </CardContent>
            </Card>

            <Card className="glass-card border-none rounded-[2.5rem] bg-accent/5">
               <CardHeader className="p-8">
                  <CardTitle className="text-sm font-bold uppercase tracking-widest text-accent flex items-center gap-2">
                    <RefreshCw className="w-4 h-4" /> Auto-Sync
                  </CardTitle>
               </CardHeader>
               <CardContent className="p-8 pt-0">
                  <p className="text-xs text-muted-foreground leading-relaxed mb-6 font-medium">
                    Neural cloud sync is currently in beta. Local storage is being used for primary operational continuity.
                  </p>
                  <Badge className="bg-accent/20 text-accent border-none text-[9px] uppercase font-bold tracking-widest">v2.08-Alpha</Badge>
               </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
