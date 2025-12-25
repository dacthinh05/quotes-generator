import { useRef, useState } from 'react';
import { Shuffle, Bookmark, Share2, Palette, Flame } from 'lucide-react';
import { Quote, ColorSchemeId, TemplateStyleId, getScheme, fontOptions, FontId } from '@/types/quote';
import { QuoteCanvas } from './QuoteCanvas';
import { useLanguage } from '@/contexts/LanguageContext';

interface QuoteCardProps {
  quote: Quote;
  templateStyle: TemplateStyleId;
  colorSchemeId: ColorSchemeId;
  fontSize: number;
  fontId: FontId;
  alignment: 'left' | 'center' | 'right';
  onRandom?: () => void;
  onSave?: () => void;
  onShare?: () => void;
  onChangeTemplate?: () => void;
  isTrending?: boolean;
  trendingScore?: number;
}

export function QuoteCard({
  quote,
  templateStyle,
  colorSchemeId,
  fontSize,
  fontId,
  alignment,
  onRandom,
  onSave,
  onShare,
  onChangeTemplate,
  isTrending,
  trendingScore,
}: QuoteCardProps) {
  const { t } = useLanguage();
  const canvasRef = useRef<HTMLDivElement>(null);
  const [isSaved, setIsSaved] = useState(false);
  const colorScheme = getScheme(colorSchemeId);
  const selectedFont = fontOptions.find(f => f.id === fontId) || fontOptions[0];

  const handleSave = () => {
    setIsSaved(true);
    onSave?.();
    setTimeout(() => setIsSaved(false), 2000);
  };

  return (
    <div className="brutal-card relative">
      {isTrending && (
        <div className="absolute -top-3 -right-3 z-10 flex items-center gap-1 bg-accent text-accent-foreground px-3 py-1 border-4 border-foreground font-heading font-bold text-sm">
          <Flame className="w-4 h-4" />
          🔥
        </div>
      )}
      
      <div className="border-4 border-foreground overflow-hidden">
        <QuoteCanvas
          ref={canvasRef}
          quote={quote.text}
          author={quote.author}
          colorScheme={colorScheme}
          templateStyle={templateStyle}
          fontSize={fontSize}
          alignment={alignment}
          fontFamily={selectedFont.family}
        />
      </div>
      
      <div className="flex items-center justify-between mt-4 gap-2">
        {onRandom && (
          <button 
            onClick={onRandom}
            className="brutal-btn py-3 px-4 flex items-center gap-2 flex-1"
          >
            <Shuffle className="w-5 h-5" />
            <span className="hidden sm:inline">{t.quote.random}</span>
          </button>
        )}
        
        {onSave && (
          <button 
            onClick={handleSave}
            className={`brutal-btn py-3 px-4 flex items-center gap-2 flex-1 ${isSaved ? 'bg-accent text-accent-foreground' : ''}`}
          >
            <Bookmark className={`w-5 h-5 ${isSaved ? 'fill-current' : ''}`} />
            <span className="hidden sm:inline">{isSaved ? t.quote.saved : t.quote.save}</span>
          </button>
        )}
        
        {onShare && (
          <button 
            onClick={onShare}
            className="brutal-btn py-3 px-4 flex items-center gap-2 flex-1 bg-accent text-accent-foreground"
          >
            <Share2 className="w-5 h-5" />
            <span className="hidden sm:inline">{t.quote.share}</span>
          </button>
        )}
        
        {onChangeTemplate && (
          <button 
            onClick={onChangeTemplate}
            className="brutal-btn py-3 px-4 flex items-center gap-2"
          >
            <Palette className="w-5 h-5" />
          </button>
        )}
      </div>
    </div>
  );
}
