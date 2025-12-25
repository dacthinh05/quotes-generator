import { useState, useRef, useEffect, useCallback } from 'react';
import { Crown, Loader2, FileStack, Layers } from 'lucide-react';
import { Link, useSearchParams } from 'react-router-dom';
import { toast } from 'sonner';
import { supabase } from '@/integrations/supabase/client';
import { useLanguage } from '@/contexts/LanguageContext';
import { useAuth } from '@/contexts/AuthContext';
import { QuoteCanvas } from '@/components/quote/QuoteCanvas';
import { TemplateLibraryModal, type TemplatePreset } from '@/components/quote/TemplateLibraryModal';
import { AIQuotePanel } from '@/components/quote/AIQuotePanel';
import { BulkModePanel, BulkQuote } from '@/components/quote/BulkModePanel';
import { QuoteInputPanel } from '@/components/quote/QuoteInputPanel';
import { QuoteControlsPanel } from '@/components/quote/QuoteControlsPanel';
import { QuoteExportPanel } from '@/components/quote/QuoteExportPanel';
import { 
  colorSchemes, 
  templateStyles, 
  fontOptions, 
  exportFormats, 
  getScheme,
  getRandomQuote,
  ColorScheme,
  ColorSchemeId,
  TemplateStyleId,
  FontId,
  Quote,
  fileFormats,
  FileFormat
} from '@/types/quote';
import { exportQuoteCanvas, exportCustomSize, copyToClipboard, shareQuote, exportBulkQuotes } from '@/utils/quote-export';
import { handleApiError, logError, getUserErrorMessage, validateQuote, validateAuthor } from '@/utils/error-handler';
import type { Database } from '@/integrations/supabase/types';

export function QuoteGenerator() {
  const { lang, t } = useLanguage();
  const { isPro, devProMode } = useAuth();
  const [searchParams, setSearchParams] = useSearchParams();
  const canvasRef = useRef<HTMLDivElement>(null);
  const [quote, setQuote] = useState('The only way to do great work is to love what you do.');
  const [author, setAuthor] = useState('Steve Jobs');
  const [templateStyle, setTemplateStyle] = useState<TemplateStyleId>('paper');
  const [colorSchemeId, setColorSchemeId] = useState<ColorSchemeId>('mono');
  const [fontSize, setFontSize] = useState(32);
  const [fontId, setFontId] = useState<FontId>('default');
  const [alignment, setAlignment] = useState<'left' | 'center' | 'right'>('center');
  const [exporting, setExporting] = useState(false);
  const [copied, setCopied] = useState(false);
  const [autoDesigning, setAutoDesigning] = useState(false);
  const [customWidth, setCustomWidth] = useState(1080);
  const [customHeight, setCustomHeight] = useState(1080);
  const [fileFormat, setFileFormat] = useState<FileFormat>('png');
  const [useCustomColors, setUseCustomColors] = useState(false);
  const [customQuoteColor, setCustomQuoteColor] = useState('#FFFFFF');
  const [customAuthorColor, setCustomAuthorColor] = useState('#8B5CF6');
  const [customScheme, setCustomScheme] = useState<ColorScheme | null>(null);
  const [previewExportFormatId, setPreviewExportFormatId] = useState<(typeof exportFormats)[number]['id']>(exportFormats[0].id);
  const [previewMode, setPreviewMode] = useState<'fit' | 'fill'>('fit');
  const [useCustomPreview, setUseCustomPreview] = useState(false);
  const [customWidthDraft, setCustomWidthDraft] = useState(String(customWidth));
  const [customHeightDraft, setCustomHeightDraft] = useState(String(customHeight));

  const templateModalOpen = searchParams.get('modal') === 'templates';
  
  // Bulk Mode States
  const [bulkMode, setBulkMode] = useState(false);
  const [bulkQuotes, setBulkQuotes] = useState<BulkQuote[]>([]);
  const [currentBulkIndex, setCurrentBulkIndex] = useState(0);
  const [bulkExporting, setBulkExporting] = useState(false);
  const [bulkExportProgress, setBulkExportProgress] = useState(0);
  
  const colorScheme = customScheme ?? getScheme(colorSchemeId);
  const selectedFont = fontOptions.find(f => f.id === fontId) || fontOptions[0];
  const charCount = quote.length;
  const previewExportFormat = exportFormats.find((f) => f.id === previewExportFormatId) ?? exportFormats[0];

  const previewCustomWidth = Number(customWidthDraft);
  const previewCustomHeight = Number(customHeightDraft);
  const previewWidth = useCustomPreview && Number.isFinite(previewCustomWidth) && previewCustomWidth > 0 ? previewCustomWidth : previewExportFormat.width;
  const previewHeight = useCustomPreview && Number.isFinite(previewCustomHeight) && previewCustomHeight > 0 ? previewCustomHeight : previewExportFormat.height;

  type UserTemplateRow = Database['public']['Tables']['user_templates']['Row'];

  const applyUserTemplate = useCallback((tmpl: UserTemplateRow) => {
    const bgType = tmpl.bg_type ?? 'solid';
    const bg1 = tmpl.bg_color1 ?? '#FFFFFF';
    const bg2 = tmpl.bg_color2 ?? '#000000';

    setCustomScheme({
      id: 'custom' as ColorSchemeId,
      name: 'Custom',
      bg: bgType === 'gradient' ? `linear-gradient(135deg, ${bg1}, ${bg2})` : bg1,
      accent: tmpl.accent_color ?? '#8B5CF6',
      text: tmpl.text_color ?? '#FFFFFF',
    });

    setUseCustomColors(true);
    setCustomQuoteColor(tmpl.text_color ?? '#FFFFFF');
    setCustomAuthorColor(tmpl.accent_color ?? '#8B5CF6');

    const nextFontId = (tmpl.font_id ?? 'default') as FontId;
    if (fontOptions.some((f) => f.id === nextFontId)) {
      setFontId(nextFontId);
    }

    if (typeof tmpl.font_size === 'number') {
      setFontSize(Math.min(64, Math.max(16, tmpl.font_size)));
    }

    const nextAlignment = tmpl.alignment as 'left' | 'center' | 'right' | null;
    if (nextAlignment === 'left' || nextAlignment === 'center' || nextAlignment === 'right') {
      setAlignment(nextAlignment);
    }
  }, []);

  const applyPreset = useCallback((preset: TemplatePreset) => {
    setUseCustomColors(false);
    setCustomScheme(null);

    const nextScheme = getScheme(preset.colorSchemeId);
    setCustomQuoteColor(nextScheme.text);
    setCustomAuthorColor(nextScheme.accent);

    setTemplateStyle(preset.templateStyle);
    setColorSchemeId(preset.colorSchemeId);
    setFontId(preset.fontId);
    setFontSize(Math.min(64, Math.max(16, preset.fontSize)));
    setAlignment(preset.alignment);
  }, []);

  const handleKeyPress = useCallback((e: KeyboardEvent) => {
    const target = e.target as HTMLElement;
    if (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA') return;
    
    const num = parseInt(e.key);
    if (num >= 1 && num <= 8 && colorSchemes[num - 1]) {
      setColorSchemeId(colorSchemes[num - 1].id);
    }
  }, []);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [handleKeyPress]);

  useEffect(() => {
    const requestedTemplate = searchParams.get('template') ?? localStorage.getItem('selectedTemplateId');
    const requestedScheme = searchParams.get('scheme') ?? localStorage.getItem('selectedSchemeId');

    if (requestedTemplate) {
      const tmpl = templateStyles.find((t) => t.id === requestedTemplate);
      if (tmpl) {
        if (tmpl.pro && !isPro) {
          toast.error(
            lang === 'vi'
              ? 'Template này cần Pro. Hãy nâng cấp để sử dụng.'
              : 'This template requires Pro. Please upgrade to use it.'
          );
        } else {
          setTemplateStyle(tmpl.id);
        }
      }
    }

    if (requestedScheme) {
      const scheme = colorSchemes.find((c) => c.id === requestedScheme);
      if (scheme) {
        setColorSchemeId(scheme.id);
      }
    }
  }, [isPro, lang, searchParams]);

  useEffect(() => {
    const templateId = searchParams.get('templateId');
    if (!templateId) return;

    let cancelled = false;

    const fetchAndApply = async () => {
      try {
        const { data, error } = await supabase
          .from('user_templates')
          .select('*')
          .eq('id', templateId)
          .maybeSingle();

        if (error) throw error;
        if (!data) {
          toast.error(lang === 'vi' ? 'Không tìm thấy template' : 'Template not found');
          return;
        }

        if (cancelled) return;
        applyUserTemplate(data);
        toast.success(lang === 'vi' ? 'Đã áp dụng template' : 'Template applied');

        setSearchParams((prev) => {
          const next = new URLSearchParams(prev);
          next.delete('templateId');
          return next;
        });
      } catch (e) {
        toast.error(lang === 'vi' ? 'Không áp dụng được template' : 'Failed to apply template');
      }
    };

    fetchAndApply();

    return () => {
      cancelled = true;
    };
  }, [applyUserTemplate, lang, searchParams, setSearchParams]);

  const handleRandom = () => {
    const r = getRandomQuote();
    setQuote(r.text);
    setAuthor(r.author);
  };

  const handleSelectQuote = (q: Quote) => {
    setQuote(q.text);
    setAuthor(q.author);
    toast.success('Quote selected!');
  };

  // Bulk Mode Functions
  const handleBulkFileUpload = (quotes: BulkQuote[]) => {
    setBulkQuotes(quotes);
    setCurrentBulkIndex(0);
    if (quotes.length > 0) {
      setQuote(quotes[0].text);
      setAuthor(quotes[0].author);
    }
  };

  const navigateBulkQuote = (direction: 'prev' | 'next') => {
    if (bulkQuotes.length === 0) return;
    
    const newIndex = direction === 'next' 
      ? Math.min(currentBulkIndex + 1, bulkQuotes.length - 1)
      : Math.max(currentBulkIndex - 1, 0);
    
    setCurrentBulkIndex(newIndex);
    setQuote(bulkQuotes[newIndex].text);
    setAuthor(bulkQuotes[newIndex].author);
  };

  const selectBulkQuote = (index: number) => {
    setCurrentBulkIndex(index);
    setQuote(bulkQuotes[index].text);
    setAuthor(bulkQuotes[index].author);
  };

  const updateCurrentBulkQuote = useCallback(() => {
    if (bulkQuotes.length > 0) {
      setBulkQuotes(prev => prev.map((q, i) => 
        i === currentBulkIndex ? { ...q, text: quote, author } : q
      ));
    }
  }, [author, bulkQuotes.length, currentBulkIndex, quote]);

  useEffect(() => {
    if (bulkMode && bulkQuotes.length > 0) {
      updateCurrentBulkQuote();
    }
  }, [bulkMode, bulkQuotes.length, updateCurrentBulkQuote]);

  const exportAllBulkQuotes = async () => {
    if (!canvasRef.current || bulkQuotes.length === 0) return;
    
    const maxExport = isPro ? bulkQuotes.length : Math.min(5, bulkQuotes.length);
    
    if (!isPro && bulkQuotes.length > 5) {
      toast.error(lang === 'vi' ? 'Free chỉ xuất được 5 quotes. Bật VIP để xuất tất cả!' : 'Free accounts can export 5 quotes. Enable VIP for unlimited!');
    }
    
    setBulkExporting(true);
    setBulkExportProgress(0);
    
    await exportBulkQuotes(
      canvasRef,
      bulkQuotes,
      fileFormat,
      (progress) => setBulkExportProgress(progress),
      (q, a) => {
        setQuote(q);
        setAuthor(a);
      },
      maxExport
    );
    
    setBulkExporting(false);
    setBulkExportProgress(0);
  };

  const clearBulkQuotes = () => {
    setBulkQuotes([]);
    setCurrentBulkIndex(0);
    toast.success(lang === 'vi' ? 'Đã xóa danh sách' : 'List cleared');
  };

  const handleAutoDesign = async () => {
    try {
      validateQuote(quote);
      if (author) {
        validateAuthor(author);
      }
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Invalid input');
      return;
    }

    setAutoDesigning(true);
    try {
      const { data, error } = await supabase.functions.invoke('auto-design', { body: { quote, author } });
      if (error) throw error;
      
      if (data?.suggestion) {
        const s = data.suggestion;
        if (s.template && templateStyles.some(t => t.id === s.template)) setTemplateStyle(s.template);
        if (s.colorScheme && colorSchemes.some(c => c.id === s.colorScheme)) setColorSchemeId(s.colorScheme);
        if (s.fontSize) setFontSize(Math.min(64, Math.max(16, s.fontSize)));
        if (s.alignment) setAlignment(s.alignment);
        toast.success(`🎨 ${s.reasoning || 'AI designed your quote!'}`);
      }
    } catch (err) {
      const appError = handleApiError(err);
      logError(appError, { action: 'autoDesign', quoteLength: quote.length });
      toast.error(getUserErrorMessage(appError));
    } finally {
      setAutoDesigning(false);
    }
  };

  const handleExport = async (format: typeof exportFormats[0]) => {
    setExporting(true);
    try {
      await exportQuoteCanvas(canvasRef, format, fileFormat);
    } catch (err) {
      // Error already handled in exportQuoteCanvas
      logError(err instanceof Error ? err : new Error('Export failed'), { format: format.id });
    } finally {
      setExporting(false);
    }
  };

  const handleCopy = async () => {
    try {
      await copyToClipboard(canvasRef);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Copy failed:', err);
    }
  };

  const handleShare = async () => {
    try {
      await shareQuote(canvasRef);
    } catch (err) {
      console.error('Share failed:', err);
    }
  };

  const handleCustomExport = async () => {
    setExporting(true);
    try {
      await exportCustomSize(canvasRef, customWidth, customHeight, fileFormat);
    } catch (err) {
      console.error('Export failed:', err);
      toast.error('Export failed');
    } finally {
      setExporting(false);
    }
  };

  return (
    <section id="generator" className="py-8 px-4 noise-bg">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8">
          <h2 className="font-display text-3xl md:text-5xl uppercase mb-2">{t.generator.title}</h2>
          <p className="font-body text-lg text-muted-foreground">{t.generator.subtitle}</p>
          
          {/* VIP Status & Quick Links */}
          <div className="flex items-center justify-center gap-3 mt-4 flex-wrap">
            {isPro && (
              <span className="inline-flex items-center gap-1 px-3 py-1 bg-accent text-accent-foreground text-xs font-bold uppercase border-2 border-foreground">
                <Crown className="w-3 h-3" />
                {devProMode ? 'VIP Test Mode' : 'VIP Pro'}
              </span>
            )}
            <button
              type="button"
              onClick={() => {
                setSearchParams((prev) => {
                  const next = new URLSearchParams(prev);
                  next.set('modal', 'templates');
                  return next;
                });
              }}
              className="inline-flex items-center gap-1 px-3 py-1 bg-foreground text-background text-xs font-bold uppercase border-2 border-foreground hover:-translate-y-0.5 transition-transform"
            >
              {lang === 'vi' ? 'Chọn Template' : 'Choose Template'}
            </button>
            <Link 
              to="/bulk" 
              className="inline-flex items-center gap-1 px-3 py-1 bg-secondary text-secondary-foreground text-xs font-bold uppercase border-2 border-foreground hover:-translate-y-0.5 transition-transform"
            >
              <FileStack className="w-3 h-3" />
              Bulk Quotes
            </Link>
            <Link 
              to="/mockup" 
              className="inline-flex items-center gap-1 px-3 py-1 bg-muted text-muted-foreground text-xs font-bold uppercase border-2 border-foreground hover:-translate-y-0.5 transition-transform"
            >
              <Layers className="w-3 h-3" />
              Mockups
            </Link>
          </div>
        </div>

        <TemplateLibraryModal
          open={templateModalOpen}
          onOpenChange={(open) => {
            setSearchParams((prev) => {
              const next = new URLSearchParams(prev);
              if (open) {
                next.set('modal', 'templates');
              } else {
                next.delete('modal');
              }
              return next;
            });
          }}
          selectedTemplate={templateStyle}
          selectedColorScheme={colorSchemeId}
          onSelectTemplate={setTemplateStyle}
          onSelectColorScheme={setColorSchemeId}
          onApplyPreset={applyPreset}
          onApplyUserTemplate={applyUserTemplate}
          quote={quote}
          author={author}
          fontSize={fontSize}
          alignment={alignment}
          fontFamily={selectedFont.family}
          isPro={isPro}
        />

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Preview */}
          <div className="order-2 lg:order-1">
            <div className="sticky top-20 brutal-card p-4">
              <h3 className="font-heading font-bold text-lg uppercase tracking-wider mb-4 flex items-center gap-2">
                {t.generator.preview}
                {autoDesigning && <Loader2 className="w-4 h-4 animate-spin text-accent" />}
              </h3>
              <div className="border-4 border-foreground overflow-hidden">
                <div className="w-full bg-background" style={{ aspectRatio: `${previewWidth} / ${previewHeight}` }}>
                  <div
                    className="w-full h-full"
                    style={{
                      transform: previewMode === 'fill' ? 'scale(1.15)' : 'scale(1)',
                      transformOrigin: 'center',
                    }}
                  >
                    <QuoteCanvas 
                      ref={canvasRef} 
                      quote={quote} 
                      author={author} 
                      colorScheme={colorScheme} 
                      templateStyle={templateStyle} 
                      alignment={alignment} 
                      fontFamily={selectedFont.family}
                      customQuoteColor={useCustomColors ? customQuoteColor : undefined}
                      customAuthorColor={useCustomColors ? customAuthorColor : undefined}
                      square={false}
                      fontSize={fontSize}
                    />
                  </div>
                </div>
              </div>
              <div className="mt-2 text-xs text-muted-foreground">
                {useCustomPreview
                  ? (lang === 'vi' ? `Khung preview: Custom (${previewWidth}×${previewHeight})` : `Preview frame: Custom (${previewWidth}×${previewHeight})`)
                  : (lang === 'vi'
                      ? `Khung preview: ${previewExportFormat.nameVi} (${previewExportFormat.size})`
                      : `Preview frame: ${previewExportFormat.name} (${previewExportFormat.size})`)}
              </div>
            </div>
          </div>

          {/* Controls */}
          <div className="order-1 lg:order-2 space-y-6">
            {/* Bulk Mode Toggle */}
            <div className="brutal-card space-y-4 border-foreground">
              <div className="flex items-center justify-between">
                <h3 className="font-heading font-bold text-lg uppercase tracking-wider flex items-center gap-2">
                  <FileStack className="w-5 h-5" />
                  Bulk Mode
                </h3>
                <button 
                  onClick={() => setBulkMode(!bulkMode)}
                  className={`brutal-btn py-1 px-3 text-xs ${bulkMode ? 'bg-accent text-accent-foreground' : 'bg-muted text-muted-foreground'}`}
                >
                  {bulkMode ? 'ON' : 'OFF'}
                </button>
              </div>
            </div>

            {/* Bulk Mode Panel */}
            {bulkMode && (
              <BulkModePanel
                bulkQuotes={bulkQuotes}
                currentIndex={currentBulkIndex}
                onFileUpload={handleBulkFileUpload}
                onNavigate={navigateBulkQuote}
                onSelectQuote={selectBulkQuote}
                onExportAll={exportAllBulkQuotes}
                onClear={clearBulkQuotes}
                exporting={bulkExporting}
                exportProgress={bulkExportProgress}
              />
            )}

            {/* AI Panel */}
            <AIQuotePanel onSelectQuote={handleSelectQuote} onAutoDesign={handleAutoDesign} />

            {/* Manual Quote Input */}
            <QuoteInputPanel
              quote={quote}
              author={author}
              onQuoteChange={setQuote}
              onAuthorChange={setAuthor}
              onRandom={handleRandom}
              charCount={charCount}
            />

            {/* Controls */}
            <QuoteControlsPanel
              templateStyle={templateStyle}
              onTemplateChange={setTemplateStyle}
              fontId={fontId}
              onFontChange={setFontId}
              colorSchemeId={colorSchemeId}
              onColorSchemeChange={setColorSchemeId}
              fontSize={fontSize}
              onFontSizeChange={setFontSize}
              alignment={alignment}
              onAlignmentChange={setAlignment}
              useCustomColors={useCustomColors}
              onUseCustomColorsChange={setUseCustomColors}
              customQuoteColor={customQuoteColor}
              onCustomQuoteColorChange={setCustomQuoteColor}
              customAuthorColor={customAuthorColor}
              onCustomAuthorColorChange={setCustomAuthorColor}
            />

            {/* Export */}
            <QuoteExportPanel
              fileFormat={fileFormat}
              onFileFormatChange={setFileFormat}
              customWidth={customWidth}
              customHeight={customHeight}
              onCustomWidthChange={setCustomWidth}
              onCustomHeightChange={setCustomHeight}
              onCustomWidthDraftChange={setCustomWidthDraft}
              onCustomHeightDraftChange={setCustomHeightDraft}
              onExport={handleExport}
              selectedExportFormatId={previewExportFormatId}
              onSelectExportFormatId={setPreviewExportFormatId}
              previewMode={previewMode}
              onPreviewModeChange={setPreviewMode}
              onUseCustomPreviewChange={setUseCustomPreview}
              onCustomExport={handleCustomExport}
              onCopy={handleCopy}
              onShare={handleShare}
              exporting={exporting}
              copied={copied}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
