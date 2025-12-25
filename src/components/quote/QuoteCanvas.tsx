import { forwardRef } from 'react';
import { ColorScheme, TemplateStyleId } from '@/types/quote';

interface QuoteCanvasProps {
  quote: string;
  author: string;
  colorScheme: ColorScheme;
  templateStyle: TemplateStyleId;
  fontSize: number;
  alignment: 'left' | 'center' | 'right';
  fontFamily: string;
  customQuoteColor?: string;
  customAuthorColor?: string;
  square?: boolean;
}

export const QuoteCanvas = forwardRef<HTMLDivElement, QuoteCanvasProps>(({
  quote,
  author,
  colorScheme,
  templateStyle,
  fontSize,
  alignment,
  fontFamily,
  customQuoteColor,
  customAuthorColor,
  square = true
}, ref) => {
  const alignClass = alignment === 'left' ? 'text-left' : alignment === 'right' ? 'text-right' : 'text-center';
  const justifyClass = alignment === 'left' ? 'justify-start' : alignment === 'right' ? 'justify-end' : 'justify-center';
  const quoteStyle = { fontFamily: fontFamily !== 'inherit' ? fontFamily : undefined };

  const rootClassName = square
    ? 'relative w-full aspect-square overflow-hidden'
    : 'relative w-full h-full overflow-hidden';
  
  // Use custom colors if provided, otherwise use color scheme
  const quoteColor = customQuoteColor || colorScheme.text;
  const authorColor = customAuthorColor || colorScheme.accent;

  // Paper Craft
  if (templateStyle === 'paper') {
    return (
      <div ref={ref} className={rootClassName} style={{ background: colorScheme.bg }}>
        <div className="absolute inset-0 paper-texture opacity-50" />
        <div className="absolute top-8 left-8 right-8 bottom-8 border-4" style={{ borderColor: colorScheme.text, backgroundColor: colorScheme.accent, transform: 'translate(12px, 12px)' }} />
        <div className="absolute top-8 left-8 right-8 bottom-8 border-4" style={{ borderColor: colorScheme.text, backgroundColor: colorScheme.bg, transform: 'translate(6px, 6px)' }} />
        <div className="absolute top-8 left-8 right-8 bottom-8 border-4 flex flex-col justify-center p-8" style={{ borderColor: colorScheme.text, backgroundColor: colorScheme.bg }}>
          <div className="absolute top-12 left-12 text-8xl font-display leading-none opacity-30" style={{ color: authorColor }}>"</div>
          <p className={`relative z-10 font-bold leading-tight ${alignClass}`} style={{ color: quoteColor, fontSize: `${fontSize}px`, ...quoteStyle }}>{quote || 'Your quote here...'}</p>
          {author && <p className={`mt-6 font-body font-medium uppercase tracking-widest ${alignClass}`} style={{ color: authorColor, fontSize: `${fontSize * 0.4}px` }}>— {author}</p>}
        </div>
        <div className="absolute bottom-4 right-4 font-body text-xs opacity-40 uppercase tracking-wider" style={{ color: colorScheme.text }}>QUOTECRAFT</div>
      </div>
    );
  }

  // Retro Pop
  if (templateStyle === 'retro') {
    return (
      <div ref={ref} className={rootClassName} style={{ background: colorScheme.bg }}>
        <div className="absolute inset-0 halftone-bg opacity-20" style={{ color: colorScheme.text }} />
        <div className="absolute -top-20 -right-20 w-64 h-64 rounded-full border-8" style={{ borderColor: colorScheme.accent }} />
        <div className="absolute -bottom-16 -left-16 w-48 h-48 rounded-full" style={{ backgroundColor: colorScheme.accent, opacity: 0.5 }} />
        <div className="absolute inset-8 flex flex-col justify-center p-8">
          <p className={`font-display font-black leading-tight ${alignClass}`} style={{ color: quoteColor, fontSize: `${fontSize}px`, textShadow: `3px 3px 0 ${authorColor}` }}>{quote || 'Your quote here...'}</p>
          {author && <div className={`mt-8 flex ${justifyClass}`}><span className="inline-block font-heading font-bold uppercase tracking-wider px-4 py-2 border-4" style={{ color: colorScheme.bg, backgroundColor: authorColor, borderColor: colorScheme.text, fontSize: `${fontSize * 0.35}px` }}>{author}</span></div>}
        </div>
        <div className="absolute bottom-4 right-4 font-body text-xs opacity-40 uppercase tracking-wider" style={{ color: colorScheme.text }}>QUOTECRAFT</div>
      </div>
    );
  }

  // Neon Glow
  if (templateStyle === 'neon') {
    const neonQuoteColor = customQuoteColor || colorScheme.accent;
    return (
      <div ref={ref} className={rootClassName} style={{ backgroundColor: '#0a0a0a' }}>
        <div className="absolute inset-0 grid-pattern opacity-10" />
        <div className="absolute inset-12 flex flex-col justify-center">
          <p className={`relative z-10 font-display font-black leading-tight ${alignClass}`} style={{ color: neonQuoteColor, fontSize: `${fontSize}px`, textShadow: `0 0 10px ${neonQuoteColor}, 0 0 20px ${neonQuoteColor}, 0 0 40px ${neonQuoteColor}, 0 0 80px ${neonQuoteColor}` }}>{quote || 'Your quote here...'}</p>
          {author && <p className={`mt-8 font-body font-medium uppercase tracking-widest ${alignClass}`} style={{ color: customAuthorColor || '#ffffff', fontSize: `${fontSize * 0.4}px`, textShadow: `0 0 10px ${neonQuoteColor}` }}>— {author}</p>}
        </div>
        <div className="absolute bottom-4 right-4 font-body text-xs opacity-40 uppercase tracking-wider" style={{ color: neonQuoteColor }}>QUOTECRAFT</div>
      </div>
    );
  }

  // Minimal
  if (templateStyle === 'minimal') {
    return (
      <div ref={ref} className={rootClassName} style={{ background: colorScheme.bg }}>
        <div className="absolute top-8 left-8 w-1 h-24" style={{ backgroundColor: authorColor }} />
        <div className="absolute inset-12 flex flex-col justify-center">
          <p className={`relative z-10 font-body font-light leading-relaxed ${alignClass}`} style={{ color: quoteColor, fontSize: `${fontSize}px`, letterSpacing: '-0.02em' }}>{quote || 'Your quote here...'}</p>
          {author && <p className={`mt-8 font-body font-normal uppercase tracking-widest ${alignClass}`} style={{ color: authorColor, fontSize: `${fontSize * 0.35}px` }}>{author}</p>}
        </div>
        <div className="absolute bottom-4 right-4 font-body text-xs opacity-30 uppercase tracking-wider" style={{ color: colorScheme.text }}>QUOTECRAFT</div>
      </div>
    );
  }

  // Y2K
  if (templateStyle === 'y2k') {
    return (
      <div ref={ref} className={rootClassName} style={{ background: `linear-gradient(135deg, ${colorScheme.bg} 0%, ${colorScheme.accent} 100%)` }}>
        <div className="absolute inset-0" style={{ background: 'radial-gradient(circle at 30% 30%, rgba(255,255,255,0.3) 0%, transparent 50%)' }} />
        <div className="absolute top-4 right-4 text-6xl">✨</div>
        <div className="absolute bottom-12 left-4 text-4xl">💫</div>
        <div className="absolute inset-10 flex flex-col justify-center">
          <p className={`relative z-10 font-display font-black leading-tight ${alignClass}`} style={{ color: quoteColor, fontSize: `${fontSize}px`, WebkitTextStroke: `1px ${colorScheme.bg}` }}>{quote || 'Your quote here...'}</p>
          {author && <div className={`mt-6 flex ${justifyClass}`}><span className="inline-block font-heading font-bold uppercase tracking-wider px-4 py-2 rounded-full" style={{ color: colorScheme.bg, backgroundColor: 'rgba(255,255,255,0.9)', fontSize: `${fontSize * 0.35}px` }}>{author}</span></div>}
        </div>
        <div className="absolute bottom-4 right-4 font-body text-xs opacity-50 uppercase tracking-wider" style={{ color: colorScheme.text }}>QUOTECRAFT</div>
      </div>
    );
  }

  // Glassmorphism
  if (templateStyle === 'glassmorphism') {
    return (
      <div ref={ref} className={rootClassName} style={{ background: `linear-gradient(135deg, ${colorScheme.accent} 0%, ${colorScheme.bg} 100%)` }}>
        <div className="absolute top-1/4 -left-12 w-48 h-48 rounded-full blur-3xl" style={{ backgroundColor: colorScheme.accent, opacity: 0.6 }} />
        <div className="absolute bottom-1/4 -right-12 w-64 h-64 rounded-full blur-3xl" style={{ backgroundColor: colorScheme.bg, opacity: 0.8 }} />
        <div className="absolute inset-8 rounded-3xl flex flex-col justify-center p-8" style={{ background: 'rgba(255,255,255,0.15)', backdropFilter: 'blur(20px)', border: '1px solid rgba(255,255,255,0.2)' }}>
          <p className={`relative z-10 font-heading font-bold leading-tight ${alignClass}`} style={{ color: customQuoteColor || '#ffffff', fontSize: `${fontSize}px` }}>{quote || 'Your quote here...'}</p>
          {author && <p className={`mt-6 font-body font-medium uppercase tracking-widest ${alignClass}`} style={{ color: customAuthorColor || 'rgba(255,255,255,0.8)', fontSize: `${fontSize * 0.4}px` }}>— {author}</p>}
        </div>
        <div className="absolute bottom-4 right-4 font-body text-xs opacity-40 uppercase tracking-wider" style={{ color: '#ffffff' }}>QUOTECRAFT</div>
      </div>
    );
  }

  // Vaporwave
  if (templateStyle === 'vaporwave') {
    return (
      <div ref={ref} className={rootClassName} style={{ background: 'linear-gradient(180deg, #ff71ce 0%, #01cdfe 50%, #05ffa1 100%)' }}>
        <div className="absolute inset-0 grid-pattern opacity-30" />
        <div className="absolute bottom-0 left-0 right-0 h-1/2" style={{ background: 'linear-gradient(180deg, transparent 0%, rgba(0,0,0,0.5) 100%)', backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255,255,255,0.1) 2px, rgba(255,255,255,0.1) 4px)' }} />
        <div className="absolute inset-10 flex flex-col justify-center">
          <p className={`relative z-10 font-display font-black leading-tight ${alignClass}`} style={{ color: customQuoteColor || '#ffffff', fontSize: `${fontSize}px`, textShadow: '3px 3px 0 #ff71ce, 6px 6px 0 #01cdfe' }}>{quote || 'Your quote here...'}</p>
          {author && <p className={`mt-8 font-body font-bold uppercase tracking-widest ${alignClass}`} style={{ color: customAuthorColor || '#ffffff', fontSize: `${fontSize * 0.4}px` }}>— {author}</p>}
        </div>
        <div className="absolute bottom-4 right-4 font-body text-xs opacity-50 uppercase tracking-wider" style={{ color: '#ffffff' }}>QUOTECRAFT</div>
      </div>
    );
  }

  // Polaroid
  if (templateStyle === 'polaroid') {
    return (
      <div ref={ref} className={rootClassName} style={{ backgroundColor: '#f5f5f5' }}>
        <div className="absolute inset-6 bg-white shadow-2xl flex flex-col" style={{ boxShadow: '0 25px 50px -12px rgba(0,0,0,0.25)' }}>
          <div className="flex-1 m-4 mb-0 overflow-hidden" style={{ background: colorScheme.bg }}>
            <div className="w-full h-full flex flex-col justify-center p-6">
              <p className={`font-heading font-bold leading-tight ${alignClass}`} style={{ color: quoteColor, fontSize: `${fontSize * 0.9}px` }}>{quote || 'Your quote here...'}</p>
            </div>
          </div>
          <div className="p-4 pt-6">
            {author && <p className={`font-body italic ${alignClass}`} style={{ color: customAuthorColor || '#333', fontSize: `${fontSize * 0.4}px` }}>— {author}</p>}
          </div>
        </div>
        <div className="absolute bottom-2 right-8 font-body text-xs opacity-30 uppercase tracking-wider" style={{ color: '#333' }}>QUOTECRAFT</div>
      </div>
    );
  }

  // Newspaper
  if (templateStyle === 'newspaper') {
    return (
      <div ref={ref} className={rootClassName} style={{ backgroundColor: '#FDF5E6' }}>
        <div className="absolute inset-0" style={{ backgroundImage: 'repeating-linear-gradient(to bottom, transparent, transparent 1px, rgba(0,0,0,0.03) 1px, rgba(0,0,0,0.03) 2px)' }} />
        <div className="absolute top-4 left-4 right-4 border-b-4 border-t-4 border-black py-2">
          <p className="font-display text-center text-xs uppercase tracking-[0.5em]">The Daily Quote</p>
        </div>
        <div className="absolute top-20 left-8 right-8 bottom-16 flex flex-col justify-center">
          <p className={`font-display font-black leading-tight ${alignClass}`} style={{ color: customQuoteColor || '#000', fontSize: `${fontSize}px` }}>{quote || 'Your quote here...'}</p>
          {author && <p className={`mt-6 font-body italic ${alignClass}`} style={{ color: customAuthorColor || '#333', fontSize: `${fontSize * 0.4}px` }}>— {author}</p>}
        </div>
        <div className="absolute bottom-4 left-4 right-4 border-t-2 border-black pt-2 flex justify-between text-xs font-body uppercase opacity-50">
          <span>Vol. MMXXIV</span>
          <span>QUOTECRAFT</span>
        </div>
      </div>
    );
  }

  // Gradient
  if (templateStyle === 'gradient') {
    return (
      <div ref={ref} className={rootClassName} style={{ background: `linear-gradient(135deg, ${colorScheme.bg} 0%, ${colorScheme.accent} 50%, ${colorScheme.bg} 100%)` }}>
        <div className="absolute inset-12 flex flex-col justify-center">
          <p className={`relative z-10 font-heading font-bold leading-tight ${alignClass}`} style={{ color: quoteColor, fontSize: `${fontSize}px` }}>{quote || 'Your quote here...'}</p>
          {author && <p className={`mt-8 font-body font-medium uppercase tracking-widest ${alignClass}`} style={{ color: authorColor, fontSize: `${fontSize * 0.4}px`, opacity: 0.8 }}>— {author}</p>}
        </div>
        <div className="absolute bottom-4 right-4 font-body text-xs opacity-40 uppercase tracking-wider" style={{ color: colorScheme.text }}>QUOTECRAFT</div>
      </div>
    );
  }

  // Comic
  if (templateStyle === 'comic') {
    return (
      <div ref={ref} className={rootClassName} style={{ background: colorScheme.bg }}>
        <div className="absolute inset-0 halftone-bg opacity-10" style={{ color: colorScheme.text }} />
        <div className="absolute inset-8 border-4 flex flex-col justify-center p-8" style={{ borderColor: colorScheme.text, background: colorScheme.bg, borderRadius: '20px' }}>
          <div className="absolute -top-6 left-1/2 -translate-x-1/2 px-4 py-2 border-4" style={{ backgroundColor: authorColor, borderColor: colorScheme.text }}>
            <span className="font-display text-sm uppercase" style={{ color: colorScheme.text }}>POW!</span>
          </div>
          <p className={`relative z-10 font-display font-black leading-tight ${alignClass}`} style={{ color: quoteColor, fontSize: `${fontSize}px` }}>{quote || 'Your quote here...'}</p>
          {author && <p className={`mt-6 font-body font-bold uppercase tracking-widest ${alignClass}`} style={{ color: authorColor, fontSize: `${fontSize * 0.4}px` }}>— {author}</p>}
        </div>
        <div className="absolute bottom-4 right-4 font-body text-xs opacity-40 uppercase tracking-wider" style={{ color: colorScheme.text }}>QUOTECRAFT</div>
      </div>
    );
  }

  // Default / Geometry
  return (
    <div ref={ref} className={rootClassName} style={{ background: colorScheme.bg }}>
      <div className="absolute inset-0 grid-pattern" />
      <div className="absolute top-0 left-0 w-32 h-32" style={{ backgroundColor: colorScheme.accent, opacity: 0.5 }} />
      <div className="absolute bottom-0 right-0 w-24 h-48" style={{ backgroundColor: colorScheme.accent, opacity: 0.7 }} />
      <div className="absolute top-1/4 right-8 w-4 h-32" style={{ backgroundColor: colorScheme.text }} />
      <div className="absolute inset-12 flex flex-col justify-center">
        <p className={`relative z-10 font-heading font-bold leading-tight ${alignClass}`} style={{ color: quoteColor, fontSize: `${fontSize}px` }}>{quote || 'Your quote here...'}</p>
        {author && <div className={`mt-8 flex items-center ${justifyClass}`}><div className="w-12 h-1 mr-4" style={{ backgroundColor: authorColor }} /><p className="font-body font-medium uppercase tracking-widest" style={{ color: quoteColor, fontSize: `${fontSize * 0.4}px` }}>{author}</p></div>}
      </div>
      <div className="absolute bottom-4 right-4 font-body text-xs opacity-40 uppercase tracking-wider" style={{ color: colorScheme.text }}>QUOTECRAFT</div>
    </div>
  );
});

QuoteCanvas.displayName = 'QuoteCanvas';
