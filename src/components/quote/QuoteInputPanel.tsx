import { Shuffle } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Quote } from '@/types/quote';
import { validateQuote, validateAuthor } from '@/utils/error-handler';
import { toast } from 'sonner';

interface QuoteInputPanelProps {
  quote: string;
  author: string;
  onQuoteChange: (quote: string) => void;
  onAuthorChange: (author: string) => void;
  onRandom: () => void;
  charCount: number;
}

const MAX_QUOTE_LENGTH = 500;
const MAX_AUTHOR_LENGTH = 100;

export function QuoteInputPanel({
  quote,
  author,
  onQuoteChange,
  onAuthorChange,
  onRandom,
  charCount
}: QuoteInputPanelProps) {
  const { t } = useLanguage();

  return (
    <div className="brutal-card space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="font-heading font-bold text-lg uppercase tracking-wider">{t.generator.yourQuote}</h3>
        <button onClick={onRandom} className="brutal-btn py-2 px-3 text-sm flex items-center gap-2">
          <Shuffle className="w-4 h-4" />{t.generator.random}
        </button>
      </div>
      <textarea 
        value={quote} 
        onChange={e => {
          const newValue = e.target.value;
          if (newValue.length <= MAX_QUOTE_LENGTH) {
            onQuoteChange(newValue);
          } else {
            toast.error(`Quote must be ${MAX_QUOTE_LENGTH} characters or less`);
          }
        }} 
        placeholder={t.generator.placeholder} 
        className="brutal-input w-full h-32 resize-none font-body text-lg" 
        maxLength={MAX_QUOTE_LENGTH} 
      />
      <input 
        type="text" 
        value={author} 
        onChange={e => {
          const newValue = e.target.value;
          if (newValue.length <= MAX_AUTHOR_LENGTH) {
            onAuthorChange(newValue);
          } else {
            toast.error(`Author name must be ${MAX_AUTHOR_LENGTH} characters or less`);
          }
        }} 
        placeholder={t.generator.authorPlaceholder} 
        className="brutal-input w-full font-body" 
        maxLength={MAX_AUTHOR_LENGTH}
      />
      <p className="text-xs font-body text-muted-foreground">
        {charCount}/150 {t.generator.optimal} • 
        <span className={charCount <= 280 ? 'text-accent' : 'text-destructive'}> {charCount}/280 Twitter</span>
      </p>
    </div>
  );
}
