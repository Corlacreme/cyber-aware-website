// components/audit/ExportModal.tsx
'use client';

import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/src/components/ui/dialog';
import { Button } from '@/src/components/ui/button';
import { Badge } from '@/src/components/ui/badge';
import { 
  Download, 
  FileText, 
  FileSpreadsheet, 
  FileJson,
  Clock,
  CheckCircle,
  AlertCircle
} from 'lucide-react';
import { useState } from 'react';

interface ExportModalProps {
  isOpen: boolean;
  onClose: () => void;
  onExport: (format: 'pdf' | 'excel' | 'json') => void;
  isLoading: boolean;
}

export function ExportModal({ isOpen, onClose, onExport, isLoading }: ExportModalProps) {
  const [exportProgress, setExportProgress] = useState(0);
  const [exportStatus, setExportStatus] = useState<'idle' | 'processing' | 'completed' | 'error'>('idle');

  const handleExport = (format: 'pdf' | 'excel' | 'json') => {
    setExportStatus('processing');
    setExportProgress(0);
    
    // Simulate export progress
    const interval = setInterval(() => {
      setExportProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setExportStatus('completed');
          setTimeout(() => {
            setExportProgress(0);
            setExportStatus('idle');
            onClose();
          }, 2000);
          return 100;
        }
        return prev + 10;
      });
    }, 100);

    onExport(format);
  };

  const exportOptions = [
    {
      format: 'pdf' as const,
      name: 'PDF Report',
      description: 'Comprehensive PDF report with charts and analysis',
      icon: FileText,
      color: 'text-red-600'
    },
    {
      format: 'excel' as const,
      name: 'Excel Spreadsheet',
      description: 'Detailed data in Excel format for further analysis',
      icon: FileSpreadsheet,
      color: 'text-green-600'
    },
    {
      format: 'json' as const,
      name: 'JSON Data',
      description: 'Raw audit data in JSON format',
      icon: FileJson,
      color: 'text-blue-600'
    }
  ];

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Download className="h-5 w-5" />
            Export Audit Report
          </DialogTitle>
          <DialogDescription>
            Choose the format for exporting your audit dashboard data
          </DialogDescription>
        </DialogHeader>
        
        <div className="space-y-4">
          {exportStatus === 'processing' && (
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Generating report...</span>
                <span>{exportProgress}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-blue-600 h-2 rounded-full transition-all duration-100" 
                  style={{ width: `${exportProgress}%` }}
                ></div>
              </div>
            </div>
          )}

          {exportStatus === 'completed' && (
            <div className="flex items-center gap-3 p-3 bg-green-50 border border-green-200 rounded-lg">
              <CheckCircle className="h-5 w-5 text-green-600" />
              <div>
                <div className="font-medium">Export completed successfully</div>
                <div className="text-sm text-green-600">Your report is ready to download</div>
              </div>
            </div>
          )}

          {exportStatus === 'error' && (
            <div className="flex items-center gap-3 p-3 bg-red-50 border border-red-200 rounded-lg">
              <AlertCircle className="h-5 w-5 text-red-600" />
              <div>
                <div className="font-medium">Export failed</div>
                <div className="text-sm text-red-600">Please try again</div>
              </div>
            </div>
          )}

          {exportStatus === 'idle' && (
            <div className="grid gap-3">
              {exportOptions.map((option) => {
                const Icon = option.icon;
                return (
                  <div key={option.format} className="flex items-center justify-between p-3 border rounded-lg hover:bg-muted/50 transition-colors">
                    <div className="flex items-center gap-3">
                      <div className={`p-2 rounded-lg bg-muted`}>
                        <Icon className={`h-5 w-5 ${option.color}`} />
                      </div>
                      <div>
                        <div className="font-medium">{option.name}</div>
                        <div className="text-sm text-muted-foreground">{option.description}</div>
                      </div>
                    </div>
                    <Button
                      variant="outline"
                      onClick={() => handleExport(option.format)}
                      disabled={isLoading}
                      className="gap-2"
                    >
                      <Download className="h-4 w-4" />
                      Export
                    </Button>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        <div className="flex justify-between items-center pt-4 border-t">
          <div className="text-sm text-muted-foreground">
            Export includes all filtered data and current dashboard state
          </div>
          <Button variant="ghost" onClick={onClose} disabled={exportStatus === 'processing'}>
            Close
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
