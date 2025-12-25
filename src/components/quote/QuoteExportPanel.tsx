import { useEffect, useState } from 'react';
import { Copy, Share2, Check, Crown, Download, FileImage } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { exportFormats, fileFormats, FileFormat } from '@/types/quote';

interface QuoteExportPanelProps {
  fileFormat: FileFormat;
  onFileFormatChange: (format: FileFormat) => void;
  customWidth: number;
  customHeight: number;
  onCustomWidthChange: (width: number) => void;
  onCustomHeightChange: (height: number) => void;
  onCustomWidthDraftChange: (width: string) => void;
  onCustomHeightDraftChange: (height: string) => void;
  selectedExportFormatId: typeof exportFormats[number]['id'];
  onSelectExportFormatId: (id: typeof exportFormats[number]['id']) => void;
  previewMode: 'fit' | 'fill';
  onPreviewModeChange: (mode: 'fit' | 'fill') => void;
  onUseCustomPreviewChange: (use: boolean) => void;
  onExport: (format: typeof exportFormats[0]) => void;
  onCustomExport: () => void;
  onCopy: () => void;
  onShare: () => void;
  exporting: boolean;
  copied: boolean;
}

export function QuoteExportPanel({
  fileFormat,
  onFileFormatChange,
  customWidth,
  customHeight,
  onCustomWidthChange,
  onCustomHeightChange,
  onCustomWidthDraftChange,
  onCustomHeightDraftChange,
  selectedExportFormatId,
  onSelectExportFormatId,
  previewMode,
  onPreviewModeChange,
  onUseCustomPreviewChange,
  onExport,
  onCustomExport,
  onCopy,
  onShare,
  exporting,
  copied
}: QuoteExportPanelProps) {
  const { lang, t } = useLanguage();
  const selectedExportFormat = exportFormats.find((f) => f.id === selectedExportFormatId) ?? exportFormats[0];

  const [widthInput, setWidthInput] = useState(String(customWidth));
  const [heightInput, setHeightInput] = useState(String(customHeight));

  useEffect(() => {
    setWidthInput(String(customWidth));
  }, [customWidth]);

  useEffect(() => {
    setHeightInput(String(customHeight));
  }, [customHeight]);

  const commitWidth = () => {
    const raw = widthInput.trim();
    if (!raw) {
      setWidthInput(String(customWidth));
      onCustomWidthDraftChange(String(customWidth));
      return;
    }
    const val = Number(raw);
    if (Number.isNaN(val)) {
      setWidthInput(String(customWidth));
      return;
    }
    const clamped = Math.min(4096, Math.max(100, Math.round(val)));
    onCustomWidthChange(clamped);
    setWidthInput(String(clamped));
    onCustomWidthDraftChange(String(clamped));
  };

  const commitHeight = () => {
    const raw = heightInput.trim();
    if (!raw) {
      setHeightInput(String(customHeight));
      onCustomHeightDraftChange(String(customHeight));
      return;
    }
    const val = Number(raw);
    if (Number.isNaN(val)) {
      setHeightInput(String(customHeight));
      return;
    }
    const clamped = Math.min(4096, Math.max(100, Math.round(val)));
    onCustomHeightChange(clamped);
    setHeightInput(String(clamped));
    onCustomHeightDraftChange(String(clamped));
  };

  return (
    <div className="brutal-card space-y-4">
      <h3 className="font-heading font-bold text-lg uppercase tracking-wider">{t.generator.exportTitle}</h3>
      
      {/* File Format Selection */}
      <div className="flex items-center gap-2">
        <FileImage className="w-4 h-4 text-muted-foreground" />
        <span className="text-sm font-body">{lang === 'vi' ? 'Định dạng:' : 'Format:'}</span>
        <div className="flex gap-1">
          {fileFormats.map(f => (
            <button
              key={f.id}
              onClick={() => onFileFormatChange(f.id)}
              className={`brutal-btn py-1 px-3 text-xs ${fileFormat === f.id ? 'bg-accent text-accent-foreground' : 'bg-muted text-muted-foreground'}`}
            >
              {f.name}
            </button>
          ))}
        </div>
      </div>
      
      <div className="grid grid-cols-2 gap-2">
        {exportFormats.map(format => {
          const Icon = format.icon;
          const isPro = format.id === '4k';
          const isSelected = format.id === selectedExportFormatId;
          return (
            <button 
              key={format.id} 
              onClick={() => {
                onUseCustomPreviewChange(false);
                onSelectExportFormatId(format.id);
              }} 
              disabled={exporting} 
              className={`brutal-btn py-3 px-3 flex items-center gap-2 text-sm ${
                isSelected ? 'bg-foreground text-background' : ''
              } ${!isSelected && isPro ? 'bg-secondary text-secondary-foreground' : ''}`}
            >
              <Icon className="w-4 h-4" />
              <div className="text-left">
                <div className="font-bold">{lang === 'vi' ? format.nameVi : format.name}</div>
                <div className="text-xs opacity-70">{format.size}</div>
              </div>
              {isPro && <Crown className="w-3 h-3 ml-auto" />}
            </button>
          );
        })}
      </div>

      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => onPreviewModeChange('fit')}
          disabled={exporting}
          className={`flex-1 brutal-btn py-2 text-xs ${previewMode === 'fit' ? 'bg-foreground text-background' : ''}`}
        >
          Fit
        </button>
        <button
          type="button"
          onClick={() => onPreviewModeChange('fill')}
          disabled={exporting}
          className={`flex-1 brutal-btn py-2 text-xs ${previewMode === 'fill' ? 'bg-foreground text-background' : ''}`}
        >
          Fill
        </button>
      </div>

      <button
        onClick={() => onExport(selectedExportFormat)}
        disabled={exporting}
        className="w-full brutal-btn py-3 flex items-center justify-center gap-2 bg-accent text-accent-foreground"
      >
        <Download className="w-4 h-4" />
        {lang === 'vi' ? `Xuất: ${selectedExportFormat.nameVi}` : `Export: ${selectedExportFormat.name}`}
      </button>

      {/* Custom Size */}
      <div className="pt-4 border-t-2 border-muted space-y-3">
        <h4 className="font-heading font-bold text-sm uppercase">{t.generator.customSize}</h4>
        <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="text-xs text-muted-foreground">{t.generator.width}</label>
                    <input 
                      type="number" 
                      value={widthInput} 
                      onChange={e => {
                        onUseCustomPreviewChange(true);
                        setWidthInput(e.target.value);
                        onCustomWidthDraftChange(e.target.value);
                      }} 
                      onFocus={() => onUseCustomPreviewChange(true)}
                      onBlur={commitWidth}
                      className="brutal-input w-full text-sm" 
                      min={100} 
                      max={4096} 
                    />
                  </div>
                  <div>
                    <label className="text-xs text-muted-foreground">{t.generator.height}</label>
                    <input 
                      type="number" 
                      value={heightInput} 
                      onChange={e => {
                        onUseCustomPreviewChange(true);
                        setHeightInput(e.target.value);
                        onCustomHeightDraftChange(e.target.value);
                      }} 
                      onFocus={() => onUseCustomPreviewChange(true)}
                      onBlur={commitHeight}
                      className="brutal-input w-full text-sm" 
                      min={100} 
                      max={4096} 
                    />
                  </div>
        </div>
        <button
          onClick={() => {
            commitWidth();
            commitHeight();
            onCustomExport();
          }}
          disabled={exporting}
          className="w-full brutal-btn flex items-center justify-center gap-2"
        >
          <Download className="w-4 h-4" />
          {t.generator.exportCustom}
        </button>
      </div>

      {/* Quick Actions */}
      <div className="flex gap-2 pt-4 border-t-2 border-muted">
        <button onClick={onCopy} className="flex-1 brutal-btn py-3 flex items-center justify-center gap-2">
          {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
          {copied ? t.generator.copied : t.generator.copy}
        </button>
        <button onClick={onShare} className="flex-1 brutal-btn py-3 flex items-center justify-center gap-2 bg-accent text-accent-foreground">
          <Share2 className="w-4 h-4" />
          {t.generator.share}
        </button>
      </div>
    </div>
  );
}
