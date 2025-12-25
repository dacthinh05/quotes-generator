import { Sparkles, Wand2, ArrowDown } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

export function HeroSection() {
  const { t } = useLanguage();
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-4 noise-bg overflow-hidden">
      <div className="absolute top-0 left-0 w-48 h-48 bg-secondary animate-pulse" />
      <div className="absolute bottom-0 right-0 w-64 h-64 bg-accent opacity-70" />
      <div className="absolute top-1/4 right-1/4 w-4 h-32 bg-foreground" />
      <div className="absolute bottom-1/3 left-1/4 w-24 h-4 bg-foreground" />
      <div className="absolute top-1/2 left-8 w-2 h-48 bg-accent opacity-50" />
      
      <div className="relative z-10 text-center max-w-5xl mx-auto">
        <div className="inline-flex items-center gap-2 border-4 border-foreground bg-secondary text-secondary-foreground px-4 py-2 mb-8 hover:translate-x-1 hover:-translate-y-1 transition-transform cursor-default">
          <Sparkles className="w-4 h-4 animate-pulse" />
          <span className="font-heading font-bold text-sm uppercase tracking-wider">{t.hero.badge}</span>
        </div>
        
        <h1 className="font-display text-5xl md:text-7xl lg:text-9xl leading-none mb-6 uppercase">
          <span className="block hover:text-accent transition-colors">{t.hero.title1}</span>
          <span className="block text-accent hover:scale-105 transition-transform inline-block">{t.hero.title2}</span>
          <span className="block hover:text-accent transition-colors">{t.hero.title3}</span>
        </h1>
        
        <p className="font-body text-xl md:text-2xl max-w-2xl mx-auto mb-12 text-muted-foreground">
          {t.hero.subtitle} <span className="text-accent font-bold">{t.hero.aiMagic}</span> and raw brutalism aesthetic.
          <span className="block mt-2 text-lg opacity-70">{t.hero.subtext}</span>
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a href="#generator" className="brutal-btn text-lg px-8 py-4 flex items-center justify-center gap-2 group">
            <Wand2 className="w-5 h-5 group-hover:rotate-12 transition-transform" />
            {t.hero.startCreating}
          </a>
          <a href="#pricing" className="brutal-btn bg-secondary text-secondary-foreground text-lg px-8 py-4 hover:bg-accent hover:text-accent-foreground transition-colors">
            {t.hero.seePricing}
          </a>
        </div>
        
        <div className="mt-16 grid grid-cols-3 gap-8 max-w-lg mx-auto">
          {[
            { value: '12', label: t.hero.templates },
            { value: '∞', label: t.hero.aiQuotes },
            { value: '4K', label: t.hero.export }
          ].map(s => (
            <div key={s.label} className="text-center group cursor-default">
              <p className="font-display text-4xl md:text-5xl group-hover:text-accent transition-colors">{s.value}</p>
              <p className="font-body text-sm uppercase tracking-wider text-muted-foreground">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
      
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <ArrowDown className="w-8 h-8" />
      </div>
    </section>
  );
}
