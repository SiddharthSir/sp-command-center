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
  BrainCircuit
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
  const { tasks, projects, clients, knowledge } = useStore();
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { 
      role: 'assistant', 
      content: 'Welcome, Siddharth. I am your SP Command Center AI. I can search through your clients, projects, tasks, and the SAP knowledge base to help you make informed decisions. How can I assist you today?' 
    }
  ]);
  
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setIsLoading(true);

    try {
      // Logic for deciding which AI flow to use based on keywords
      if (userMessage.toLowerCase().includes('suggest') || userMessage.toLowerCase().includes('similar')) {
        const response = await aiSolutionSuggester({
          problemDescription: userMessage,
          knowledgeBaseEntries: knowledge.map(k => ({ problem: k.problem, solution: k.solution }))
        });

        if (response.suggestedSolutions.length > 0) {
          setMessages(prev => [...prev, { 
            role: 'assistant', 
            content: "Based on your project history and knowledge base, here are some suggested solutions:",
            type: 'solution-list',
            solutions: response.suggestedSolutions
          }]);
        } else {
          setMessages(prev => [...prev, { 
            role: 'assistant', 
            content: "I couldn't find any specifically similar historical solutions, but I can help you research this further." 
          }]);
        }
      } else {
        const response = await aiKnowledgeBaseAnswerer({
          question: userMessage,
          clientData: JSON.stringify(clients),
          projectData: JSON.stringify(projects),
          taskData: JSON.stringify(tasks),
          sapKnowledgeBaseData: JSON.stringify(knowledge)
        });

        setMessages(prev => [...prev, { role: 'assistant', content: response.answer }]);
      }
    } catch (error) {
      setMessages(prev => [...prev, { role: 'assistant', content: "I encountered an error processing that request. Please try again." }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AppLayout>
      <div className="h-[calc(100vh-120px)] flex flex-col space-y-4 animate-in-fade">
        <header className="flex items-center justify-between">
          <div className="space-y-1">
            <h2 className="text-3xl font-headline font-bold tracking-tight text-white flex items-center gap-3">
              <BrainCircuit className="w-8 h-8 text-accent" />
              Strategic Intelligence
            </h2>
            <p className="text-muted-foreground">Neural access to your project ecosystem and SAP knowledge.</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" className="text-xs bg-white/5 border-white/10 font-bold uppercase tracking-widest"><History className="w-3 h-3 mr-2" /> Session History</Button>
          </div>
        </header>

        <div className="flex-1 flex gap-6 overflow-hidden">
          {/* Chat Interface */}
          <div className="flex-1 flex flex-col glass-card border-none rounded-2xl overflow-hidden relative">
            <div ref={scrollRef} className="flex-1 p-6 overflow-y-auto space-y-6 scroll-smooth">
              {messages.map((m, i) => (
                <div key={i} className={cn(
                  "flex items-start gap-4 animate-in-fade",
                  m.role === 'user' ? "flex-row-reverse" : "flex-row"
                )}>
                  <div className={cn(
                    "w-8 h-8 rounded-lg flex items-center justify-center shrink-0 shadow-lg",
                    m.role === 'assistant' ? "bg-accent text-white" : "bg-primary text-white"
                  )}>
                    {m.role === 'assistant' ? <Bot className="w-5 h-5" /> : <User className="w-5 h-5" />}
                  </div>
                  <div className={cn(
                    "max-w-[80%] p-4 rounded-2xl text-sm leading-relaxed",
                    m.role === 'assistant' ? "bg-white/5 border border-white/5 text-white" : "bg-primary/20 border border-primary/20 text-white"
                  )}>
                    {m.content}
                    {m.type === 'solution-list' && m.solutions && (
                      <div className="mt-4 space-y-2">
                        {m.solutions.map((sol, idx) => (
                          <div key={idx} className="p-3 bg-white/5 border border-white/5 rounded-lg flex items-start gap-3">
                            <Lightbulb className="w-4 h-4 text-amber-400 mt-0.5" />
                            <p className="text-xs text-muted-foreground italic">{sol}</p>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-lg bg-accent text-white flex items-center justify-center shrink-0 animate-pulse">
                    <Bot className="w-5 h-5" />
                  </div>
                  <div className="bg-white/5 border border-white/5 p-4 rounded-2xl">
                    <div className="flex gap-1">
                      <div className="w-1.5 h-1.5 rounded-full bg-accent animate-bounce" />
                      <div className="w-1.5 h-1.5 rounded-full bg-accent animate-bounce [animation-delay:0.2s]" />
                      <div className="w-1.5 h-1.5 rounded-full bg-accent animate-bounce [animation-delay:0.4s]" />
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="p-4 border-t border-white/5 bg-black/20">
              <div className="relative max-w-4xl mx-auto">
                <Input 
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="Ask about project statuses, technical solutions, or search knowledge base..."
                  className="bg-white/5 border-white/10 h-14 pl-6 pr-14 text-base focus-visible:ring-accent"
                />
                <Button 
                  onClick={handleSend}
                  className="absolute right-2 top-2 h-10 w-10 bg-accent hover:bg-accent/90 p-0"
                >
                  <Send className="w-4 h-4" />
                </Button>
              </div>
              <p className="text-[10px] text-center text-muted-foreground uppercase tracking-widest mt-3 opacity-50">
                AI Agent trained on SP Project Ecosystem v1.4
              </p>
            </div>
          </div>

          {/* Quick Actions Sidebar */}
          <div className="w-72 space-y-4 hidden xl:block">
            <h3 className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground px-2">Knowledge Shortcuts</h3>
            <div className="space-y-2">
              {[
                "Suggest HANA fix for OINV slowness",
                "Summarize Global Logistics migration",
                "Find billing SP scripts",
                "Show urgent tasks for Siddharth"
              ].map(q => (
                <button 
                  key={q}
                  onClick={() => setInput(q)}
                  className="w-full text-left p-3 rounded-xl bg-white/5 border border-white/5 hover:border-accent/40 hover:bg-accent/5 transition-all group"
                >
                  <div className="flex items-center gap-2 mb-1">
                    <Sparkles className="w-3 h-3 text-accent" />
                    <span className="text-[10px] font-bold text-accent uppercase tracking-tighter">Query Idea</span>
                  </div>
                  <p className="text-xs text-muted-foreground group-hover:text-white line-clamp-2">{q}</p>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
