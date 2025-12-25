import { useState, useCallback } from 'react';
import { Quote, TemplateStyleId, ColorSchemeId, FontId, getRandomQuote, staticQuotes, calculateTrendingScore } from '@/types/quote';

export function useQuoteStore() {
  const [currentQuote, setCurrentQuote] = useState<Quote>(staticQuotes[0]);
  const [savedQuotes, setSavedQuotes] = useState<Quote[]>([]);
  const [templateStyle, setTemplateStyle] = useState<TemplateStyleId>('paper');
  const [colorSchemeId, setColorSchemeId] = useState<ColorSchemeId>('mono');
  const [fontSize, setFontSize] = useState(32);
  const [fontId, setFontId] = useState<FontId>('default');
  const [alignment, setAlignment] = useState<'left' | 'center' | 'right'>('center');

  const handleRandom = useCallback(() => {
    const newQuote = getRandomQuote();
    setCurrentQuote(newQuote);
  }, []);

  const handleSave = useCallback(() => {
    setSavedQuotes(prev => {
      const exists = prev.some(q => q.text === currentQuote.text);
      if (exists) return prev;
      return [...prev, { ...currentQuote, saves: (currentQuote.saves || 0) + 1 }];
    });
  }, [currentQuote]);

  const handleShare = useCallback(() => {
    setCurrentQuote(prev => ({
      ...prev,
      shares: (prev.shares || 0) + 1
    }));
  }, []);

  const getTrendingQuotes = useCallback((period: 'today' | 'week' = 'today') => {
    // In production, this would fetch from database
    const quotesWithScores = staticQuotes.map((q, i) => ({
      ...q,
      id: `quote-${i}`,
      views: Math.floor(Math.random() * 1000),
      saves: Math.floor(Math.random() * 100),
      shares: Math.floor(Math.random() * 50),
    }));
    
    return quotesWithScores
      .sort((a, b) => calculateTrendingScore(b) - calculateTrendingScore(a))
      .slice(0, 5);
  }, []);

  const getQuoteOfDay = useCallback((): Quote => {
    const today = new Date();
    const dayIndex = today.getDate() % staticQuotes.length;
    return staticQuotes[dayIndex];
  }, []);

  return {
    currentQuote,
    setCurrentQuote,
    savedQuotes,
    templateStyle,
    setTemplateStyle,
    colorSchemeId,
    setColorSchemeId,
    fontSize,
    setFontSize,
    fontId,
    setFontId,
    alignment,
    setAlignment,
    handleRandom,
    handleSave,
    handleShare,
    getTrendingQuotes,
    getQuoteOfDay,
  };
}
