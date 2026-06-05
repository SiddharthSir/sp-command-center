
"use client";

import React, { createContext, useContext, useState } from 'react';
import { Client, Project, Task, KnowledgeEntry, DocumentEntry } from './types';

interface StoreState {
  clients: Client[];
  projects: Project[];
  tasks: Task[];
  knowledge: KnowledgeEntry[];
  documents: DocumentEntry[];
  addClient: (client: Client) => void;
  addProject: (project: Project) => void;
  addTask: (task: Task) => void;
  updateTask: (task: Task) => void;
  addKnowledge: (entry: KnowledgeEntry) => void;
}

const StoreContext = createContext<StoreState | undefined>(undefined);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [clients, setClients] = useState<Client[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [knowledge, setKnowledge] = useState<KnowledgeEntry[]>([]);
  const [documents, setDocuments] = useState<DocumentEntry[]>([]);

  const addClient = (client: Client) => setClients(prev => [...prev, client]);
  const addProject = (project: Project) => setProjects(prev => [...prev, project]);
  const addTask = (task: Task) => setTasks(prev => [...prev, task]);
  const updateTask = (updatedTask: Task) => setTasks(prev => prev.map(t => t.id === updatedTask.id ? updatedTask : t));
  const addKnowledge = (entry: KnowledgeEntry) => setKnowledge(prev => [...prev, entry]);

  return (
    <StoreContext.Provider value={{
      clients, projects, tasks, knowledge, documents,
      addClient, addProject, addTask, updateTask, addKnowledge
    }}>
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const context = useContext(StoreContext);
  if (!context) throw new Error('useStore must be used within a StoreProvider');
  return context;
}
