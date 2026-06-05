"use client";

import React, { useState, useCallback } from 'react';
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogTrigger 
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Upload, File, X, CheckCircle2, Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useStore } from '@/lib/store-context';

interface DocumentUploadDialogProps {
  clientId?: string;
  projectId?: string;
  taskId?: string;
  trigger?: React.ReactNode;
}

export function DocumentUploadDialog({ clientId, projectId, taskId, trigger }: DocumentUploadDialogProps) {
  const { addDocument } = useStore();
  const [isOpen, setIsOpen] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [files, setFiles] = useState<{ file: File; id: string; status: 'pending' | 'uploading' | 'complete' }[]>([]);

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setIsDragging(true);
    } else if (e.type === 'dragleave') {
      setIsDragging(false);
    }
  }, []);

  const processFiles = (fileList: FileList) => {
    const newFiles = Array.from(fileList).map(file => ({
      file,
      id: Math.random().toString(36).substr(2, 9),
      status: 'pending' as const
    }));
    setFiles(prev => [...prev, ...newFiles]);

    // Simulate upload
    newFiles.forEach(item => {
      setFiles(prev => prev.map(f => f.id === item.id ? { ...f, status: 'uploading' } : f));
      
      const reader = new FileReader();
      reader.onload = (e) => {
        const url = e.target?.result as string;
        
        // Determine type based on extension
        let type: any = 'pdf';
        if (item.file.name.match(/\.(jpg|jpeg|png|gif)$/i)) type = 'image';
        else if (item.file.name.match(/\.(xlsx|xls|csv)$/i)) type = 'xlsx';
        else if (item.file.name.match(/\.(doc|docx)$/i)) type = 'docx';

        setTimeout(() => {
          addDocument({
            id: item.id,
            clientId,
            projectId,
            taskId,
            name: item.file.name,
            type,
            size: (item.file.size / 1024).toFixed(1) + ' KB',
            url,
            uploadDate: new Date().toISOString()
          });
          setFiles(prev => prev.map(f => f.id === item.id ? { ...f, status: 'complete' } : f));
        }, 1000);
      };
      reader.readAsDataURL(item.file);
    });
  };

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      processFiles(e.dataTransfer.files);
    }
  }, [clientId, projectId, taskId]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      processFiles(e.target.files);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        {trigger || (
          <Button variant="outline" className="border-white/10 bg-white/5 text-xs font-bold uppercase tracking-widest h-10 px-4 rounded-xl">
            <Upload className="w-3.5 h-3.5 mr-2" /> Upload Assets
          </Button>
        )}
      </DialogTrigger>
      <DialogContent className="glass-card border-white/10 text-white max-w-lg">
        <DialogHeader>
          <DialogTitle className="text-2xl font-headline font-bold">Upload Technical Assets</DialogTitle>
        </DialogHeader>
        
        <div 
          className={cn(
            "mt-4 p-8 border-2 border-dashed rounded-2xl transition-all flex flex-col items-center justify-center text-center space-y-4",
            isDragging ? "border-primary bg-primary/5" : "border-white/10 bg-black/20 hover:border-white/20"
          )}
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
        >
          <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center text-primary/40">
            <Upload className="w-8 h-8" />
          </div>
          <div>
            <p className="font-bold text-white">Drag & Drop Assets</p>
            <p className="text-xs text-muted-foreground mt-1 uppercase tracking-widest font-medium">PDF, XLSX, DOCX, IMG</p>
          </div>
          <div className="relative">
            <input 
              type="file" 
              multiple 
              onChange={handleFileChange}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            />
            <Button size="sm" variant="secondary" className="bg-white/5 border border-white/10 text-[10px] font-bold uppercase tracking-widest">
              Manual Selection
            </Button>
          </div>
        </div>

        {files.length > 0 && (
          <div className="mt-6 space-y-2 max-h-60 overflow-y-auto pr-2">
            <h4 className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Queue Status</h4>
            {files.map(f => (
              <div key={f.id} className="p-3 bg-white/5 border border-white/5 rounded-xl flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <File className="w-4 h-4 text-primary" />
                  <div className="flex flex-col">
                    <span className="text-xs font-medium truncate max-w-[200px]">{f.file.name}</span>
                    <span className="text-[10px] text-muted-foreground uppercase">{(f.file.size / 1024).toFixed(1)} KB</span>
                  </div>
                </div>
                {f.status === 'uploading' ? (
                  <Loader2 className="w-4 h-4 text-primary animate-spin" />
                ) : f.status === 'complete' ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                ) : null}
              </div>
            ))}
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
