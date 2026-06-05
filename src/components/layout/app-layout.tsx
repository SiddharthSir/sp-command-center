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
  ChevronRight,
  Zap
} from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';

const navItems = [
  { name: 'Dashboard', icon: LayoutDashboard, href: '/' },
  { name: 'Clients', icon: Users, href: '/clients' },
  { name: 'Projects', icon: Briefcase, href: '/projects' },
  { name: 'Tasks', icon: CheckSquare, href: '/tasks' },
  { name: 'Knowledge Base', icon: Database, href: '/knowledge' },
  { name: 'Documents', icon: FileText, href: '/documents' },
  { name: 'AI Assistant', icon: MessageSquare, href: '/ai' },
  { name: 'Settings', icon: SettingsIcon, href: '/settings' },
];

export function AppLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="flex h-screen overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 sidebar-glass flex flex-col z-20">
        <div className="p-6 flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center text-white font-headline font-bold text-xl shadow-[0_0_15px_rgba(46,98,255,0.4)]">
            SP
          </div>
          <div>
            <h1 className="text-sm font-headline font-semibold text-white tracking-tight">Command Center</h1>
            <p className="text-[10px] text-muted-foreground uppercase tracking-widest font-medium">SAP Consultant</p>
          </div>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  "flex items-center justify-between group px-3 py-2.5 rounded-md transition-all duration-200 text-sm font-medium",
                  isActive 
                    ? "bg-primary/10 text-primary border border-primary/20" 
                    : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                )}
              >
                <div className="flex items-center gap-3">
                  <item.icon className={cn("w-4 h-4", isActive ? "text-primary" : "text-sidebar-foreground/70 group-hover:text-sidebar-accent-foreground")} />
                  <span>{item.name}</span>
                </div>
                {isActive && <div className="w-1 h-4 bg-primary rounded-full" />}
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-white/5">
          <div className="flex items-center gap-3 px-3 py-2 rounded-lg bg-white/5 border border-white/5">
            <div className="w-8 h-8 rounded-full bg-accent flex items-center justify-center text-white font-medium text-xs">
              S
            </div>
            <div className="flex-1 overflow-hidden">
              <p className="text-xs font-medium text-white truncate">Siddharth Pandey</p>
              <p className="text-[10px] text-muted-foreground truncate">Professional Consultant</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto bg-background/50 relative">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 blur-[120px] -z-10 rounded-full" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-accent/5 blur-[100px] -z-10 rounded-full" />
        <div className="p-8 max-w-7xl mx-auto min-h-full">
          {children}
        </div>
      </main>
    </div>
  );
}
