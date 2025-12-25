import { Instagram, Video, Twitter, Heart, MessageSquare, Crown, Layers, Flame, Moon, Zap, Laugh } from 'lucide-react';

export type ColorSchemeId = 'cyber' | 'bold' | 'pastel' | 'mono' | 'earth' | 'miami' | 'industrial' | 'sunset';
export type TemplateStyleId = 'paper' | 'retro' | 'geometry' | 'neon' | 'minimal' | 'y2k' | 'glassmorphism' | 'vaporwave' | 'polaroid' | 'newspaper' | 'gradient' | 'comic';
export type ExportFormat = 'instagram' | 'facebook' | 'twitter' | 'thread' | 'story' | 'pinterest' | '4k' | 'tiktok' | 'custom';
export type FileFormat = 'png' | 'jpg' | 'webp';

export const fileFormats: { id: FileFormat; name: string; mime: string; quality: number }[] = [
  { id: 'png', name: 'PNG', mime: 'image/png', quality: 1.0 },
  { id: 'jpg', name: 'JPG', mime: 'image/jpeg', quality: 0.92 },
  { id: 'webp', name: 'WebP', mime: 'image/webp', quality: 0.9 }
];
export type MoodId = 'motivation' | 'heartbreak' | 'success' | 'humor' | 'calm' | 'rebellion';
export type StyleId = 'inspirational' | 'sarcastic' | 'philosophical' | 'gen-z' | 'poetic';
export type FontId = 'default' | 'playfair' | 'bebas' | 'dancing' | 'oswald' | 'pacifico' | 'montserrat' | 'roboto-slab' | 'lora';

export interface ColorScheme {
  id: ColorSchemeId;
  name: string;
  bg: string;
  accent: string;
  text: string;
}

export interface Quote {
  id?: string;
  text: string;
  author: string;
  views?: number;
  saves?: number;
  shares?: number;
  templateId?: TemplateStyleId;
  colorSchemeId?: ColorSchemeId;
  createdAt?: Date;
}

export interface FontOption {
  id: FontId;
  name: string;
  nameVi: string;
  family: string;
  style: string;
}

export interface Template {
  id: string;
  name: string;
  nameVi: string;
  style: TemplateStyleId;
  colorScheme: ColorSchemeId;
  uses: number;
  likes: number;
  isOfficial: boolean;
  isPro?: boolean;
  creatorId?: string;
  creatorName?: string;
  createdAt?: Date;
  preview?: string;
}

export interface ExportFormatConfig {
  id: ExportFormat;
  name: string;
  nameVi: string;
  size: string;
  width: number;
  height: number;
  icon: typeof Instagram;
}

export const colorSchemes: ColorScheme[] = [
  { id: 'cyber', name: 'Cyber', bg: '#000000', accent: '#00FF41', text: '#FFFFFF' },
  { id: 'bold', name: 'Bold', bg: '#FF0000', accent: '#FFFF00', text: '#000000' },
  { id: 'pastel', name: 'Pastel', bg: '#FFE5E5', accent: '#FF6B9D', text: '#000000' },
  { id: 'mono', name: 'Mono', bg: '#FFFFFF', accent: '#FF0000', text: '#000000' },
  { id: 'earth', name: 'Earth', bg: '#F5E6D3', accent: '#B5651D', text: '#3D2914' },
  { id: 'miami', name: 'Miami', bg: '#FF69B4', accent: '#00FFFF', text: '#FFFFFF' },
  { id: 'industrial', name: 'Industrial', bg: '#6B7B8A', accent: '#E85D04', text: '#FFFFFF' },
  { id: 'sunset', name: 'Sunset', bg: '#FF8C42', accent: '#E63946', text: '#000000' }
];

export const fontOptions: FontOption[] = [
  { id: 'default', name: 'Default', nameVi: 'Mặc Định', family: 'inherit', style: 'Bold Sans' },
  { id: 'playfair', name: 'Playfair', nameVi: 'Playfair', family: "'Playfair Display', serif", style: 'Elegant Serif' },
  { id: 'bebas', name: 'Bebas Neue', nameVi: 'Bebas Neue', family: "'Bebas Neue', sans-serif", style: 'Bold Display' },
  { id: 'dancing', name: 'Dancing Script', nameVi: 'Dancing Script', family: "'Dancing Script', cursive", style: 'Handwritten' },
  { id: 'oswald', name: 'Oswald', nameVi: 'Oswald', family: "'Oswald', sans-serif", style: 'Modern Sans' },
  { id: 'pacifico', name: 'Pacifico', nameVi: 'Pacifico', family: "'Pacifico', cursive", style: 'Fun Script' },
  { id: 'montserrat', name: 'Montserrat', nameVi: 'Montserrat', family: "'Montserrat', sans-serif", style: 'Clean Sans' },
  { id: 'roboto-slab', name: 'Roboto Slab', nameVi: 'Roboto Slab', family: "'Roboto Slab', serif", style: 'Slab Serif' },
  { id: 'lora', name: 'Lora', nameVi: 'Lora', family: "'Lora', serif", style: 'Classic Serif' }
];

export const templateStyles: { id: TemplateStyleId; name: string; nameVi: string; pro?: boolean }[] = [
  { id: 'paper', name: 'Paper Craft', nameVi: 'Giấy Thủ Công' },
  { id: 'retro', name: 'Retro Pop', nameVi: 'Retro Pop' },
  { id: 'geometry', name: 'Geometry', nameVi: 'Hình Học' },
  { id: 'minimal', name: 'Minimal', nameVi: 'Tối Giản' },
  { id: 'neon', name: 'Neon Glow', nameVi: 'Neon Phát Sáng' },
  { id: 'y2k', name: 'Y2K Vibes', nameVi: 'Y2K', pro: true },
  { id: 'glassmorphism', name: 'Glass', nameVi: 'Kính Mờ', pro: true },
  { id: 'vaporwave', name: 'Vaporwave', nameVi: 'Vaporwave' },
  { id: 'polaroid', name: 'Polaroid', nameVi: 'Polaroid' },
  { id: 'newspaper', name: 'Newspaper', nameVi: 'Báo Chí' },
  { id: 'gradient', name: 'Gradient', nameVi: 'Gradient' },
  { id: 'comic', name: 'Comic', nameVi: 'Truyện Tranh', pro: true }
];

export const exportFormats: ExportFormatConfig[] = [
  { id: 'instagram', name: 'Instagram', nameVi: 'Instagram', size: '1080×1080', width: 1080, height: 1080, icon: Instagram },
  { id: 'story', name: 'Story/Reels', nameVi: 'Story/Reels', size: '1080×1920', width: 1080, height: 1920, icon: Video },
  { id: 'tiktok', name: 'TikTok', nameVi: 'TikTok', size: '1080×1920', width: 1080, height: 1920, icon: Video },
  { id: 'twitter', name: 'Twitter/X', nameVi: 'Twitter/X', size: '1200×675', width: 1200, height: 675, icon: Twitter },
  { id: 'thread', name: 'Thread', nameVi: 'Thread', size: '1080×1350', width: 1080, height: 1350, icon: Layers },
  { id: 'facebook', name: 'Facebook', nameVi: 'Facebook', size: '1200×630', width: 1200, height: 630, icon: MessageSquare },
  { id: 'pinterest', name: 'Pinterest', nameVi: 'Pinterest', size: '1000×1500', width: 1000, height: 1500, icon: Heart },
  { id: '4k', name: '4K Export', nameVi: 'Xuất 4K', size: '2160×2160', width: 2160, height: 2160, icon: Crown }
];

export const moods: { id: MoodId; name: string; nameVi: string; icon: typeof Flame; emoji: string }[] = [
  { id: 'motivation', name: 'Motivation', nameVi: 'Động Lực', icon: Flame, emoji: '🔥' },
  { id: 'heartbreak', name: 'Heartbreak', nameVi: 'Thất Tình', icon: Heart, emoji: '💔' },
  { id: 'success', name: 'Success', nameVi: 'Thành Công', icon: Crown, emoji: '👑' },
  { id: 'humor', name: 'Gen Z Humor', nameVi: 'Hài Gen Z', icon: Laugh, emoji: '💀' },
  { id: 'calm', name: 'Inner Peace', nameVi: 'Bình Yên', icon: Moon, emoji: '🌙' },
  { id: 'rebellion', name: 'Rebellion', nameVi: 'Nổi Loạn', icon: Zap, emoji: '⚡' }
];

export const quoteStyles: { id: StyleId; name: string; nameVi: string }[] = [
  { id: 'inspirational', name: 'Inspirational', nameVi: 'Truyền Cảm Hứng' },
  { id: 'sarcastic', name: 'Sarcastic', nameVi: 'Châm Biếm' },
  { id: 'philosophical', name: 'Deep', nameVi: 'Triết Lý' },
  { id: 'gen-z', name: 'Gen Z', nameVi: 'Gen Z' },
  { id: 'poetic', name: 'Poetic', nameVi: 'Thơ Ca' }
];

export const staticQuotes: Quote[] = [
  { text: "The only way to do great work is to love what you do.", author: "Steve Jobs" },
  { text: "Less is more.", author: "Ludwig Mies van der Rohe" },
  { text: "Simplicity is the ultimate sophistication.", author: "Leonardo da Vinci" },
  { text: "Make it simple, but significant.", author: "Don Draper" },
  { text: "Design is thinking made visual.", author: "Saul Bass" },
  { text: "Creativity takes courage.", author: "Henri Matisse" },
  { text: "Stay hungry, stay foolish.", author: "Steve Jobs" },
  { text: "Done is better than perfect.", author: "Sheryl Sandberg" },
  { text: "Be yourself; everyone else is already taken.", author: "Oscar Wilde" },
  { text: "In the middle of difficulty lies opportunity.", author: "Albert Einstein" },
  { text: "The best time to plant a tree was 20 years ago. The second best time is now.", author: "Chinese Proverb" },
  { text: "Your time is limited, don't waste it living someone else's life.", author: "Steve Jobs" },
  { text: "Success is not final, failure is not fatal.", author: "Winston Churchill" },
  { text: "It does not matter how slowly you go as long as you do not stop.", author: "Confucius" },
  { text: "Believe you can and you're halfway there.", author: "Theodore Roosevelt" }
];

export const getScheme = (id: ColorSchemeId): ColorScheme => 
  colorSchemes.find(s => s.id === id) || colorSchemes[0];

export const getRandomQuote = () => 
  staticQuotes[Math.floor(Math.random() * staticQuotes.length)];

export const calculateTrendingScore = (quote: Quote): number => {
  const shares = quote.shares || 0;
  const saves = quote.saves || 0;
  const views = quote.views || 0;
  return (shares * 3) + (saves * 2) + views;
};
