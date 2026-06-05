"use client";

import React, { createContext, useContext, useState, useEffect } from 'react';
import { Client, Project, Task, KnowledgeArticle, DocumentEntry } from './types';

interface StoreState {
  clients: Client[];
  projects: Project[];
  tasks: Task[];
  knowledge: KnowledgeArticle[];
  documents: DocumentEntry[];
  addClient: (client: Client) => void;
  addProject: (project: Project) => void;
  addTask: (task: Task) => void;
  updateTask: (task: Task) => void;
  updateProject: (project: Project) => void;
  addKnowledge: (entry: KnowledgeArticle) => void;
  addDocument: (doc: DocumentEntry) => void;
  deleteDocument: (id: string) => void;
}

const StoreContext = createContext<StoreState | undefined>(undefined);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [clients, setClients] = useState<Client[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [knowledge, setKnowledge] = useState<KnowledgeArticle[]>([]);
  const [documents, setDocuments] = useState<DocumentEntry[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem('sp_command_center_data_v2');
    if (saved) {
      const parsed = JSON.parse(saved);
      setClients(parsed.clients || []);
      setProjects(parsed.projects || []);
      setTasks(parsed.tasks || []);
      setKnowledge(parsed.knowledge || []);
      setDocuments(parsed.documents || []);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('sp_command_center_data_v2', JSON.stringify({
      clients, projects, tasks, knowledge, documents
    }));
  }, [clients, projects, tasks, knowledge, documents]);

  const addClient = (client: Client) => setClients(prev => [...prev, client]);
  const addProject = (project: Project) => setProjects(prev => [...prev, project]);
  const addTask = (task: Task) => setTasks(prev => [...prev, task]);
  
  const updateTask = (updatedTask: Task) => {
    // Automatically set completion timestamp for analytics
    const taskWithTimestamp = { ...updatedTask };
    if (updatedTask.status === 'Completed' && !updatedTask.completedAt) {
      taskWithTimestamp.completedAt = new Date().toISOString();
    } else if (updatedTask.status !== 'Completed') {
      delete taskWithTimestamp.completedAt;
    }
    
    setTasks(prev => prev.map(t => t.id === updatedTask.id ? taskWithTimestamp : t));
  };

  const updateProject = (updatedProject: Project) => setProjects(prev => prev.map(p => p.id === updatedProject.id ? updatedProject : p));
  const addKnowledge = (entry: KnowledgeArticle) => setKnowledge(prev => [entry, ...prev]);
  const addDocument = (doc: DocumentEntry) => setDocuments(prev => [doc, ...prev]);
  const deleteDocument = (id: string) => setDocuments(prev => prev.filter(d => d.id !== id));

  return (
    <StoreContext.Provider value={{
      clients, projects, tasks, knowledge, documents,
      addClient, addProject, addTask, updateTask, updateProject, addKnowledge, addDocument, deleteDocument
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
