import { useState } from 'react';
import { Brain, Sparkles, Wand2, Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import { useLanguage } from '@/contexts/LanguageContext';
import { moods, quoteStyles, MoodId, StyleId, Quote } from '@/types/quote';
import { handleApiError, logError, getUserErrorMessage } from '@/utils/error-handler';

interface AIQuotePanelProps {
  onSelectQuote: (quote: Quote) => void;
  onAutoDesign: () => void;
}

export function AIQuotePanel({ onSelectQuote, onAutoDesign }: AIQuotePanelProps) {
  const { lang, t } = useLanguage();
  const [selectedMood, setSelectedMood] = useState<MoodId>('motivation');
  const [selectedStyle, setSelectedStyle] = useState<StyleId>('inspirational');
  const [generatedQuotes, setGeneratedQuotes] = useState<Quote[]>([]);
  const [loading, setLoading] = useState(false);

  const generateQuotes = async () => {
    setLoading(true);
    try {
      const response = await fetch('http://localhost:3001/generate-quote', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ mood: selectedMood, style: selectedStyle, count: 10 })
      });
      
      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.error || 'Failed to generate quotes');
      }
      
      if (data?.quotes && Array.isArray(data.quotes)) {
        setGeneratedQuotes(data.quotes);
        toast.success('✨ Fresh quotes generated!');
      } else {
        throw new Error('Invalid response format');
      }
    } catch (err) {
      const appError = handleApiError(err);
      logError(appError, { mood: selectedMood, style: selectedStyle });
      toast.error(getUserErrorMessage(appError));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="brutal-card space-y-4 border-foreground">
      <div className="flex items-center gap-2">
        <Brain className="w-5 h-5 text-accent" />
        <h3 className="font-heading font-bold text-lg uppercase tracking-wider">{t.ai.title}</h3>
        <span className="px-2 py-0.5 bg-accent text-accent-foreground text-xs font-bold uppercase">New</span>
      </div>

      <div className="space-y-3">
        <div>
          <label className="text-sm font-body text-muted-foreground mb-2 block">{t.ai.pickVibe}</label>
          <div className="grid grid-cols-3 gap-2">
            {moods.map(m => (
              <button 
                key={m.id} 
                onClick={() => setSelectedMood(m.id)} 
                className={`brutal-btn py-2 px-2 text-xs flex items-center justify-center gap-1 ${selectedMood === m.id ? 'bg-accent text-accent-foreground' : 'bg-muted text-muted-foreground'}`}
              >
                <span>{m.emoji}</span>
                <span className="hidden sm:inline">{lang === 'vi' ? m.nameVi : m.name}</span>
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="text-sm font-body text-muted-foreground mb-2 block">{t.ai.quoteStyle}</label>
          <div className="flex flex-wrap gap-2">
            {quoteStyles.map(s => (
              <button 
                key={s.id} 
                onClick={() => setSelectedStyle(s.id)} 
                className={`brutal-btn py-1.5 px-3 text-xs ${selectedStyle === s.id ? 'bg-accent text-accent-foreground' : 'bg-muted text-muted-foreground'}`}
              >
                {lang === 'vi' ? s.nameVi : s.name}
              </button>
            ))}
          </div>
        </div>

        <button onClick={generateQuotes} disabled={loading} className="w-full brutal-btn bg-accent text-accent-foreground flex items-center justify-center gap-2 py-3">
          {loading ? <><Loader2 className="w-4 h-4 animate-spin" />{t.ai.generating}</> : <><Sparkles className="w-4 h-4" />{t.ai.generate}</>}
        </button>
      </div>

      {generatedQuotes.length > 0 && (
        <div className="space-y-2 pt-2 border-t-2 border-muted">
          <p className="text-xs font-body text-muted-foreground">{t.ai.clickToUse}</p>
          {generatedQuotes.map((q, i) => (
            <button key={i} onClick={() => onSelectQuote(q)} className="w-full text-left p-3 border-2 border-muted hover:border-accent transition-colors bg-background">
              <p className="font-body text-sm leading-relaxed">"{q.text}"</p>
              <p className="text-xs text-muted-foreground mt-1">— {q.author}</p>
            </button>
          ))}
        </div>
      )}

      <button onClick={onAutoDesign} className="w-full brutal-btn bg-secondary text-secondary-foreground flex items-center justify-center gap-2">
        <Wand2 className="w-4 h-4" />
        {t.ai.autoDesign}
      </button>
    </div>
  );
}
