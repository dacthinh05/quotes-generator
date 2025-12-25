import { useState, useRef, useEffect, useCallback, createContext, useContext } from 'react';
import { ArrowDown, Zap, Shuffle, Download, Copy, Share2, Check, AlignLeft, AlignCenter, AlignRight, Crown, Sparkles, Video, Type, Github, Twitter, Instagram, Heart, MessageSquare, Wand2, Loader2, Brain, Flame, Coffee, Moon, Laugh, Feather, Globe, Layers } from 'lucide-react';
import { Slider } from '@/components/ui/slider';
import html2canvas from 'html2canvas';
import { toast } from 'sonner';
import { supabase } from '@/integrations/supabase/client';

// ==================== LANGUAGE CONTEXT ====================
type Language = 'en' | 'vi';
const translations = {
  en: {
    hero: {
      badge: 'AI-Powered • Free Forever',
      title1: 'Create',
      title2: 'Brutal',
      title3: 'Quotes',
      subtitle: 'Generate stunning quote graphics with',
      aiMagic: 'AI magic',
      subtext: '50 quotes in 60 seconds. No cap. 💀',
      startCreating: 'Start Creating',
      seePricing: 'See Pricing',
      templates: 'Templates',
      aiQuotes: 'AI Quotes',
      export: 'Export'
    },
    generator: {
      title: 'Quote Generator',
      subtitle: 'Create, customize, and export. It gives main character energy.',
      preview: 'Preview',
      yourQuote: 'Your Quote',
      random: 'Random',
      placeholder: 'Type your fire quote here... 🔥',
      authorPlaceholder: 'Who said it? (or leave empty for mystery vibes)',
      optimal: 'optimal',
      template: 'Template',
      color: 'Color',
      pressKey: 'press 1-8',
      customize: 'Customize',
      fontSize: 'Font Size',
      font: 'Font',
      alignment: 'Alignment',
      exportTitle: 'Export',
      customSize: 'Custom Size',
      width: 'Width',
      height: 'Height',
      exportCustom: 'Export Custom',
      copy: 'Copy',
      copied: 'Copied!',
      share: 'Share',
      format: 'Format'
    },
    ai: {
      title: 'AI Quote Generator',
      pickVibe: 'Pick a vibe ✨',
      quoteStyle: 'Quote style',
      generate: 'Generate AI Quotes',
      generating: 'Generating...',
      autoDesign: 'Auto-Design (AI picks best style)',
      clickToUse: 'Click to use:'
    },
    pricing: {
      title: 'Pricing',
      subtitle: 'Start free, upgrade when ready to go crazy 🚀',
      popular: 'Popular',
      free: 'Free',
      pro: 'Pro',
      forever: 'forever',
      month: 'month',
      getStarted: 'Get Started Free',
      upgrade: 'Upgrade to Pro',
      features: {
        templates: '12 Templates',
        allTemplates: 'All templates',
        colors: 'All colors',
        export1080: '1080px export',
        export4k: '4K export',
        aiGen: 'AI quote generation',
        unlimitedAi: 'Unlimited AI',
        watermark: 'Watermark',
        noWatermark: 'No watermark',
        bulk: 'Bulk generation',
        scheduler: 'Auto-post scheduler'
      }
    },
    roadmap: {
      title: 'Coming Soon',
      subtitle: 'We are cooking. Stay tuned bestie.',
      badge: '🚀 Roadmap',
      animatedExport: 'Animated Export',
      animatedDesc: 'MP4 & GIF exports',
      customFonts: 'Custom Fonts',
      customFontsDesc: 'Upload your own',
      community: 'Community',
      communityDesc: 'Share & discover',
      bulkMode: 'Bulk Mode',
      bulkModeDesc: '50 quotes in 1 min',
      building: 'Building',
      soon: 'Soon',
      planned: 'Planned'
    },
    footer: {
      description: 'Create stunning quote graphics with AI magic and raw brutalism aesthetic. No cap.',
      links: 'Links',
      generator: 'Generator',
      pricing: 'Pricing',
      updates: '🐛 Updates',
      madeWith: 'Made with',
      using: 'using brutalism'
    }
  },
  vi: {
    hero: {
      badge: 'Tích Hợp AI • Miễn Phí Mãi',
      title1: 'Tạo',
      title2: 'Quote',
      title3: 'Siêu Đẹp',
      subtitle: 'Tạo ảnh quote tuyệt đẹp với',
      aiMagic: 'AI thần kỳ',
      subtext: '50 quote trong 60 giây. Cực nhanh. 💀',
      startCreating: 'Bắt Đầu Ngay',
      seePricing: 'Xem Bảng Giá',
      templates: 'Mẫu',
      aiQuotes: 'AI Quotes',
      export: 'Xuất File'
    },
    generator: {
      title: 'Tạo Quote',
      subtitle: 'Tạo, tùy chỉnh và xuất file. Dễ như ăn kẹo.',
      preview: 'Xem Trước',
      yourQuote: 'Quote Của Bạn',
      random: 'Ngẫu Nhiên',
      placeholder: 'Nhập quote của bạn vào đây... 🔥',
      authorPlaceholder: 'Tác giả (hoặc bỏ trống)',
      optimal: 'tối ưu',
      template: 'Mẫu Thiết Kế',
      color: 'Màu Sắc',
      pressKey: 'nhấn 1-8',
      customize: 'Tùy Chỉnh',
      fontSize: 'Cỡ Chữ',
      font: 'Phông Chữ',
      alignment: 'Căn Lề',
      exportTitle: 'Xuất File',
      customSize: 'Kích Thước Tùy Chọn',
      width: 'Rộng',
      height: 'Cao',
      exportCustom: 'Xuất Tùy Chọn',
      copy: 'Sao Chép',
      copied: 'Đã Sao Chép!',
      share: 'Chia Sẻ',
      format: 'Định Dạng'
    },
    ai: {
      title: 'Tạo Quote Bằng AI',
      pickVibe: 'Chọn tâm trạng ✨',
      quoteStyle: 'Phong cách',
      generate: 'Tạo Quote AI',
      generating: 'Đang tạo...',
      autoDesign: 'Tự Động Thiết Kế (AI chọn mẫu)',
      clickToUse: 'Nhấn để sử dụng:'
    },
    pricing: {
      title: 'Bảng Giá',
      subtitle: 'Miễn phí, nâng cấp khi cần 🚀',
      popular: 'Phổ Biến',
      free: 'Miễn Phí',
      pro: 'Pro',
      forever: 'mãi mãi',
      month: 'tháng',
      getStarted: 'Bắt Đầu Miễn Phí',
      upgrade: 'Nâng Cấp Pro',
      features: {
        templates: '12 Mẫu',
        allTemplates: 'Tất cả mẫu',
        colors: 'Tất cả màu',
        export1080: 'Xuất 1080px',
        export4k: 'Xuất 4K',
        aiGen: 'Tạo quote AI',
        unlimitedAi: 'AI không giới hạn',
        watermark: 'Có watermark',
        noWatermark: 'Không watermark',
        bulk: 'Tạo hàng loạt',
        scheduler: 'Đặt lịch tự động'
      }
    },
    roadmap: {
      title: 'Sắp Ra Mắt',
      subtitle: 'Đang phát triển. Đón chờ nhé.',
      badge: '🚀 Lộ Trình',
      animatedExport: 'Xuất Động',
      animatedDesc: 'MP4 & GIF',
      customFonts: 'Font Tùy Chọn',
      customFontsDesc: 'Tải font riêng',
      community: 'Cộng Đồng',
      communityDesc: 'Chia sẻ & khám phá',
      bulkMode: 'Tạo Hàng Loạt',
      bulkModeDesc: '50 quote/phút',
      building: 'Đang làm',
      soon: 'Sắp có',
      planned: 'Kế hoạch'
    },
    footer: {
      description: 'Tạo ảnh quote tuyệt đẹp với AI và phong cách brutalism.',
      links: 'Liên Kết',
      generator: 'Tạo Quote',
      pricing: 'Bảng Giá',
      updates: '🐛 Cập Nhật',
      madeWith: 'Làm với',
      using: 'phong cách brutalism'
    }
  }
};
const LanguageContext = createContext<{
  lang: Language;
  setLang: (l: Language) => void;
  t: typeof translations.en;
}>({
  lang: 'en',
  setLang: () => {},
  t: translations.en
});
const useLanguage = () => useContext(LanguageContext);

// ==================== TYPES & DATA ====================
type ColorSchemeId = 'cyber' | 'bold' | 'pastel' | 'mono' | 'earth' | 'miami' | 'industrial' | 'sunset';
type TemplateStyleId = 'paper' | 'retro' | 'geometry' | 'neon' | 'minimal' | 'y2k' | 'glassmorphism' | 'vaporwave' | 'polaroid' | 'newspaper' | 'gradient' | 'comic';
type ExportFormat = 'instagram' | 'facebook' | 'twitter' | 'thread' | 'story' | 'pinterest' | '4k' | 'custom';
type MoodId = 'motivation' | 'heartbreak' | 'success' | 'humor' | 'calm' | 'rebellion';
type StyleId = 'inspirational' | 'sarcastic' | 'philosophical' | 'gen-z' | 'poetic';
type FontId = 'default' | 'playfair' | 'bebas' | 'dancing' | 'oswald' | 'pacifico' | 'montserrat' | 'roboto-slab' | 'lora';
interface ColorScheme {
  id: ColorSchemeId;
  name: string;
  bg: string;
  accent: string;
  text: string;
}
interface Quote {
  text: string;
  author: string;
}
interface FontOption {
  id: FontId;
  name: string;
  nameVi: string;
  family: string;
  style: string;
}
const colorSchemes: ColorScheme[] = [{
  id: 'cyber',
  name: 'Cyber',
  bg: '#000000',
  accent: '#00FF41',
  text: '#FFFFFF'
}, {
  id: 'bold',
  name: 'Bold',
  bg: '#FF0000',
  accent: '#FFFF00',
  text: '#000000'
}, {
  id: 'pastel',
  name: 'Pastel',
  bg: '#FFE5E5',
  accent: '#FF6B9D',
  text: '#000000'
}, {
  id: 'mono',
  name: 'Mono',
  bg: '#FFFFFF',
  accent: '#FF0000',
  text: '#000000'
}, {
  id: 'earth',
  name: 'Earth',
  bg: '#F5E6D3',
  accent: '#B5651D',
  text: '#3D2914'
}, {
  id: 'miami',
  name: 'Miami',
  bg: '#FF69B4',
  accent: '#00FFFF',
  text: '#FFFFFF'
}, {
  id: 'industrial',
  name: 'Industrial',
  bg: '#6B7B8A',
  accent: '#E85D04',
  text: '#FFFFFF'
}, {
  id: 'sunset',
  name: 'Sunset',
  bg: '#FF8C42',
  accent: '#E63946',
  text: '#000000'
}];
const fontOptions: FontOption[] = [{
  id: 'default',
  name: 'Default',
  nameVi: 'Mặc Định',
  family: 'inherit',
  style: 'Bold Sans'
}, {
  id: 'playfair',
  name: 'Playfair',
  nameVi: 'Playfair',
  family: "'Playfair Display', serif",
  style: 'Elegant Serif'
}, {
  id: 'bebas',
  name: 'Bebas Neue',
  nameVi: 'Bebas Neue',
  family: "'Bebas Neue', sans-serif",
  style: 'Bold Display'
}, {
  id: 'dancing',
  name: 'Dancing Script',
  nameVi: 'Dancing Script',
  family: "'Dancing Script', cursive",
  style: 'Handwritten'
}, {
  id: 'oswald',
  name: 'Oswald',
  nameVi: 'Oswald',
  family: "'Oswald', sans-serif",
  style: 'Modern Sans'
}, {
  id: 'pacifico',
  name: 'Pacifico',
  nameVi: 'Pacifico',
  family: "'Pacifico', cursive",
  style: 'Fun Script'
}, {
  id: 'montserrat',
  name: 'Montserrat',
  nameVi: 'Montserrat',
  family: "'Montserrat', sans-serif",
  style: 'Clean Sans'
}, {
  id: 'roboto-slab',
  name: 'Roboto Slab',
  nameVi: 'Roboto Slab',
  family: "'Roboto Slab', serif",
  style: 'Slab Serif'
}, {
  id: 'lora',
  name: 'Lora',
  nameVi: 'Lora',
  family: "'Lora', serif",
  style: 'Classic Serif'
}];
const templateStyles: {
  id: TemplateStyleId;
  name: string;
  nameVi: string;
  pro?: boolean;
}[] = [{
  id: 'paper',
  name: 'Paper Craft',
  nameVi: 'Giấy Thủ Công'
}, {
  id: 'retro',
  name: 'Retro Pop',
  nameVi: 'Retro Pop'
}, {
  id: 'geometry',
  name: 'Geometry',
  nameVi: 'Hình Học'
}, {
  id: 'minimal',
  name: 'Minimal',
  nameVi: 'Tối Giản'
}, {
  id: 'neon',
  name: 'Neon Glow',
  nameVi: 'Neon Phát Sáng'
}, {
  id: 'y2k',
  name: 'Y2K Vibes',
  nameVi: 'Y2K'
}, {
  id: 'glassmorphism',
  name: 'Glass',
  nameVi: 'Kính Mờ'
}, {
  id: 'vaporwave',
  name: 'Vaporwave',
  nameVi: 'Vaporwave'
}, {
  id: 'polaroid',
  name: 'Polaroid',
  nameVi: 'Polaroid'
}, {
  id: 'newspaper',
  name: 'Newspaper',
  nameVi: 'Báo Chí'
}, {
  id: 'gradient',
  name: 'Gradient',
  nameVi: 'Gradient'
}, {
  id: 'comic',
  name: 'Comic',
  nameVi: 'Truyện Tranh',
  pro: true
}];
const exportFormats: {
  id: ExportFormat;
  name: string;
  nameVi: string;
  size: string;
  width: number;
  height: number;
  icon: typeof Instagram;
}[] = [{
  id: 'instagram',
  name: 'Instagram',
  nameVi: 'Instagram',
  size: '1080×1080',
  width: 1080,
  height: 1080,
  icon: Instagram
}, {
  id: 'story',
  name: 'Story/Reels',
  nameVi: 'Story/Reels',
  size: '1080×1920',
  width: 1080,
  height: 1920,
  icon: Video
}, {
  id: 'twitter',
  name: 'Twitter/X',
  nameVi: 'Twitter/X',
  size: '1200×675',
  width: 1200,
  height: 675,
  icon: Twitter
}, {
  id: 'thread',
  name: 'Thread',
  nameVi: 'Thread',
  size: '1080×1350',
  width: 1080,
  height: 1350,
  icon: Layers
}, {
  id: 'facebook',
  name: 'Facebook',
  nameVi: 'Facebook',
  size: '1200×630',
  width: 1200,
  height: 630,
  icon: MessageSquare
}, {
  id: 'pinterest',
  name: 'Pinterest',
  nameVi: 'Pinterest',
  size: '1000×1500',
  width: 1000,
  height: 1500,
  icon: Heart
}, {
  id: '4k',
  name: '4K Export',
  nameVi: 'Xuất 4K',
  size: '2160×2160',
  width: 2160,
  height: 2160,
  icon: Crown
}];
const moods: {
  id: MoodId;
  name: string;
  nameVi: string;
  icon: typeof Flame;
  emoji: string;
}[] = [{
  id: 'motivation',
  name: 'Motivation',
  nameVi: 'Động Lực',
  icon: Flame,
  emoji: '🔥'
}, {
  id: 'heartbreak',
  name: 'Heartbreak',
  nameVi: 'Thất Tình',
  icon: Heart,
  emoji: '💔'
}, {
  id: 'success',
  name: 'Success',
  nameVi: 'Thành Công',
  icon: Crown,
  emoji: '👑'
}, {
  id: 'humor',
  name: 'Gen Z Humor',
  nameVi: 'Hài Gen Z',
  icon: Laugh,
  emoji: '💀'
}, {
  id: 'calm',
  name: 'Inner Peace',
  nameVi: 'Bình Yên',
  icon: Moon,
  emoji: '🌙'
}, {
  id: 'rebellion',
  name: 'Rebellion',
  nameVi: 'Nổi Loạn',
  icon: Zap,
  emoji: '⚡'
}];
const quoteStyles: {
  id: StyleId;
  name: string;
  nameVi: string;
}[] = [{
  id: 'inspirational',
  name: 'Inspirational',
  nameVi: 'Truyền Cảm Hứng'
}, {
  id: 'sarcastic',
  name: 'Sarcastic',
  nameVi: 'Châm Biếm'
}, {
  id: 'philosophical',
  name: 'Deep',
  nameVi: 'Triết Lý'
}, {
  id: 'gen-z',
  name: 'Gen Z',
  nameVi: 'Gen Z'
}, {
  id: 'poetic',
  name: 'Poetic',
  nameVi: 'Thơ Ca'
}];
const staticQuotes: Quote[] = [{
  text: "The only way to do great work is to love what you do.",
  author: "Steve Jobs"
}, {
  text: "Less is more.",
  author: "Ludwig Mies van der Rohe"
}, {
  text: "Simplicity is the ultimate sophistication.",
  author: "Leonardo da Vinci"
}, {
  text: "Make it simple, but significant.",
  author: "Don Draper"
}, {
  text: "Design is thinking made visual.",
  author: "Saul Bass"
}, {
  text: "Creativity takes courage.",
  author: "Henri Matisse"
}, {
  text: "Stay hungry, stay foolish.",
  author: "Steve Jobs"
}, {
  text: "Done is better than perfect.",
  author: "Sheryl Sandberg"
}, {
  text: "Be yourself; everyone else is already taken.",
  author: "Oscar Wilde"
}, {
  text: "In the middle of difficulty lies opportunity.",
  author: "Albert Einstein"
}];
const getScheme = (id: ColorSchemeId): ColorScheme => colorSchemes.find(s => s.id === id) || colorSchemes[0];
const getRandomQuote = () => staticQuotes[Math.floor(Math.random() * staticQuotes.length)];

// ==================== HERO ====================
function Hero() {
  const {
    t
  } = useLanguage();
  return <section className="relative min-h-screen flex flex-col items-center justify-center px-4 noise-bg overflow-hidden">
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
            <ArrowDown className="w-5 h-5 group-hover:translate-y-1 transition-transform" />
          </a>
          <a href="#pricing" className="brutal-btn bg-secondary text-secondary-foreground text-lg px-8 py-4 hover:bg-accent hover:text-accent-foreground transition-colors">
            {t.hero.seePricing}
          </a>
        </div>
        
        <div className="mt-16 grid grid-cols-3 gap-8 max-w-lg mx-auto">
          {[{
          value: '12',
          label: t.hero.templates
        }, {
          value: '∞',
          label: t.hero.aiQuotes
        }, {
          value: '4K',
          label: t.hero.export
        }].map(s => <div key={s.label} className="text-center group cursor-default">
              <p className="font-display text-4xl md:text-5xl group-hover:text-accent transition-colors">{s.value}</p>
              <p className="font-body text-sm uppercase tracking-wider text-muted-foreground">{s.label}</p>
            </div>)}
        </div>
      </div>
      
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <ArrowDown className="w-8 h-8" />
      </div>
    </section>;
}

// ==================== QUOTE CANVAS ====================
function QuoteCanvas({
  quote,
  author,
  colorScheme,
  templateStyle,
  fontSize,
  alignment,
  fontFamily,
  canvasRef
}: {
  quote: string;
  author: string;
  colorScheme: ColorScheme;
  templateStyle: TemplateStyleId;
  fontSize: number;
  alignment: 'left' | 'center' | 'right';
  fontFamily: string;
  canvasRef: React.RefObject<HTMLDivElement>;
}) {
  const alignClass = alignment === 'left' ? 'text-left' : alignment === 'right' ? 'text-right' : 'text-center';
  const justifyClass = alignment === 'left' ? 'justify-start' : alignment === 'right' ? 'justify-end' : 'justify-center';
  const quoteStyle = {
    fontFamily: fontFamily !== 'inherit' ? fontFamily : undefined
  };

  // Paper Craft
  if (templateStyle === 'paper') {
    return <div ref={canvasRef} className="relative w-full aspect-square overflow-hidden" style={{
      backgroundColor: colorScheme.bg
    }}>
        <div className="absolute inset-0 paper-texture opacity-50" />
        <div className="absolute top-8 left-8 right-8 bottom-8 border-4" style={{
        borderColor: colorScheme.text,
        backgroundColor: colorScheme.accent,
        transform: 'translate(12px, 12px)'
      }} />
        <div className="absolute top-8 left-8 right-8 bottom-8 border-4" style={{
        borderColor: colorScheme.text,
        backgroundColor: colorScheme.bg,
        transform: 'translate(6px, 6px)'
      }} />
        <div className="absolute top-8 left-8 right-8 bottom-8 border-4 flex flex-col justify-center p-8" style={{
        borderColor: colorScheme.text,
        backgroundColor: colorScheme.bg
      }}>
          <div className="absolute top-12 left-12 text-8xl font-display leading-none opacity-30" style={{
          color: colorScheme.accent
        }}>"</div>
          <p className={`relative z-10 font-bold leading-tight ${alignClass}`} style={{
          color: colorScheme.text,
          fontSize: `${fontSize}px`,
          ...quoteStyle
        }}>{quote || 'Your quote here...'}</p>
          {author && <p className={`mt-6 font-body font-medium uppercase tracking-widest ${alignClass}`} style={{
          color: colorScheme.accent,
          fontSize: `${fontSize * 0.4}px`
        }}>— {author}</p>}
        </div>
        <div className="absolute bottom-4 right-4 font-body text-xs opacity-40 uppercase tracking-wider" style={{
        color: colorScheme.text
      }}>BRUTAL QUOTES</div>
      </div>;
  }

  // Retro Pop
  if (templateStyle === 'retro') {
    return <div ref={canvasRef} className="relative w-full aspect-square overflow-hidden" style={{
      backgroundColor: colorScheme.bg
    }}>
        <div className="absolute inset-0 halftone-bg opacity-20" style={{
        color: colorScheme.text
      }} />
        <div className="absolute -top-20 -right-20 w-64 h-64 rounded-full border-8" style={{
        borderColor: colorScheme.accent
      }} />
        <div className="absolute -bottom-16 -left-16 w-48 h-48 rounded-full" style={{
        backgroundColor: colorScheme.accent,
        opacity: 0.5
      }} />
        <div className="absolute inset-8 flex flex-col justify-center p-8">
          <p className={`font-display font-black leading-tight ${alignClass}`} style={{
          color: colorScheme.text,
          fontSize: `${fontSize}px`,
          textShadow: `3px 3px 0 ${colorScheme.accent}`
        }}>{quote || 'Your quote here...'}</p>
          {author && <div className={`mt-8 flex ${justifyClass}`}><span className="inline-block font-heading font-bold uppercase tracking-wider px-4 py-2 border-4" style={{
            color: colorScheme.bg,
            backgroundColor: colorScheme.accent,
            borderColor: colorScheme.text,
            fontSize: `${fontSize * 0.35}px`
          }}>{author}</span></div>}
        </div>
        <div className="absolute bottom-4 right-4 font-body text-xs opacity-40 uppercase tracking-wider" style={{
        color: colorScheme.text
      }}>BRUTAL QUOTES</div>
      </div>;
  }

  // Neon Glow
  if (templateStyle === 'neon') {
    return <div ref={canvasRef} className="relative w-full aspect-square overflow-hidden" style={{
      backgroundColor: '#0a0a0a'
    }}>
        <div className="absolute inset-0 grid-pattern opacity-10" />
        <div className="absolute inset-12 flex flex-col justify-center">
          <p className={`relative z-10 font-display font-black leading-tight ${alignClass}`} style={{
          color: colorScheme.accent,
          fontSize: `${fontSize}px`,
          textShadow: `0 0 10px ${colorScheme.accent}, 0 0 20px ${colorScheme.accent}, 0 0 40px ${colorScheme.accent}, 0 0 80px ${colorScheme.accent}`
        }}>{quote || 'Your quote here...'}</p>
          {author && <p className={`mt-8 font-body font-medium uppercase tracking-widest ${alignClass}`} style={{
          color: '#ffffff',
          fontSize: `${fontSize * 0.4}px`,
          textShadow: `0 0 10px ${colorScheme.accent}`
        }}>— {author}</p>}
        </div>
        <div className="absolute bottom-4 right-4 font-body text-xs opacity-40 uppercase tracking-wider" style={{
        color: colorScheme.accent
      }}>BRUTAL QUOTES</div>
      </div>;
  }

  // Minimal
  if (templateStyle === 'minimal') {
    return <div ref={canvasRef} className="relative w-full aspect-square overflow-hidden" style={{
      backgroundColor: colorScheme.bg
    }}>
        <div className="absolute top-8 left-8 w-1 h-24" style={{
        backgroundColor: colorScheme.accent
      }} />
        <div className="absolute inset-12 flex flex-col justify-center">
          <p className={`relative z-10 font-body font-light leading-relaxed ${alignClass}`} style={{
          color: colorScheme.text,
          fontSize: `${fontSize}px`,
          letterSpacing: '-0.02em'
        }}>{quote || 'Your quote here...'}</p>
          {author && <p className={`mt-8 font-body font-normal uppercase tracking-widest ${alignClass}`} style={{
          color: colorScheme.accent,
          fontSize: `${fontSize * 0.35}px`
        }}>{author}</p>}
        </div>
        <div className="absolute bottom-4 right-4 font-body text-xs opacity-30 uppercase tracking-wider" style={{
        color: colorScheme.text
      }}>BRUTAL QUOTES</div>
      </div>;
  }

  // Y2K
  if (templateStyle === 'y2k') {
    return <div ref={canvasRef} className="relative w-full aspect-square overflow-hidden" style={{
      background: `linear-gradient(135deg, ${colorScheme.bg} 0%, ${colorScheme.accent} 100%)`
    }}>
        <div className="absolute inset-0" style={{
        background: 'radial-gradient(circle at 30% 30%, rgba(255,255,255,0.3) 0%, transparent 50%)'
      }} />
        <div className="absolute top-4 right-4 text-6xl">✨</div>
        <div className="absolute bottom-12 left-4 text-4xl">💫</div>
        <div className="absolute inset-10 flex flex-col justify-center">
          <p className={`relative z-10 font-display font-black leading-tight ${alignClass}`} style={{
          color: colorScheme.text,
          fontSize: `${fontSize}px`,
          WebkitTextStroke: `1px ${colorScheme.bg}`
        }}>{quote || 'Your quote here...'}</p>
          {author && <div className={`mt-6 flex ${justifyClass}`}><span className="inline-block font-heading font-bold uppercase tracking-wider px-4 py-2 rounded-full" style={{
            color: colorScheme.bg,
            backgroundColor: 'rgba(255,255,255,0.9)',
            fontSize: `${fontSize * 0.35}px`
          }}>{author}</span></div>}
        </div>
        <div className="absolute bottom-4 right-4 font-body text-xs opacity-50 uppercase tracking-wider" style={{
        color: colorScheme.text
      }}>BRUTAL QUOTES</div>
      </div>;
  }

  // Glassmorphism
  if (templateStyle === 'glassmorphism') {
    return <div ref={canvasRef} className="relative w-full aspect-square overflow-hidden" style={{
      background: `linear-gradient(135deg, ${colorScheme.accent} 0%, ${colorScheme.bg} 100%)`
    }}>
        <div className="absolute top-1/4 -left-12 w-48 h-48 rounded-full blur-3xl" style={{
        backgroundColor: colorScheme.accent,
        opacity: 0.6
      }} />
        <div className="absolute bottom-1/4 -right-12 w-64 h-64 rounded-full blur-3xl" style={{
        backgroundColor: colorScheme.bg,
        opacity: 0.8
      }} />
        <div className="absolute inset-8 rounded-3xl flex flex-col justify-center p-8" style={{
        background: 'rgba(255,255,255,0.15)',
        backdropFilter: 'blur(20px)',
        border: '1px solid rgba(255,255,255,0.2)'
      }}>
          <p className={`relative z-10 font-heading font-bold leading-tight ${alignClass}`} style={{
          color: '#ffffff',
          fontSize: `${fontSize}px`
        }}>{quote || 'Your quote here...'}</p>
          {author && <p className={`mt-6 font-body font-medium uppercase tracking-widest ${alignClass}`} style={{
          color: 'rgba(255,255,255,0.8)',
          fontSize: `${fontSize * 0.4}px`
        }}>— {author}</p>}
        </div>
        <div className="absolute bottom-4 right-4 font-body text-xs opacity-40 uppercase tracking-wider" style={{
        color: '#ffffff'
      }}>BRUTAL QUOTES</div>
      </div>;
  }

  // Vaporwave
  if (templateStyle === 'vaporwave') {
    return <div ref={canvasRef} className="relative w-full aspect-square overflow-hidden" style={{
      background: 'linear-gradient(180deg, #ff71ce 0%, #01cdfe 50%, #05ffa1 100%)'
    }}>
        <div className="absolute inset-0 grid-pattern opacity-30" />
        <div className="absolute bottom-0 left-0 right-0 h-1/2" style={{
        background: 'linear-gradient(180deg, transparent 0%, rgba(0,0,0,0.5) 100%)',
        backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255,255,255,0.1) 2px, rgba(255,255,255,0.1) 4px)'
      }} />
        <div className="absolute inset-10 flex flex-col justify-center">
          <p className={`relative z-10 font-display font-black leading-tight ${alignClass}`} style={{
          color: '#ffffff',
          fontSize: `${fontSize}px`,
          textShadow: '3px 3px 0 #ff71ce, 6px 6px 0 #01cdfe'
        }}>{quote || 'Your quote here...'}</p>
          {author && <p className={`mt-8 font-body font-bold uppercase tracking-widest ${alignClass}`} style={{
          color: '#ffffff',
          fontSize: `${fontSize * 0.4}px`
        }}>— {author}</p>}
        </div>
        <div className="absolute bottom-4 right-4 font-body text-xs opacity-50 uppercase tracking-wider" style={{
        color: '#ffffff'
      }}>BRUTAL QUOTES</div>
      </div>;
  }

  // Polaroid
  if (templateStyle === 'polaroid') {
    return <div ref={canvasRef} className="relative w-full aspect-square overflow-hidden" style={{
      backgroundColor: '#f5f5f5'
    }}>
        <div className="absolute inset-6 bg-white shadow-2xl flex flex-col" style={{
        boxShadow: '0 25px 50px -12px rgba(0,0,0,0.25)'
      }}>
          <div className="flex-1 m-4 mb-0 overflow-hidden" style={{
          backgroundColor: colorScheme.bg
        }}>
            <div className="w-full h-full flex flex-col justify-center p-6">
              <p className={`font-heading font-bold leading-tight ${alignClass}`} style={{
              color: colorScheme.text,
              fontSize: `${fontSize * 0.9}px`
            }}>{quote || 'Your quote here...'}</p>
            </div>
          </div>
          <div className="p-4 pt-6">
            {author && <p className={`font-body italic ${alignClass}`} style={{
            color: '#333',
            fontSize: `${fontSize * 0.4}px`
          }}>— {author}</p>}
          </div>
        </div>
        <div className="absolute bottom-2 right-8 font-body text-xs opacity-30 uppercase tracking-wider" style={{
        color: '#333'
      }}>BRUTAL QUOTES</div>
      </div>;
  }

  // Newspaper
  if (templateStyle === 'newspaper') {
    return <div ref={canvasRef} className="relative w-full aspect-square overflow-hidden" style={{
      backgroundColor: '#FDF5E6'
    }}>
        <div className="absolute inset-0" style={{
        backgroundImage: 'repeating-linear-gradient(to bottom, transparent, transparent 1px, rgba(0,0,0,0.03) 1px, rgba(0,0,0,0.03) 2px)'
      }} />
        <div className="absolute top-4 left-4 right-4 border-b-4 border-t-4 border-black py-2">
          <p className="font-display text-center text-xs uppercase tracking-[0.5em]">The Daily Quote</p>
        </div>
        <div className="absolute top-20 left-8 right-8 bottom-16 flex flex-col justify-center">
          <p className={`font-display font-black leading-tight ${alignClass}`} style={{
          color: '#000',
          fontSize: `${fontSize}px`
        }}>{quote || 'Your quote here...'}</p>
          {author && <p className={`mt-6 font-body italic ${alignClass}`} style={{
          color: '#333',
          fontSize: `${fontSize * 0.4}px`
        }}>— {author}</p>}
        </div>
        <div className="absolute bottom-4 left-4 right-4 border-t border-black pt-2 flex justify-between">
          <span className="font-body text-xs">Vol. 1, No. 1</span>
          <span className="font-body text-xs opacity-50">BRUTAL QUOTES</span>
        </div>
      </div>;
  }

  // Gradient Wave
  if (templateStyle === 'gradient') {
    return <div ref={canvasRef} className="relative w-full aspect-square overflow-hidden" style={{
      background: `linear-gradient(135deg, ${colorScheme.bg} 0%, ${colorScheme.accent} 50%, ${colorScheme.bg} 100%)`
    }}>
        <div className="absolute inset-0" style={{
        background: 'radial-gradient(ellipse at top left, rgba(255,255,255,0.3) 0%, transparent 50%), radial-gradient(ellipse at bottom right, rgba(0,0,0,0.2) 0%, transparent 50%)'
      }} />
        <div className="absolute inset-12 flex flex-col justify-center">
          <p className={`relative z-10 font-heading font-bold leading-tight ${alignClass}`} style={{
          color: colorScheme.text,
          fontSize: `${fontSize}px`
        }}>{quote || 'Your quote here...'}</p>
          {author && <p className={`mt-8 font-body font-medium uppercase tracking-widest ${alignClass}`} style={{
          color: colorScheme.text,
          fontSize: `${fontSize * 0.4}px`,
          opacity: 0.8
        }}>— {author}</p>}
        </div>
        <div className="absolute bottom-4 right-4 font-body text-xs opacity-40 uppercase tracking-wider" style={{
        color: colorScheme.text
      }}>BRUTAL QUOTES</div>
      </div>;
  }

  // Comic Book
  if (templateStyle === 'comic') {
    return <div ref={canvasRef} className="relative w-full aspect-square overflow-hidden" style={{
      backgroundColor: colorScheme.accent
    }}>
        <div className="absolute inset-0 halftone-bg opacity-30" />
        <div className="absolute inset-6 bg-white border-4 border-black flex flex-col justify-center p-8" style={{
        borderRadius: '20px',
        boxShadow: '8px 8px 0 #000'
      }}>
          <div className="absolute -top-4 -left-4 w-16 h-16 bg-yellow-400 border-4 border-black rounded-full flex items-center justify-center" style={{
          transform: 'rotate(-12deg)'
        }}>
            <span className="text-2xl">💥</span>
          </div>
          <p className={`relative z-10 font-display font-black leading-tight ${alignClass}`} style={{
          color: '#000',
          fontSize: `${fontSize}px`,
          textShadow: '2px 2px 0 ' + colorScheme.accent
        }}>{quote || 'Your quote here...'}</p>
          {author && <div className={`mt-6 flex ${justifyClass}`}>
            <span className="inline-block font-heading font-bold uppercase tracking-wider px-4 py-2 bg-black text-white" style={{
            fontSize: `${fontSize * 0.35}px`,
            transform: 'rotate(-2deg)'
          }}>{author}</span>
          </div>}
        </div>
        <div className="absolute bottom-2 right-6 font-body text-xs opacity-50 uppercase tracking-wider" style={{
        color: '#000'
      }}>BRUTAL QUOTES</div>
      </div>;
  }

  // Default: Geometry
  return <div ref={canvasRef} className="relative w-full aspect-square overflow-hidden" style={{
    backgroundColor: colorScheme.bg
  }}>
      <div className="absolute inset-0 grid-pattern" style={{
      opacity: 0.3
    }} />
      <div className="absolute top-0 left-0 w-32 h-32" style={{
      backgroundColor: colorScheme.accent
    }} />
      <div className="absolute bottom-0 right-0 w-24 h-48" style={{
      backgroundColor: colorScheme.accent,
      opacity: 0.7
    }} />
      <div className="absolute top-1/4 right-8 w-4 h-32" style={{
      backgroundColor: colorScheme.text
    }} />
      <div className="absolute inset-12 flex flex-col justify-center">
        <p className={`relative z-10 font-heading font-bold leading-tight ${alignClass}`} style={{
        color: colorScheme.text,
        fontSize: `${fontSize}px`
      }}>{quote || 'Your quote here...'}</p>
        {author && <div className={`mt-8 flex items-center ${justifyClass}`}><div className="w-12 h-1 mr-4" style={{
          backgroundColor: colorScheme.accent
        }} /><p className="font-body font-medium uppercase tracking-widest" style={{
          color: colorScheme.text,
          fontSize: `${fontSize * 0.4}px`
        }}>{author}</p></div>}
      </div>
      <div className="absolute bottom-4 right-4 font-body text-xs opacity-40 uppercase tracking-wider" style={{
      color: colorScheme.text
    }}>BRUTAL QUOTES</div>
    </div>;
}

// ==================== AI QUOTE PANEL ====================
function AIQuotePanel({
  onSelectQuote,
  onAutoDesign
}: {
  onSelectQuote: (quote: Quote) => void;
  onAutoDesign: () => void;
}) {
  const {
    lang,
    t
  } = useLanguage();
  const [selectedMood, setSelectedMood] = useState<MoodId>('motivation');
  const [selectedStyle, setSelectedStyle] = useState<StyleId>('inspirational');
  const [generatedQuotes, setGeneratedQuotes] = useState<Quote[]>([]);
  const [loading, setLoading] = useState(false);
  const generateQuotes = async () => {
    setLoading(true);
    try {
      const {
        data,
        error
      } = await supabase.functions.invoke('generate-quote', {
        body: {
          mood: selectedMood,
          style: selectedStyle,
          count: 10
        }
      });
      if (error) throw error;
      if (data?.quotes) {
        setGeneratedQuotes(data.quotes);
        toast.success('✨ Fresh quotes generated!');
      }
    } catch (err) {
      console.error('Failed to generate quotes:', err);
      toast.error('Failed to generate quotes. Try again!');
    } finally {
      setLoading(false);
    }
  };
  return <div className="brutal-card space-y-4 border-accent">
      <div className="flex items-center gap-2">
        <Brain className="w-5 h-5 text-accent" />
        <h3 className="font-heading font-bold text-lg uppercase tracking-wider">{t.ai.title}</h3>
        <span className="px-2 py-0.5 bg-accent text-accent-foreground text-xs font-bold uppercase">New</span>
      </div>

      <div className="space-y-3">
        <div>
          <label className="text-sm font-body text-muted-foreground mb-2 block">{t.ai.pickVibe}</label>
          <div className="grid grid-cols-3 gap-2">
            {moods.map(m => <button key={m.id} onClick={() => setSelectedMood(m.id)} className={`brutal-btn py-2 px-2 text-xs flex items-center justify-center gap-1 ${selectedMood === m.id ? 'bg-accent text-accent-foreground' : 'bg-muted text-muted-foreground'}`}>
                <span>{m.emoji}</span>
                <span className="hidden sm:inline">{lang === 'vi' ? m.nameVi : m.name}</span>
              </button>)}
          </div>
        </div>

        <div>
          <label className="text-sm font-body text-muted-foreground mb-2 block">{t.ai.quoteStyle}</label>
          <div className="flex flex-wrap gap-2">
            {quoteStyles.map(s => <button key={s.id} onClick={() => setSelectedStyle(s.id)} className={`brutal-btn py-1.5 px-3 text-xs ${selectedStyle === s.id ? 'bg-accent text-accent-foreground' : 'bg-muted text-muted-foreground'}`}>
                {lang === 'vi' ? s.nameVi : s.name}
              </button>)}
          </div>
        </div>

        <button onClick={generateQuotes} disabled={loading} className="w-full brutal-btn bg-accent text-accent-foreground flex items-center justify-center gap-2 py-3">
          {loading ? <><Loader2 className="w-4 h-4 animate-spin" />{t.ai.generating}</> : <><Sparkles className="w-4 h-4" />{t.ai.generate}</>}
        </button>
      </div>

      {generatedQuotes.length > 0 && <div className="space-y-2 pt-2 border-t-2 border-muted">
          <p className="text-xs font-body text-muted-foreground">{t.ai.clickToUse}</p>
          {generatedQuotes.map((q, i) => <button key={i} onClick={() => onSelectQuote(q)} className="w-full text-left p-3 border-2 border-muted hover:border-accent transition-colors bg-background">
              <p className="font-body text-sm leading-relaxed">"{q.text}"</p>
              <p className="text-xs text-muted-foreground mt-1">— {q.author}</p>
            </button>)}
        </div>}

      <button onClick={onAutoDesign} className="w-full brutal-btn bg-secondary text-secondary-foreground flex items-center justify-center gap-2">
        <Wand2 className="w-4 h-4" />
        {t.ai.autoDesign}
      </button>
    </div>;
}

// ==================== QUOTE GENERATOR ====================
function QuoteGenerator() {
  const {
    lang,
    t
  } = useLanguage();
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
  const colorScheme = getScheme(colorSchemeId);
  const selectedFont = fontOptions.find(f => f.id === fontId) || fontOptions[0];
  const charCount = quote.length;
  const handleKeyPress = useCallback((e: KeyboardEvent) => {
    const num = parseInt(e.key);
    if (num >= 1 && num <= 8 && colorSchemes[num - 1]) setColorSchemeId(colorSchemes[num - 1].id);
  }, []);
  useEffect(() => {
    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [handleKeyPress]);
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
  const handleAutoDesign = async () => {
    if (!quote) {
      toast.error('Enter a quote first!');
      return;
    }
    setAutoDesigning(true);
    try {
      const {
        data,
        error
      } = await supabase.functions.invoke('auto-design', {
        body: {
          quote,
          author
        }
      });
      if (error) throw error;
      if (data?.suggestion) {
        const s = data.suggestion;
        if (s.template && templateStyles.some(t => t.id === s.template)) {
          setTemplateStyle(s.template);
        }
        if (s.colorScheme && colorSchemes.some(c => c.id === s.colorScheme)) {
          setColorSchemeId(s.colorScheme);
        }
        if (s.fontSize) setFontSize(Math.min(64, Math.max(16, s.fontSize)));
        if (s.alignment) setAlignment(s.alignment);
        toast.success(`🎨 ${s.reasoning || 'AI designed your quote!'}`);
      }
    } catch (err) {
      console.error('Auto-design failed:', err);
      toast.error('Auto-design failed. Try again!');
    } finally {
      setAutoDesigning(false);
    }
  };
  const handleExport = async (format: ExportFormat) => {
    if (!canvasRef.current) return;
    setExporting(true);
    try {
      const formatConfig = exportFormats.find(f => f.id === format);
      if (!formatConfig) return;
      const canvas = await html2canvas(canvasRef.current, {
        scale: formatConfig.width / canvasRef.current.offsetWidth,
        useCORS: true
      });
      const link = document.createElement('a');
      link.download = `brutal-quote-${format}-${Date.now()}.png`;
      link.href = canvas.toDataURL('image/png', 1.0);
      link.click();
      toast.success('📥 Exported! Go viral bestie 🔥');
    } catch {
      toast.error('Export failed');
    }
    setExporting(false);
  };
  const handleCopy = async () => {
    if (!canvasRef.current) return;
    try {
      const canvas = await html2canvas(canvasRef.current, {
        scale: 2,
        useCORS: true
      });
      canvas.toBlob(async blob => {
        if (blob) {
          await navigator.clipboard.write([new ClipboardItem({
            'image/png': blob
          })]);
          setCopied(true);
          toast.success('📋 Copied to clipboard!');
          setTimeout(() => setCopied(false), 2000);
        }
      });
    } catch {
      toast.error('Copy failed');
    }
  };
  const handleShare = async () => {
    if (!canvasRef.current) return;
    try {
      const canvas = await html2canvas(canvasRef.current, {
        scale: 2,
        useCORS: true
      });
      canvas.toBlob(async blob => {
        if (blob && navigator.share) {
          const file = new File([blob], 'brutal-quote.png', {
            type: 'image/png'
          });
          await navigator.share({
            title: 'Brutal Quote',
            files: [file]
          });
        } else {
          toast.error('Sharing not supported on this device');
        }
      });
    } catch (e) {
      if ((e as Error).name !== 'AbortError') toast.error('Share failed');
    }
  };
  const handleCustomExport = async () => {
    if (!canvasRef.current) return;
    setExporting(true);
    try {
      const canvas = await html2canvas(canvasRef.current, {
        scale: customWidth / canvasRef.current.offsetWidth,
        useCORS: true
      });
      const link = document.createElement('a');
      link.download = `brutal-quote-${customWidth}x${customHeight}-${Date.now()}.png`;
      link.href = canvas.toDataURL('image/png', 1.0);
      link.click();
      toast.success('📥 Exported!');
    } catch {
      toast.error('Export failed');
    }
    setExporting(false);
  };
  return <section id="generator" className="py-24 px-4 bg-muted noise-bg">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="font-display text-4xl md:text-6xl uppercase mb-4">{t.generator.title}</h2>
          <p className="font-body text-xl text-muted-foreground">{t.generator.subtitle}</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Preview */}
          <div className="order-2 lg:order-1">
            <div className="sticky top-8 brutal-card p-4">
              <h3 className="font-heading font-bold text-lg uppercase tracking-wider mb-4 flex items-center gap-2">
                {t.generator.preview}
                {autoDesigning && <Loader2 className="w-4 h-4 animate-spin text-accent" />}
              </h3>
              <div className="border-4 border-foreground overflow-hidden">
                <QuoteCanvas canvasRef={canvasRef} quote={quote} author={author} colorScheme={colorScheme} templateStyle={templateStyle} fontSize={fontSize} alignment={alignment} fontFamily={selectedFont.family} />
              </div>
            </div>
          </div>

          {/* Controls */}
          <div className="order-1 lg:order-2 space-y-6">
            {/* AI Panel */}
            <AIQuotePanel onSelectQuote={handleSelectQuote} onAutoDesign={handleAutoDesign} />

            {/* Manual Quote Input */}
            <div className="brutal-card space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-heading font-bold text-lg uppercase tracking-wider">{t.generator.yourQuote}</h3>
                <button onClick={handleRandom} className="brutal-btn py-2 px-3 text-sm flex items-center gap-2">
                  <Shuffle className="w-4 h-4" />{t.generator.random}
                </button>
              </div>
              <textarea value={quote} onChange={e => setQuote(e.target.value)} placeholder={t.generator.placeholder} className="brutal-input w-full h-32 resize-none font-body text-lg" maxLength={500} />
              <input type="text" value={author} onChange={e => setAuthor(e.target.value)} placeholder={t.generator.authorPlaceholder} className="brutal-input w-full font-body" />
              <p className="text-xs font-body text-muted-foreground">
                {charCount}/150 {t.generator.optimal} • 
                <span className={charCount <= 280 ? 'text-accent' : 'text-destructive'}> {charCount}/280 Twitter</span>
              </p>
            </div>

            {/* Templates */}
            <div className="brutal-card space-y-4">
              <h3 className="font-heading font-bold text-lg uppercase tracking-wider">{t.generator.template}</h3>
              <div className="grid grid-cols-4 gap-2">
                {templateStyles.map(tmpl => <button key={tmpl.id} onClick={() => setTemplateStyle(tmpl.id)} className={`brutal-btn py-2 px-1 text-xs relative ${templateStyle === tmpl.id ? 'bg-accent text-accent-foreground' : 'bg-muted text-muted-foreground'}`}>
                    <div className="font-bold uppercase truncate">{lang === 'vi' ? tmpl.nameVi : tmpl.name}</div>
                    {tmpl.pro && <span className="absolute -top-1 -right-1 w-2 h-2 bg-accent rounded-full" />}
                  </button>)}
              </div>
            </div>

            {/* Font Selection */}
            <div className="brutal-card space-y-4">
              <h3 className="font-heading font-bold text-lg uppercase tracking-wider">{t.generator.font}</h3>
              <div className="grid grid-cols-3 gap-2">
                {fontOptions.map(font => <button key={font.id} onClick={() => setFontId(font.id)} className={`brutal-btn py-2 px-2 text-xs ${fontId === font.id ? 'bg-accent text-accent-foreground' : 'bg-muted text-muted-foreground'}`}>
                    <div className="font-bold truncate" style={{
                  fontFamily: font.family
                }}>{font.name}</div>
                    <div className="text-[10px] opacity-70">{font.style}</div>
                  </button>)}
              </div>
            </div>

            {/* Colors */}
            <div className="brutal-card space-y-4">
              <h3 className="font-heading font-bold text-lg uppercase tracking-wider">
                {t.generator.color} <span className="text-muted-foreground text-sm">({t.generator.pressKey})</span>
              </h3>
              <div className="grid grid-cols-4 gap-3">
                {colorSchemes.map((s, i) => <button key={s.id} onClick={() => setColorSchemeId(s.id)} className={`relative p-1 border-4 transition-transform hover:scale-105 ${colorSchemeId === s.id ? 'border-accent scale-105' : 'border-foreground'}`} title={`${i + 1}: ${s.name}`}>
                    <div className="w-full aspect-square flex">
                      <div className="w-1/2 h-full" style={{
                    backgroundColor: s.bg
                  }} />
                      <div className="w-1/2 h-full" style={{
                    backgroundColor: s.accent
                  }} />
                    </div>
                    <span className="absolute top-0 left-1 text-xs font-bold" style={{
                  color: s.text
                }}>{i + 1}</span>
                  </button>)}
              </div>
            </div>

            {/* Customize */}
            <div className="brutal-card space-y-4">
              <h3 className="font-heading font-bold text-lg uppercase tracking-wider">{t.generator.customize}</h3>
              <div className="space-y-2">
                <div className="flex justify-between text-sm font-body">
                  <span>{t.generator.fontSize}</span>
                  <span>{fontSize}px</span>
                </div>
                <Slider value={[fontSize]} onValueChange={v => setFontSize(v[0])} min={16} max={64} step={1} />
              </div>
              <div className="flex gap-2">
                {[{
                v: 'left' as const,
                i: AlignLeft
              }, {
                v: 'center' as const,
                i: AlignCenter
              }, {
                v: 'right' as const,
                i: AlignRight
              }].map(({
                v,
                i: Icon
              }) => <button key={v} onClick={() => setAlignment(v)} className={`brutal-btn p-3 ${alignment === v ? 'bg-accent text-accent-foreground' : 'bg-muted text-muted-foreground'}`}>
                    <Icon className="w-4 h-4" />
                  </button>)}
              </div>
            </div>

            {/* Export */}
            <div className="brutal-card space-y-4">
              <h3 className="font-heading font-bold text-lg uppercase tracking-wider">{t.generator.exportTitle}</h3>
              <div className="grid grid-cols-2 gap-2">
                {exportFormats.map(format => {
                const Icon = format.icon;
                const isPro = format.id === '4k';
                return <button key={format.id} onClick={() => handleExport(format.id)} disabled={exporting} className={`brutal-btn py-2 px-2 text-xs flex items-center gap-1.5 ${isPro ? 'bg-accent text-accent-foreground' : ''}`}>
                      <Icon className="w-3.5 h-3.5 flex-shrink-0" />
                      <span className="truncate">{lang === 'vi' ? format.nameVi : format.name}</span>
                      <span className="text-[10px] opacity-70 hidden sm:inline">({format.size})</span>
                    </button>;
              })}
              </div>
              
              {/* Custom Size Export */}
              <div className="pt-2 border-t-2 border-muted space-y-2">
                <p className="text-xs font-body text-muted-foreground">{t.generator.customSize}</p>
                <div className="flex gap-2">
                  <div className="flex-1">
                    <label className="text-xs text-muted-foreground">{t.generator.width}</label>
                    <input 
                      type="number" 
                      value={customWidth} 
                      onChange={e => {
                        const val = e.target.value;
                        if (val === '') {
                          setCustomWidth(100);
                        } else {
                          setCustomWidth(parseInt(val, 10) || 100);
                        }
                      }}
                      onBlur={e => {
                        const val = parseInt(e.target.value, 10) || 1080;
                        setCustomWidth(Math.max(100, Math.min(4000, val)));
                      }}
                      className="brutal-input w-full text-sm py-1" 
                      min={100} 
                      max={4000} 
                    />
                  </div>
                  <div className="flex-1">
                    <label className="text-xs text-muted-foreground">{t.generator.height}</label>
                    <input 
                      type="number" 
                      value={customHeight} 
                      onChange={e => {
                        const val = e.target.value;
                        if (val === '') {
                          setCustomHeight(100);
                        } else {
                          setCustomHeight(parseInt(val, 10) || 100);
                        }
                      }}
                      onBlur={e => {
                        const val = parseInt(e.target.value, 10) || 1080;
                        setCustomHeight(Math.max(100, Math.min(4000, val)));
                      }}
                      className="brutal-input w-full text-sm py-1" 
                      min={100} 
                      max={4000} 
                    />
                  </div>
                  <button onClick={handleCustomExport} disabled={exporting} className="brutal-btn px-3 text-xs bg-secondary text-secondary-foreground self-end">
                    <Download className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="flex gap-2">
                <button onClick={handleCopy} className="flex-1 brutal-btn bg-secondary text-secondary-foreground flex items-center justify-center gap-2">
                  {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  {copied ? t.generator.copied : t.generator.copy}
                </button>
                <button onClick={handleShare} className="flex-1 brutal-btn bg-accent text-accent-foreground flex items-center justify-center gap-2">
                  <Share2 className="w-4 h-4" />{t.generator.share}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>;
}

// ==================== PRICING ====================
function PricingSection() {
  const { lang, t } = useLanguage();
  const plans = [{
    name: lang === 'vi' ? 'Miễn Phí' : 'Free',
    price: '$0',
    period: lang === 'vi' ? 'mãi mãi' : 'forever',
    icon: Zap,
    highlighted: false,
    features: lang === 'vi' 
      ? ['12 Mẫu thiết kế', 'Tất cả màu sắc', 'Xuất 1080px', '10 quote AI/lần', '9 font chữ', 'Có watermark']
      : ['12 Templates', 'All colors', '1080px export', '10 AI quotes/gen', '9 fonts', 'Watermark'],
    cta: lang === 'vi' ? 'Bắt Đầu Miễn Phí' : 'Get Started Free'
  }, {
    name: 'Pro',
    price: '$9',
    period: lang === 'vi' ? 'tháng' : 'month',
    icon: Crown,
    highlighted: true,
    features: lang === 'vi'
      ? ['Tất cả mẫu', 'Tất cả màu', 'Xuất 4K', 'AI không giới hạn', 'Không watermark', 'Tạo hàng loạt', 'Đặt lịch đăng tự động']
      : ['All templates', 'All colors', '4K export', 'Unlimited AI', 'No watermark', 'Bulk generation', 'Auto-post scheduler'],
    cta: lang === 'vi' ? 'Nâng Cấp Pro' : 'Upgrade to Pro'
  }];
  return <section id="pricing" className="py-24 px-4 noise-bg">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-display text-4xl md:text-6xl uppercase mb-4">{t.pricing.title}</h2>
          <p className="font-body text-xl text-muted-foreground">{t.pricing.subtitle}</p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {plans.map(p => {
          const Icon = p.icon;
          return <div key={p.name} className={`brutal-card relative transition-transform hover:-translate-y-1 ${p.highlighted ? 'border-accent' : ''}`} style={{
            boxShadow: p.highlighted ? '12px 12px 0 hsl(var(--accent))' : '8px 8px 0 hsl(var(--foreground))'
          }}>
              {p.highlighted && <div className="absolute -top-4 -right-4 bg-accent text-accent-foreground px-4 py-2 font-heading font-bold text-sm uppercase border-4 border-foreground">
                    {lang === 'vi' ? 'Phổ Biến' : 'Popular'}
                  </div>}
                <div className="flex items-center gap-3 mb-4">
                  <div className={`p-3 border-4 border-foreground ${p.highlighted ? 'bg-accent text-accent-foreground' : 'bg-secondary text-secondary-foreground'}`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-heading font-bold text-2xl uppercase">{p.name}</h3>
                </div>
                <div className="mb-6">
                  <span className="font-display text-5xl">{p.price}</span>
                  <span className="font-body text-muted-foreground">/{p.period}</span>
                </div>
                <ul className="space-y-3 mb-8">
                  {p.features.map((f, i) => <li key={i} className="flex items-center gap-3 font-body">
                      <Check className="w-5 h-5 text-accent" />{f}
                    </li>)}
                </ul>
                <button className={`w-full brutal-btn ${p.highlighted ? 'bg-accent text-accent-foreground' : ''}`}>
                  {p.cta}
                </button>
              </div>;
        })}
        </div>
      </div>
    </section>;
}

// ==================== FUTURE FEATURES ====================
function FutureFeatures() {
  const features = [{
    icon: Video,
    title: 'Animated Export',
    status: 'Building',
    description: 'MP4 & GIF exports'
  }, {
    icon: Type,
    title: 'Custom Fonts',
    status: 'Soon',
    description: 'Upload your own'
  }, {
    icon: MessageSquare,
    title: 'Community',
    status: 'Planned',
    description: 'Share & discover'
  }, {
    icon: Coffee,
    title: 'Bulk Mode',
    status: 'Planned',
    description: '50 quotes in 1 min'
  }];
  return <section className="py-24 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-block border-4 border-foreground px-4 py-2 mb-4 bg-secondary text-secondary-foreground">
            <span className="font-heading font-bold text-sm uppercase">🚀 Roadmap</span>
          </div>
          <h2 className="font-display text-4xl md:text-6xl uppercase mb-4">Coming Soon</h2>
          <p className="font-body text-lg text-muted-foreground">We're cooking. Stay tuned bestie.</p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map(f => {
          const Icon = f.icon;
          return <div key={f.title} className="brutal-card hover:-translate-y-1 transition-transform">
                <div className="flex items-start justify-between mb-4">
                  <div className="p-3 border-4 border-foreground bg-muted">
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="px-3 py-1 text-xs font-heading font-bold uppercase bg-accent text-accent-foreground">{f.status}</span>
                </div>
                <h3 className="font-heading font-bold text-lg uppercase">{f.title}</h3>
                <p className="text-sm text-muted-foreground mt-1">{f.description}</p>
              </div>;
        })}
        </div>
      </div>
    </section>;
}

// ==================== FOOTER ====================
function Footer() {
  return <footer className="border-t-4 border-foreground bg-card py-12 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="grid md:grid-cols-3 gap-12">
          <div>
            <h3 className="font-display text-2xl uppercase mb-4">Brutal Quotes</h3>
            <p className="font-body text-muted-foreground mb-4">
              Create stunning quote graphics with AI magic and raw brutalism aesthetic. No cap.
            </p>
            <div className="flex gap-3">
              {[Twitter, Instagram, Github].map((Icon, i) => <a key={i} href="#" className="p-2 border-4 border-foreground hover:bg-foreground hover:text-background transition-colors">
                  <Icon className="w-5 h-5" />
                </a>)}
            </div>
          </div>
          <div>
            <h4 className="font-heading font-bold text-lg uppercase mb-4">Links</h4>
            <ul className="space-y-2 font-body">
              <li><a href="#generator" className="hover:underline decoration-4 underline-offset-4">Generator</a></li>
              <li><a href="#pricing" className="hover:underline decoration-4 underline-offset-4">Pricing</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-heading font-bold text-lg uppercase mb-4">🐛 Updates</h4>
            <ul className="space-y-2 font-body text-sm text-muted-foreground">
              <li className="flex items-start gap-2">
                <span className="w-2 h-2 mt-2 bg-accent flex-shrink-0" />
                v1.1.0 - AI Quote Generation
              </li>
              <li className="flex items-start gap-2">
                <span className="w-2 h-2 mt-2 bg-muted-foreground flex-shrink-0" />
                v1.0.0 - Initial release
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t-4 border-muted flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-body text-sm text-muted-foreground flex items-center gap-1">
            Made with <Heart className="w-4 h-4 text-accent fill-accent" /> using brutalism
          </p>
          <p className="font-body text-sm text-muted-foreground">© {new Date().getFullYear()} Brutal Quotes</p>
        </div>
      </div>
    </footer>;
}

// ==================== MAIN PAGE ====================
export default function Index() {
  const [lang, setLang] = useState<Language>('en');
  const t = translations[lang];
  return <LanguageContext.Provider value={{
    lang,
    setLang,
    t
  }}>
      <main className="min-h-screen bg-background">
        {/* Language Switcher */}
        <div className="fixed top-4 right-4 z-50">
          <button onClick={() => setLang(lang === 'en' ? 'vi' : 'en')} className="brutal-btn py-2 px-3 text-sm flex items-center gap-2 bg-accent">
            <Globe className="w-4 h-4" />
            {lang === 'en' ? '🇻🇳 VI' : '🇬🇧 EN'}
          </button>
        </div>
        <Hero />
        <QuoteGenerator />
        <PricingSection />
        <FutureFeatures />
        <Footer />
      </main>
    </LanguageContext.Provider>;
}