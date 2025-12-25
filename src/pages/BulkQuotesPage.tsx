import { useState, useRef } from 'react';
import { Layout } from '@/components/layout/Layout';
import { useLanguage } from '@/contexts/LanguageContext';
import { useAuth } from '@/contexts/AuthContext';
import { Upload, FileText, Download, Trash2, Sparkles, Crown, ChevronRight, Image as ImageIcon, Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import html2canvas from 'html2canvas';
import { QuoteCanvas } from '@/components/quote/QuoteCanvas';
import { 
  colorSchemes, 
  templateStyles, 
  fontOptions, 
  getScheme,
  ColorSchemeId,
  TemplateStyleId,
  FontId,
  fileFormats,
  FileFormat
} from '@/types/quote';

interface BulkQuote {
  id: string;
  text: string;
  author: string;
  generated?: boolean;
}

export default function BulkQuotesPage() {
  const { lang, t } = useLanguage();
  const { isPro } = useAuth();
  const [quotes, setQuotes] = useState<BulkQuote[]>([]);
  const [selectedTemplate, setSelectedTemplate] = useState<TemplateStyleId>('paper');
  const [selectedScheme, setSelectedScheme] = useState<ColorSchemeId>('sunset');
  const [selectedFont, setSelectedFont] = useState<FontId>('playfair');
  const [fontSize, setFontSize] = useState(24);
  const [alignment, setAlignment] = useState<'left' | 'center' | 'right'>('center');
  const [exporting, setExporting] = useState(false);
  const [exportProgress, setExportProgress] = useState(0);
  const canvasRef = useRef<HTMLDivElement>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (ev) => {
      const text = ev.target?.result as string;
      const lines = text.split('\n').filter(line => line.trim());
      
      const parsedQuotes: BulkQuote[] = lines.map((line, idx) => {
        // Try to parse "quote" - author format
        const match = line.match(/^[""](.+?)[""][\s]*[-–—][\s]*(.+)$/);
        if (match) {
          return { id: `q-${idx}`, text: match[1].trim(), author: match[2].trim() };
        }
        // Try to parse quote | author format
        const pipeMatch = line.match(/^(.+?)\|(.+)$/);
        if (pipeMatch) {
          return { id: `q-${idx}`, text: pipeMatch[1].trim(), author: pipeMatch[2].trim() };
        }
        // Just use the whole line as quote
        return { id: `q-${idx}`, text: line.trim(), author: 'Unknown' };
      });

      setQuotes(parsedQuotes);
      toast.success(`${parsedQuotes.length} quotes imported!`);
    };
    reader.readAsText(file);
  };

  const addQuote = () => {
    setQuotes(prev => [...prev, { id: `q-${Date.now()}`, text: '', author: '' }]);
  };

  const updateQuote = (id: string, field: 'text' | 'author', value: string) => {
    setQuotes(prev => prev.map(q => q.id === id ? { ...q, [field]: value } : q));
  };

  const removeQuote = (id: string) => {
    setQuotes(prev => prev.filter(q => q.id !== id));
  };

  const clearAll = () => {
    setQuotes([]);
    toast.success(lang === 'vi' ? 'Đã xóa tất cả' : 'All cleared');
  };

  const exportAll = async () => {
    if (quotes.length === 0) {
      toast.error(lang === 'vi' ? 'Không có quote nào' : 'No quotes to export');
      return;
    }

    if (!isPro && quotes.length > 5) {
      toast.error(lang === 'vi' ? 'Tài khoản miễn phí chỉ xuất được 5 quotes' : 'Free accounts can only export 5 quotes');
      return;
    }

    setExporting(true);
    setExportProgress(0);

    const quotesToExport = isPro ? quotes : quotes.slice(0, 5);
    
    for (let i = 0; i < quotesToExport.length; i++) {
      const quote = quotesToExport[i];
      setExportProgress(Math.round(((i + 1) / quotesToExport.length) * 100));
      
      // Create a temporary canvas for each quote
      const tempDiv = document.createElement('div');
      tempDiv.style.position = 'absolute';
      tempDiv.style.left = '-9999px';
      tempDiv.style.width = '1080px';
      tempDiv.style.height = '1080px';
      document.body.appendChild(tempDiv);

      // Render the quote card
      const scheme = getScheme(selectedScheme);
      tempDiv.innerHTML = `
        <div style="width: 100%; height: 100%; background: ${scheme.bg}; display: flex; align-items: center; justify-content: center; padding: 60px;">
          <div style="text-align: ${alignment}; color: ${scheme.text};">
            <p style="font-size: ${fontSize * 2}px; font-family: serif; margin-bottom: 40px;">"${quote.text}"</p>
            <p style="font-size: ${fontSize * 1.2}px; color: ${scheme.accent};">— ${quote.author}</p>
          </div>
        </div>
      `;

      try {
        const canvas = await html2canvas(tempDiv, { scale: 2, useCORS: true });
        const link = document.createElement('a');
        link.download = `quote-${i + 1}-${quote.author.replace(/\s+/g, '-').toLowerCase()}.png`;
        link.href = canvas.toDataURL('image/png', 1);
        link.click();
        
        // Small delay between downloads
        await new Promise(resolve => setTimeout(resolve, 300));
      } catch (err) {
        console.error('Export error:', err);
      }
      
      document.body.removeChild(tempDiv);
    }

    setExporting(false);
    setExportProgress(0);
    toast.success(`${quotesToExport.length} quotes exported!`);
  };

  return (
    <Layout>
      <div className="min-h-screen py-8 px-4 noise-bg">
        <div className="max-w-4xl mx-auto space-y-6">
          {/* Header */}
          <div className="text-center">
            <h1 className="font-display text-3xl md:text-5xl uppercase mb-2">
              {lang === 'vi' ? 'Bulk Quotes' : 'Bulk Quotes'}
            </h1>
            <p className="font-body text-lg text-muted-foreground">
              {lang === 'vi' ? 'Nhập file để tạo nhiều quote cùng lúc' : 'Import file to create multiple quotes at once'}
            </p>
            
            {!isPro && (
              <div className="inline-flex items-center gap-2 mt-4 px-4 py-2 bg-accent/20 border-2 border-accent text-accent rounded-lg">
                <Crown className="w-4 h-4" />
                <span className="text-sm font-bold">
                  {lang === 'vi' ? 'Free: Tối đa 5 quotes' : 'Free: Max 5 quotes'}
                </span>
              </div>
            )}
          </div>

          {/* Upload Section */}
          <div className="brutal-card space-y-4">
            <h3 className="font-heading font-bold text-lg uppercase tracking-wider flex items-center gap-2">
              <Upload className="w-5 h-5" />
              {lang === 'vi' ? 'Nhập File' : 'Import File'}
            </h3>
            
            <label className="block w-full brutal-btn py-8 cursor-pointer text-center border-dashed">
              <input 
                type="file" 
                accept=".txt,.csv"
                onChange={handleFileUpload}
                className="hidden"
              />
              <FileText className="w-8 h-8 mx-auto mb-2 opacity-50" />
              <span className="text-sm opacity-70 block">
                {lang === 'vi' ? 'Click để upload file .txt hoặc .csv' : 'Click to upload .txt or .csv file'}
              </span>
              <span className="text-xs opacity-50 block mt-2">
                {lang === 'vi' ? 'Format: "Quote" - Author hoặc Quote | Author' : 'Format: "Quote" - Author or Quote | Author'}
              </span>
            </label>
          </div>

          {/* Template Selection */}
          <div className="brutal-card space-y-4">
            <h3 className="font-heading font-bold text-lg uppercase tracking-wider">
              {lang === 'vi' ? 'Chọn Style' : 'Select Style'}
            </h3>
            
            <div className="grid grid-cols-4 md:grid-cols-8 gap-2">
              {colorSchemes.map(scheme => (
                <button
                  key={scheme.id}
                  onClick={() => setSelectedScheme(scheme.id)}
                  className={`aspect-square rounded-lg border-4 transition-transform hover:-translate-y-1 ${
                    selectedScheme === scheme.id ? 'border-accent scale-105' : 'border-foreground'
                  }`}
                  style={{ background: scheme.bg }}
                >
                  <div className="w-full h-full flex items-center justify-center">
                    <div 
                      className="w-3 h-3 rounded-full" 
                      style={{ background: scheme.accent }}
                    />
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Quotes List */}
          <div className="brutal-card space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-heading font-bold text-lg uppercase tracking-wider">
                {lang === 'vi' ? 'Danh Sách Quotes' : 'Quotes List'} ({quotes.length})
              </h3>
              <div className="flex gap-2">
                <button onClick={addQuote} className="brutal-btn py-1 px-3 text-xs bg-accent text-accent-foreground">
                  + {lang === 'vi' ? 'Thêm' : 'Add'}
                </button>
                {quotes.length > 0 && (
                  <button onClick={clearAll} className="brutal-btn py-1 px-3 text-xs bg-destructive text-destructive-foreground">
                    <Trash2 className="w-3 h-3" />
                  </button>
                )}
              </div>
            </div>

            {quotes.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">
                <FileText className="w-12 h-12 mx-auto mb-2 opacity-30" />
                <p>{lang === 'vi' ? 'Chưa có quote nào. Upload file hoặc thêm thủ công.' : 'No quotes yet. Upload a file or add manually.'}</p>
              </div>
            ) : (
              <div className="space-y-3 max-h-96 overflow-y-auto">
                {quotes.map((quote, idx) => (
                  <div key={quote.id} className="p-3 border-2 border-muted flex gap-3 items-start">
                    <span className="text-xs text-muted-foreground font-bold mt-2">#{idx + 1}</span>
                    <div className="flex-1 space-y-2">
                      <textarea
                        value={quote.text}
                        onChange={(e) => updateQuote(quote.id, 'text', e.target.value)}
                        placeholder={lang === 'vi' ? 'Nội dung quote...' : 'Quote text...'}
                        className="brutal-input w-full text-sm resize-none h-16"
                      />
                      <input
                        value={quote.author}
                        onChange={(e) => updateQuote(quote.id, 'author', e.target.value)}
                        placeholder={lang === 'vi' ? 'Tác giả' : 'Author'}
                        className="brutal-input w-full text-xs"
                      />
                    </div>
                    <button 
                      onClick={() => removeQuote(quote.id)}
                      className="text-destructive hover:bg-destructive/10 p-1 rounded"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Export */}
          {quotes.length > 0 && (
            <div className="brutal-card space-y-4">
              <button
                onClick={exportAll}
                disabled={exporting}
                className="w-full brutal-btn bg-accent text-accent-foreground py-4 flex items-center justify-center gap-2 text-lg font-bold"
              >
                {exporting ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    {lang === 'vi' ? `Đang xuất... ${exportProgress}%` : `Exporting... ${exportProgress}%`}
                  </>
                ) : (
                  <>
                    <Download className="w-5 h-5" />
                    {lang === 'vi' ? `Xuất ${isPro ? quotes.length : Math.min(quotes.length, 5)} Quote(s)` : `Export ${isPro ? quotes.length : Math.min(quotes.length, 5)} Quote(s)`}
                  </>
                )}
              </button>
              
              {!isPro && quotes.length > 5 && (
                <p className="text-center text-sm text-muted-foreground">
                  <Crown className="w-4 h-4 inline mr-1 text-accent" />
                  {lang === 'vi' ? 'Nâng cấp Pro để xuất tất cả' : 'Upgrade to Pro to export all'}
                </p>
              )}
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
}
