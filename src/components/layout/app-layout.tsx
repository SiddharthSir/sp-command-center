"use client";

import React from 'react';
import { 
  LayoutDashboard, 
  Users, 
  Briefcase, 
  CheckSquare, 
  Database, 
  FileText, 
  MessageSquare, 
  Settings as SettingsIcon,
  ShieldCheck,
  Award,
  BarChart3
} from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { useStore } from '@/lib/store-context';

const navItems = [
  { name: 'Command Hub', icon: LayoutDashboard, href: '/' },
  { name: 'Clients', icon: Users, href: '/clients' },
  { name: 'Projects', icon: Briefcase, href: '/projects' },
  { name: 'Task Backlog', icon: CheckSquare, href: '/tasks' },
  { name: 'Knowledge Vault', icon: Database, href: '/knowledge' },
  { name: 'Document Vault', icon: FileText, href: '/documents' },
  { name: 'Strategic AI', icon: MessageSquare, href: '/ai' },
  { name: 'Intelligence & Reports', icon: BarChart3, href: '/reports' },
];

export function AppLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { clients, tasks } = useStore();

  return (
    <div className="flex h-screen overflow-hidden bg-mesh-gradient">
      {/* Sidebar */}
      <aside className="w-72 sidebar-glass flex flex-col z-20">
        <div className="p-8 flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-primary flex items-center justify-center text-white font-headline font-bold text-2xl shadow-[0_0_25px_rgba(59,130,246,0.4)] relative group overflow-hidden">
            <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
            <span className="relative">SP</span>
          </div>
          <div className="flex flex-col">
            <h1 className="text-sm font-headline font-bold text-white tracking-tight leading-none mb-1">Command Center</h1>
            <div className="flex items-center gap-1.5">
              <ShieldCheck className="w-3 h-3 text-primary" />
              <p className="text-[9px] text-primary font-bold uppercase tracking-[0.2em]">Consultant Elite</p>
            </div>
          </div>
        </div>

        <nav className="flex-1 px-4 py-4 space-y-1 overflow-y-auto">
          <div className="px-4 mb-4 flex items-center justify-between">
             <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Operations</span>
             <div className="h-[1px] flex-1 ml-4 bg-white/5" />
          </div>
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  "flex items-center justify-between group px-4 py-2.5 rounded-xl transition-all duration-300 text-sm font-medium",
                  isActive 
                    ? "bg-primary/10 text-primary border border-primary/20 shadow-[inset_0_1px_1px_rgba(255,255,255,0.05)]" 
                    : "text-sidebar-foreground hover:bg-sidebar-accent/50 hover:text-white"
                )}
              >
                <div className="flex items-center gap-3">
                  <item.icon className={cn("w-4 h-4 transition-colors", isActive ? "text-primary" : "text-sidebar-foreground/50 group-hover:text-primary")} />
                  <span>{item.name}</span>
                </div>
                {isActive && (
                  <div className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                  </div>
                )}
              </Link>
            );
          })}
        </nav>

        {/* Profile Section */}
        <div className="p-6 border-t border-white/5">
          <div className="space-y-4">
            <div className="p-4 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 transition-all cursor-pointer group relative overflow-hidden">
               <div className="absolute top-0 right-0 p-2 opacity-20 group-hover:opacity-100 transition-opacity">
                 <Award className="w-3 h-3 text-primary" />
               </div>
              <div className="flex items-center gap-3 mb-3">
                <Avatar className="h-10 w-10 border-2 border-primary/20 ring-4 ring-primary/5">
                  <AvatarFallback className="bg-primary text-white font-bold text-sm">SP</AvatarFallback>
                </Avatar>
                <div className="flex flex-col overflow-hidden">
                  <p className="text-xs font-bold text-white truncate">Siddharth Pandey</p>
                  <p className="text-[9px] text-muted-foreground uppercase tracking-widest font-bold truncate">SAP Consultant</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2 pt-2 border-t border-white/5">
                <div className="flex flex-col">
                  <span className="text-[8px] text-muted-foreground font-bold uppercase">Clients</span>
                  <span className="text-xs font-bold text-white">{clients.length}</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-[8px] text-muted-foreground font-bold uppercase">Tasks</span>
                  <span className="text-xs font-bold text-white">{tasks.length}</span>
                </div>
              </div>
            </div>
            <Link 
              href="/settings" 
              className="flex items-center gap-2 px-4 py-2 text-[10px] font-bold text-muted-foreground hover:text-white uppercase tracking-widest transition-colors"
            >
              <SettingsIcon className="w-3 h-3" /> System Configuration
            </Link>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto relative">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary/5 blur-[160px] -z-10 rounded-full" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-accent/5 blur-[140px] -z-10 rounded-full" />
        <div className="p-10 max-w-7xl mx-auto min-h-full">
          {children}
        </div>
      </main>
    </div>
  );
}
