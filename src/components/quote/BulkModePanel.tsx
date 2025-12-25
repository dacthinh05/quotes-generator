import React from 'react';
import { FileStack, Upload, Download, Trash2, Crown, Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import { useLanguage } from '@/contexts/LanguageContext';
import { useAuth } from '@/contexts/AuthContext';

export interface BulkQuote {
  id: string;
  text: string;
  author: string;
}

interface BulkModePanelProps {
  bulkQuotes: BulkQuote[];
  currentIndex: number;
  onFileUpload: (quotes: BulkQuote[]) => void;
  onNavigate: (direction: 'prev' | 'next') => void;
  onSelectQuote: (index: number) => void;
  onExportAll: () => Promise<void>;
  onClear: () => void;
  exporting: boolean;
  exportProgress: number;
}

export function BulkModePanel({
  bulkQuotes,
  currentIndex,
  onFileUpload,
  onNavigate,
  onSelectQuote,
  onExportAll,
  onClear,
  exporting,
  exportProgress
}: BulkModePanelProps) {
  const { lang } = useLanguage();
  const { isPro } = useAuth();

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>): void => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (ev) => {
      const text = ev.target?.result as string;
      const lines = text.split('\n').filter(line => line.trim());
      
      const parsedQuotes: BulkQuote[] = lines.map((line, idx) => {
        const match = line.match(/^[""](.+?)[""][\s]*[-–—][\s]*(.+)$/);
        if (match) {
          return { id: `q-${idx}`, text: match[1].trim(), author: match[2].trim() };
        }
        const pipeMatch = line.match(/^(.+?)\|(.+)$/);
        if (pipeMatch) {
          return { id: `q-${idx}`, text: pipeMatch[1].trim(), author: pipeMatch[2].trim() };
        }
        return { id: `q-${idx}`, text: line.trim(), author: 'Unknown' };
      });

      onFileUpload(parsedQuotes);
      toast.success(`${parsedQuotes.length} quotes imported!`);
    };
    reader.readAsText(file);
  };

  if (bulkQuotes.length === 0) {
    return (
      <div className="brutal-card space-y-4 border-foreground">
        <label className="block w-full brutal-btn py-4 cursor-pointer text-center border-dashed">
          <input 
            type="file" 
            accept=".txt,.csv"
            onChange={handleFileUpload}
            className="hidden"
          />
          <Upload className="w-5 h-5 mx-auto mb-1 opacity-50" />
          <span className="text-xs opacity-70">
            {lang === 'vi' ? 'Import file .txt/.csv' : 'Import .txt/.csv file'}
          </span>
        </label>
      </div>
    );
  }

  return (
    <div className="brutal-card space-y-4 border-foreground">
      <div className="flex items-center justify-between">
        <h3 className="font-heading font-bold text-lg uppercase tracking-wider flex items-center gap-2">
          <FileStack className="w-5 h-5" />
          Bulk Mode
        </h3>
        <span className="font-heading font-bold text-sm">
          {currentIndex + 1} / {bulkQuotes.length}
        </span>
      </div>

      <div className="space-y-3">
        {/* Quote Navigator */}
        <div className="flex items-center justify-between bg-muted p-2 border-2 border-foreground">
          <button 
            onClick={() => onNavigate('prev')}
            disabled={currentIndex === 0}
            className="brutal-btn py-1 px-2 text-xs disabled:opacity-30"
          >
            ← Prev
          </button>
          <button 
            onClick={() => onNavigate('next')}
            disabled={currentIndex === bulkQuotes.length - 1}
            className="brutal-btn py-1 px-2 text-xs disabled:opacity-30"
          >
            Next →
          </button>
        </div>
        
        {/* Quick List */}
        <div className="max-h-32 overflow-y-auto space-y-1 border-2 border-muted p-2">
          {bulkQuotes.map((q, i) => (
            <button
              key={q.id}
              onClick={() => onSelectQuote(i)}
              className={`w-full text-left p-2 text-xs truncate border-l-4 ${
                i === currentIndex 
                  ? 'border-l-accent bg-accent/10' 
                  : 'border-l-transparent hover:bg-muted'
              }`}
            >
              <span className="font-bold">#{i + 1}</span> {q.text.slice(0, 40)}...
            </button>
          ))}
        </div>
        
        {/* Export All */}
        <div className="flex gap-2">
          <button
            onClick={onExportAll}
            disabled={exporting}
            className="flex-1 brutal-btn bg-accent text-accent-foreground py-2 text-sm flex items-center justify-center gap-2"
          >
            {exporting ? (
              <><Loader2 className="w-4 h-4 animate-spin" /> {exportProgress}%</>
            ) : (
              <><Download className="w-4 h-4" /> Export {isPro ? bulkQuotes.length : Math.min(5, bulkQuotes.length)}</>
            )}
          </button>
          <button
            onClick={onClear}
            className="brutal-btn py-2 px-3 bg-destructive text-destructive-foreground"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
        
        {!isPro && bulkQuotes.length > 5 && (
          <p className="text-xs text-center text-muted-foreground">
            <Crown className="w-3 h-3 inline mr-1" />
            {lang === 'vi' ? 'Free: max 5. Bật VIP để xuất tất cả!' : 'Free: max 5. Enable VIP for all!'}
          </p>
        )}
      </div>
    </div>
  );
}