export type TaskStatus = 
  | 'Received'
  | 'Analysis'
  | 'Assigned To Technical'
  | 'Development'
  | 'Delivered'
  | 'Client Review'
  | 'Reopened'
  | 'Completed';

export interface Client {
  id: string;
  name: string;
  industry: string;
  contactPerson: string;
  email: string;
  createdAt: string;
}

export interface Project {
  id: string;
  clientId: string;
  name: string;
  description: string;
  status: 'Active' | 'On Hold' | 'Completed' | 'At Risk';
  startDate: string;
  endDate?: string;
}

export interface Task {
  id: string;
  projectId: string;
  title: string;
  description: string;
  status: TaskStatus;
  priority: 'Low' | 'Medium' | 'High' | 'Urgent';
  dueDate: string;
  functionalNotes: string;
  technicalNotes: string;
  rootCause: string;
  solution: string;
  testingResults: string;
  technicalResources: string[];
  createdAt: string;
  completedAt?: string;
}

export type SAPModule = 'Finance' | 'Sales' | 'Purchasing' | 'Inventory' | 'Production' | 'Service' | 'Administration';

export interface KnowledgeArticle {
  id: string;
  title: string;
  module: SAPModule;
  problem: string;
  rootCause: string;
  solution: string;
  sqlQuery?: string;
  screenshots: string[];
  tags: string[];
  clientId?: string;
  projectId?: string;
  createdAt: string;
}

export interface DocumentEntry {
  id: string;
  clientId?: string;
  projectId?: string;
  taskId?: string;
  name: string;
  type: 'pdf' | 'xlsx' | 'docx' | 'image';
  size?: string;
  url: string;
  uploadDate: string;
}
