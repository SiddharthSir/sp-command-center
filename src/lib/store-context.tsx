"use client";

import React, { createContext, useContext, useState, useEffect } from 'react';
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

const initialClients: Client[] = [
  { id: 'c1', name: 'Global Logistics Corp', industry: 'Supply Chain', contactPerson: 'Jane Doe', email: 'jane@globallogistics.com', createdAt: '2023-01-10' },
  { id: 'c2', name: 'Tech Solutions Inc', industry: 'IT', contactPerson: 'John Smith', email: 'john@techsolutions.io', createdAt: '2023-03-15' },
];

const initialProjects: Project[] = [
  { id: 'p1', clientId: 'c1', name: 'SAP B1 HANA Migration', description: 'Migrating legacy SQL to HANA architecture.', status: 'Active', startDate: '2023-11-01' },
  { id: 'p2', clientId: 'c2', name: 'Automated Billing Implementation', description: 'Custom module for tiered billing.', status: 'At Risk', startDate: '2023-12-10' },
];

const initialTasks: Task[] = [
  { 
    id: 't1', 
    projectId: 'p1', 
    title: 'HANA Query Optimization', 
    description: 'Slow report generation in OINV table.',
    status: 'Analysis',
    priority: 'High',
    dueDate: '2024-05-20',
    functionalNotes: 'Report should take < 2 seconds.',
    technicalNotes: 'Check for missing indexes on DocDate.',
    rootCause: 'Nested loops in the existing SQL script.',
    solution: 'Refactored to CTEs.',
    testingResults: 'Performance improved by 80%.',
    technicalResources: ['Amit R.', 'Siddharth P.'],
    createdAt: '2024-05-01'
  },
  { 
    id: 't2', 
    projectId: 'p2', 
    title: 'Billing Logic Fix', 
    description: 'Incorrect calculation for VAT on overseas shipping.',
    status: 'Delivered',
    priority: 'Urgent',
    dueDate: '2024-05-18',
    functionalNotes: 'Ensure VAT matches local regulations.',
    technicalNotes: 'Updated SP_TransactionNotification.',
    rootCause: 'Wrong tax group code being passed.',
    solution: 'Hardcoded temporary fix followed by tax table mapping update.',
    testingResults: 'Passes manual validation.',
    technicalResources: ['Siddharth P.'],
    createdAt: '2024-05-02'
  }
];

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [clients, setClients] = useState<Client[]>(initialClients);
  const [projects, setProjects] = useState<Project[]>(initialProjects);
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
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
