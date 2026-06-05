"use client";

import React, { useState, useRef, useEffect } from 'react';
import { AppLayout } from '@/components/layout/app-layout';
import { useStore } from '@/lib/store-context';
import { aiKnowledgeBaseAnswerer } from '@/ai/flows/ai-knowledge-base-answerer';
import { aiSolutionSuggester } from '@/ai/flows/ai-solution-suggester';
import { 
  MessageSquare, 
  Send, 
  Sparkles, 
  Bot, 
  User,
  Lightbulb,
  Search,
  History,
  BrainCircuit,
  Command,
  Terminal,
  Cpu
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';

type Message = {
  role: 'user' | 'assistant';
  content: string;
  type?: 'text' | 'solution-list';
  solutions?: string[];
};

export default function AIAssistantPage() {
  const { tasks, projects, clients, knowledge, documents } = useStore();
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { 
      role: 'assistant', 
      content: 'System initialized. I am your Strategic Consultant Assistant. I have indexed your entire project ecosystem including technical tasks, client documentation, and the SAP Knowledge Base. How can I assist your mission today?' 
    }
  ]);
  
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async (overrideInput?: string) => {
    const query = overrideInput || input;
    if (!query.trim() || isLoading) return;

    const userMessage = query.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setIsLoading(true);

    try {
      // Logic for deciding which AI flow to use based on keywords
      if (userMessage.toLowerCase().includes('suggest') || userMessage.toLowerCase().includes('similar') || userMessage.toLowerCase().includes('solve')) {
        const response = await aiSolutionSuggester({
          problemDescription: userMessage,
          knowledgeBaseEntries: knowledge.map(k => ({ problem: k.problem, solution: k.solution }))
        });

        if (response.suggestedSolutions.length > 0) {
          setMessages(prev => [...prev, { 
            role: 'assistant', 
            content: "Neural search complete. Based on your project history and the SAP intelligence vault, I've identified these relevant solutions:",
            type: 'solution-list',
            solutions: response.suggestedSolutions
          }]);
        } else {
          setMessages(prev => [...prev, { 
            role: 'assistant', 
            content: "I couldn't identify semantically similar historical solutions in your vault. I recommend initiating a broad research query." 
          }]);
        }
      } else {
        const response = await aiKnowledgeBaseAnswerer({
          question: userMessage,
          clientData: JSON.stringify(clients),
          projectData: JSON.stringify(projects),
          taskData: JSON.stringify(tasks),
          documentData: JSON.stringify(documents),
          sapKnowledgeBaseData: JSON.stringify(knowledge)
        });

        setMessages(prev => [...prev, { role: 'assistant', content: response.answer }]);
      }
    } catch (error) {
      setMessages(prev => [...prev, { role: 'assistant', content: "Neural link interrupted. Please retry the query." }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AppLayout>
      <div className="h-[calc(100vh-140px)] flex flex-col space-y-6 animate-in-fade">
        <header className="flex items-center justify-between">
          <div className="space-y-1">
            <h2 className="text-3xl font-headline font-bold tracking-tight text-white flex items-center gap-3">
              <div className="p-2 bg-accent/10 rounded-xl">
                 <Cpu className="w-7 h-7 text-accent" />
              </div>
              Strategic Intelligence Hub
            </h2>
            <p className="text-muted-foreground/60 text-sm font-medium">Neural access to project assets, technical tasks, and enterprise knowledge.</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" className="text-[10px] bg-white/[0.03] border-white/5 font-bold uppercase tracking-widest h-10 px-6 rounded-xl hover:bg-white/5">
              <History className="w-3 h-3 mr-2 text-accent" /> Session Log
            </Button>
          </div>
        </header>

        <div className="flex-1 flex gap-8 overflow-hidden">
          {/* Chat Interface */}
          <div className="flex-1 flex flex-col glass-card border-none rounded-[2.5rem] overflow-hidden relative group">
            <div className="absolute top-0 right-0 w-64 h-64 bg-accent/5 blur-[100px] -z-10 group-hover:bg-accent/10 transition-colors" />
            
            <div ref={scrollRef} className="flex-1 p-8 overflow-y-auto space-y-8 scroll-smooth">
              {messages.map((m, i) => (
                <div key={i} className={cn(
                  "flex items-start gap-5 animate-in-fade",
                  m.role === 'user' ? "flex-row-reverse" : "flex-row"
                )}>
                  <div className={cn(
                    "w-10 h-10 rounded-xl flex items-center justify-center shrink-0 shadow-lg transition-transform hover:scale-105",
                    m.role === 'assistant' ? "bg-accent text-white" : "bg-primary text-white"
                  )}>
                    {m.role === 'assistant' ? <Bot className="w-6 h-6" /> : <User className="w-6 h-6" />}
                  </div>
                  <div className={cn(
                    "max-w-[80%] p-6 rounded-[1.5rem] text-sm leading-relaxed",
                    m.role === 'assistant' ? "bg-white/[0.03] border border-white/5 text-white/90" : "bg-primary/20 border border-primary/20 text-white"
                  )}>
                    <div className="whitespace-pre-wrap">{m.content}</div>
                    {m.type === 'solution-list' && m.solutions && (
                      <div className="mt-6 space-y-3">
                        {m.solutions.map((sol, idx) => (
                          <div key={idx} className="p-4 bg-black/40 border border-white/5 rounded-2xl flex items-start gap-4 group/item hover:border-accent/40 transition-all">
                            <Lightbulb className="w-4 h-4 text-accent mt-0.5 shrink-0" />
                            <p className="text-[13px] text-white/70 italic leading-relaxed">{sol}</p>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex items-start gap-5">
                  <div className="w-10 h-10 rounded-xl bg-accent text-white flex items-center justify-center shrink-0 animate-pulse">
                    <Bot className="w-6 h-6" />
                  </div>
                  <div className="bg-white/[0.03] border border-white/5 p-6 rounded-[1.5rem]">
                    <div className="flex gap-1.5">
                      <div className="w-2 h-2 rounded-full bg-accent animate-bounce" />
                      <div className="w-2 h-2 rounded-full bg-accent animate-bounce [animation-delay:0.2s]" />
                      <div className="w-2 h-2 rounded-full bg-accent animate-bounce [animation-delay:0.4s]" />
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="p-6 border-t border-white/5 bg-black/40 backdrop-blur-xl">
              <div className="relative max-w-4xl mx-auto">
                <div className="absolute left-6 top-1/2 -translate-y-1/2">
                   <Terminal className="w-4 h-4 text-accent/50" />
                </div>
                <Input 
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="Ask about project statuses, technical fixes, or indexed assets..."
                  className="bg-white/[0.03] border-white/10 h-16 pl-14 pr-16 text-base focus-visible:ring-accent rounded-2xl"
                />
                <Button 
                  onClick={() => handleSend()}
                  className="absolute right-2 top-2 h-12 w-12 bg-accent hover:bg-accent/90 p-0 rounded-xl shadow-xl hover:scale-105 transition-all"
                >
                  <Send className="w-5 h-5" />
                </Button>
              </div>
              <div className="flex items-center justify-center gap-2 mt-4 opacity-40">
                <Command className="w-3 h-3" />
                <span className="text-[9px] uppercase tracking-[0.2em] font-bold text-muted-foreground">Strategic AI Node v2.08-Alpha</span>
              </div>
            </div>
          </div>

          {/* Quick Actions Sidebar */}
          <div className="w-80 space-y-6 hidden xl:block">
            <div className="p-2">
               <h3 className="text-[10px] font-bold uppercase tracking-[0.3em] text-muted-foreground mb-4 px-2 flex items-center gap-2">
                 <Sparkles className="w-3 h-3 text-accent" /> Neural Shortcuts
               </h3>
               <div className="space-y-3">
                {[
                  { q: "Show open tasks for Biourja", icon: Search },
                  { q: "Suggest HANA fix for OINV slowness", icon: Lightbulb },
                  { q: "Find documents for approval flows", icon: Search },
                  { q: "Search inventory knowledge articles", icon: Search }
                ].map((item, idx) => (
                  <button 
                    key={idx}
                    onClick={() => handleSend(item.q)}
                    className="w-full text-left p-4 rounded-[1.5rem] bg-white/[0.03] border border-white/5 hover:border-accent/40 hover:bg-accent/5 transition-all group flex flex-col gap-2"
                  >
                    <div className="flex items-center justify-between">
                       <item.icon className="w-3.5 h-3.5 text-accent/50 group-hover:text-accent transition-colors" />
                       <span className="text-[8px] font-bold text-accent uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">Execute</span>
                    </div>
                    <p className="text-xs text-muted-foreground group-hover:text-white line-clamp-2 font-medium leading-relaxed">{item.q}</p>
                  </button>
                ))}
              </div>
            </div>

            <div className="p-6 rounded-[2rem] bg-accent/5 border border-accent/10">
               <h4 className="text-[10px] font-bold uppercase tracking-widest text-accent mb-2">System Insight</h4>
               <p className="text-[11px] text-muted-foreground leading-relaxed">
                 AI Agent is currently monitoring {tasks.length} tasks and {knowledge.length} knowledge entries for proactive solution mapping.
               </p>
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
