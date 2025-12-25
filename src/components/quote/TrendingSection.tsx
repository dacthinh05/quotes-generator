import { useState } from 'react';
import { Flame, TrendingUp } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Quote, calculateTrendingScore } from '@/types/quote';

interface TrendingSectionProps {
  quotes: Quote[];
  onSelectQuote: (quote: Quote) => void;
}

export function TrendingSection({ quotes, onSelectQuote }: TrendingSectionProps) {
  const { t } = useLanguage();
  const [period, setPeriod] = useState<'today' | 'week'>('today');

  const sortedQuotes = [...quotes]
    .sort((a, b) => calculateTrendingScore(b) - calculateTrendingScore(a))
    .slice(0, 5);

  return (
    <section className="brutal-card">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-heading font-bold text-lg uppercase flex items-center gap-2">
          <Flame className="w-5 h-5 text-accent" />
          {t.quote.trending}
        </h3>
        <div className="flex gap-1">
          <button
            onClick={() => setPeriod('today')}
            className={`brutal-btn py-1 px-3 text-xs ${
              period === 'today' ? 'bg-accent text-accent-foreground' : 'bg-muted text-muted-foreground'
            }`}
          >
            {t.quote.trendingToday}
          </button>
          <button
            onClick={() => setPeriod('week')}
            className={`brutal-btn py-1 px-3 text-xs ${
              period === 'week' ? 'bg-accent text-accent-foreground' : 'bg-muted text-muted-foreground'
            }`}
          >
            {t.quote.trendingWeek}
          </button>
        </div>
      </div>

      <div className="space-y-2">
        {sortedQuotes.map((quote, index) => {
          const score = calculateTrendingScore(quote);
          return (
            <button
              key={quote.id || index}
              onClick={() => onSelectQuote(quote)}
              className="w-full text-left p-3 border-2 border-muted hover:border-accent transition-colors bg-background group"
            >
              <div className="flex items-start gap-3">
                <div className={`flex-shrink-0 w-8 h-8 flex items-center justify-center font-display text-lg ${
                  index === 0 ? 'bg-accent text-accent-foreground' : 'bg-muted'
                }`}>
                  {index + 1}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-body text-sm leading-relaxed line-clamp-2 group-hover:text-accent transition-colors">
                    "{quote.text}"
                  </p>
                  <div className="flex items-center justify-between mt-1">
                    <p className="text-xs text-muted-foreground">— {quote.author}</p>
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <TrendingUp className="w-3 h-3" />
                      {score.toLocaleString()}
                    </div>
                  </div>
                </div>
                {index === 0 && (
                  <div className="flex-shrink-0">
                    <span className="text-lg">🔥</span>
                  </div>
                )}
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
