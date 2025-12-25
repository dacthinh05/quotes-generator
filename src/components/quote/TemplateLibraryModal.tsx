import { useEffect, useMemo, useState } from 'react';
import { X } from 'lucide-react';
import { toast } from 'sonner';
import { useLanguage } from '@/contexts/LanguageContext';
import { useIsMobile } from '@/hooks/use-mobile';
import { QuoteCanvas } from '@/components/quote/QuoteCanvas';
import { useAuth } from '@/contexts/AuthContext';
import { supabase } from '@/integrations/supabase/client';
import type { Database } from '@/integrations/supabase/types';
import { getScheme, fontOptions, ColorSchemeId, TemplateStyleId, FontId } from '@/types/quote';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Drawer, DrawerContent, DrawerHeader, DrawerTitle } from '@/components/ui/drawer';
import { Input } from '@/components/ui/input';

interface TemplateLibraryModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  selectedTemplate: TemplateStyleId;
  selectedColorScheme: ColorSchemeId;
  onSelectTemplate: (template: TemplateStyleId) => void;
  onSelectColorScheme: (colorScheme: ColorSchemeId) => void;
  onApplyPreset: (preset: TemplatePreset) => void;
  onApplyUserTemplate: (tmpl: Database['public']['Tables']['user_templates']['Row']) => void;
  quote: string;
  author: string;
  fontSize: number;
  alignment: 'left' | 'center' | 'right';
  fontFamily: string;
  isPro: boolean;
}

type Tab = 'presets_free' | 'presets_vip' | 'my' | 'community';
type UserTemplateRow = Database['public']['Tables']['user_templates']['Row'];

export type TemplatePreset = {
  id: string;
  name: string;
  nameVi: string;
  description?: string;
  pro?: boolean;
  templateStyle: TemplateStyleId;
  colorSchemeId: ColorSchemeId;
  fontId: FontId;
  fontSize: number;
  alignment: 'left' | 'center' | 'right';
};

const freePresets: TemplatePreset[] = [
  {
    id: 'free-neon-cyber',
    name: 'Neon Cyber',
    nameVi: 'Neon Cyber',
    description: 'neon • cyberpunk • bold',
    templateStyle: 'neon',
    colorSchemeId: 'cyber',
    fontId: 'bebas',
    fontSize: 36,
    alignment: 'center',
  },
  {
    id: 'free-clean-minimal',
    name: 'Clean Minimal',
    nameVi: 'Tối giản',
    description: 'minimal • clean • typography',
    templateStyle: 'minimal',
    colorSchemeId: 'mono',
    fontId: 'montserrat',
    fontSize: 30,
    alignment: 'left',
  },
  {
    id: 'free-retro-pop',
    name: 'Retro Pop',
    nameVi: 'Retro Pop',
    description: 'retro • pop • punchy',
    templateStyle: 'retro',
    colorSchemeId: 'bold',
    fontId: 'bebas',
    fontSize: 38,
    alignment: 'center',
  },
  {
    id: 'free-paper-soft',
    name: 'Paper Soft',
    nameVi: 'Giấy mềm',
    description: 'paper • editorial • soft',
    templateStyle: 'paper',
    colorSchemeId: 'pastel',
    fontId: 'playfair',
    fontSize: 30,
    alignment: 'left',
  },
  {
    id: 'free-y2k-miami',
    name: 'Y2K Miami',
    nameVi: 'Y2K Miami',
    description: 'y2k • glossy • miami',
    templateStyle: 'y2k',
    colorSchemeId: 'miami',
    fontId: 'oswald',
    fontSize: 34,
    alignment: 'center',
  },
  {
    id: 'free-gradient-sunset',
    name: 'Gradient Sunset',
    nameVi: 'Gradient Hoàng hôn',
    description: 'gradient • warm • sunset',
    templateStyle: 'gradient',
    colorSchemeId: 'sunset',
    fontId: 'lora',
    fontSize: 30,
    alignment: 'center',
  },
  {
    id: 'free-newspaper-earth',
    name: 'Newspaper Earth',
    nameVi: 'Báo chí',
    description: 'newspaper • earthy • serif',
    templateStyle: 'newspaper',
    colorSchemeId: 'earth',
    fontId: 'roboto-slab',
    fontSize: 28,
    alignment: 'left',
  },
  {
    id: 'free-polaroid-pastel',
    name: 'Polaroid Pastel',
    nameVi: 'Polaroid Pastel',
    description: 'polaroid • cute • pastel',
    templateStyle: 'polaroid',
    colorSchemeId: 'pastel',
    fontId: 'dancing',
    fontSize: 32,
    alignment: 'center',
  },
  {
    id: 'free-geometry-industrial',
    name: 'Geometry Industrial',
    nameVi: 'Hình học công nghiệp',
    description: 'geometry • sharp • modern',
    templateStyle: 'geometry',
    colorSchemeId: 'industrial',
    fontId: 'oswald',
    fontSize: 32,
    alignment: 'left',
  },
  {
    id: 'free-geometry-miami',
    name: 'Geometry Miami',
    nameVi: 'Hình học Miami',
    description: 'geometry • vibrant • miami',
    templateStyle: 'geometry',
    colorSchemeId: 'miami',
    fontId: 'bebas',
    fontSize: 36,
    alignment: 'center',
  },
  {
    id: 'free-vaporwave-pastel',
    name: 'Vaporwave Pastel',
    nameVi: 'Vaporwave Pastel',
    description: 'vapor • dreamy • pastel',
    templateStyle: 'vaporwave',
    colorSchemeId: 'pastel',
    fontId: 'pacifico',
    fontSize: 30,
    alignment: 'center',
  },
  {
    id: 'free-vaporwave-cyber',
    name: 'Vaporwave Cyber',
    nameVi: 'Vaporwave Cyber',
    description: 'vapor • neon • cyber',
    templateStyle: 'vaporwave',
    colorSchemeId: 'cyber',
    fontId: 'oswald',
    fontSize: 34,
    alignment: 'center',
  },
  {
    id: 'free-paper-earth',
    name: 'Paper Earth',
    nameVi: 'Giấy mộc',
    description: 'paper • calm • earth',
    templateStyle: 'paper',
    colorSchemeId: 'earth',
    fontId: 'lora',
    fontSize: 30,
    alignment: 'left',
  },
  {
    id: 'free-gradient-cyber',
    name: 'Gradient Cyber',
    nameVi: 'Gradient Cyber',
    description: 'gradient • neon • cyber',
    templateStyle: 'gradient',
    colorSchemeId: 'cyber',
    fontId: 'bebas',
    fontSize: 38,
    alignment: 'center',
  },
  {
    id: 'free-newspaper-mono',
    name: 'Newspaper Mono',
    nameVi: 'Báo chí Mono',
    description: 'newspaper • mono • editorial',
    templateStyle: 'newspaper',
    colorSchemeId: 'mono',
    fontId: 'roboto-slab',
    fontSize: 28,
    alignment: 'left',
  },
  {
    id: 'free-minimal-industrial',
    name: 'Minimal Industrial',
    nameVi: 'Tối giản công nghiệp',
    description: 'minimal • contrast • industrial',
    templateStyle: 'minimal',
    colorSchemeId: 'industrial',
    fontId: 'montserrat',
    fontSize: 30,
    alignment: 'left',
  },
  {
    id: 'free-retro-sunset',
    name: 'Retro Sunset',
    nameVi: 'Retro hoàng hôn',
    description: 'retro • warm • sunset',
    templateStyle: 'retro',
    colorSchemeId: 'sunset',
    fontId: 'bebas',
    fontSize: 38,
    alignment: 'center',
  },
];

const vipPresets: TemplatePreset[] = [
  {
    id: 'vip-glass-mono',
    name: 'Glass Mono',
    nameVi: 'Kính mờ',
    pro: true,
    description: 'glass • premium • minimal',
    templateStyle: 'glassmorphism',
    colorSchemeId: 'industrial',
    fontId: 'montserrat',
    fontSize: 30,
    alignment: 'center',
  },
  {
    id: 'vip-comic-bold',
    name: 'Comic Bold',
    nameVi: 'Truyện tranh',
    pro: true,
    description: 'comic • viral • bold',
    templateStyle: 'comic',
    colorSchemeId: 'bold',
    fontId: 'bebas',
    fontSize: 38,
    alignment: 'center',
  },
  {
    id: 'vip-vaporwave-miami',
    name: 'Vaporwave Miami',
    nameVi: 'Vaporwave',
    pro: true,
    description: 'vapor • glossy • miami',
    templateStyle: 'vaporwave',
    colorSchemeId: 'miami',
    fontId: 'oswald',
    fontSize: 34,
    alignment: 'center',
  },
  {
    id: 'vip-y2k-cyber',
    name: 'Y2K Cyber',
    nameVi: 'Y2K Cyber',
    pro: true,
    description: 'y2k • chrome • cyber',
    templateStyle: 'y2k',
    colorSchemeId: 'cyber',
    fontId: 'bebas',
    fontSize: 36,
    alignment: 'center',
  },
  {
    id: 'vip-paper-lux',
    name: 'Paper Luxury',
    nameVi: 'Giấy sang',
    pro: true,
    description: 'paper • luxury • serif',
    templateStyle: 'paper',
    colorSchemeId: 'earth',
    fontId: 'playfair',
    fontSize: 32,
    alignment: 'left',
  },
  {
    id: 'vip-gradient-industrial',
    name: 'Gradient Industrial',
    nameVi: 'Gradient công nghiệp',
    pro: true,
    description: 'gradient • premium • industrial',
    templateStyle: 'gradient',
    colorSchemeId: 'industrial',
    fontId: 'roboto-slab',
    fontSize: 28,
    alignment: 'left',
  },
  {
    id: 'vip-polaroid-mono',
    name: 'Polaroid Mono',
    nameVi: 'Polaroid Mono',
    pro: true,
    description: 'polaroid • clean • mono',
    templateStyle: 'polaroid',
    colorSchemeId: 'mono',
    fontId: 'lora',
    fontSize: 30,
    alignment: 'center',
  },
  {
    id: 'vip-retro-sunset',
    name: 'Retro Sunset',
    nameVi: 'Retro hoàng hôn',
    pro: true,
    description: 'retro • premium • warm',
    templateStyle: 'retro',
    colorSchemeId: 'sunset',
    fontId: 'bebas',
    fontSize: 38,
    alignment: 'center',
  },
  {
    id: 'vip-glass-miami',
    name: 'Glass Miami',
    nameVi: 'Kính Miami',
    pro: true,
    description: 'glass • vibrant • miami',
    templateStyle: 'glassmorphism',
    colorSchemeId: 'miami',
    fontId: 'oswald',
    fontSize: 32,
    alignment: 'center',
  },
  {
    id: 'vip-y2k-sunset',
    name: 'Y2K Sunset',
    nameVi: 'Y2K hoàng hôn',
    pro: true,
    description: 'y2k • glossy • sunset',
    templateStyle: 'y2k',
    colorSchemeId: 'sunset',
    fontId: 'bebas',
    fontSize: 36,
    alignment: 'center',
  },
  {
    id: 'vip-comic-cyber',
    name: 'Comic Cyber',
    nameVi: 'Comic Cyber',
    pro: true,
    description: 'comic • neon • cyber',
    templateStyle: 'comic',
    colorSchemeId: 'cyber',
    fontId: 'bebas',
    fontSize: 38,
    alignment: 'center',
  },
  {
    id: 'vip-gradient-miami',
    name: 'Gradient Miami',
    nameVi: 'Gradient Miami',
    pro: true,
    description: 'gradient • premium • miami',
    templateStyle: 'gradient',
    colorSchemeId: 'miami',
    fontId: 'pacifico',
    fontSize: 30,
    alignment: 'center',
  },
  {
    id: 'vip-paper-mono',
    name: 'Paper Mono',
    nameVi: 'Giấy Mono',
    pro: true,
    description: 'paper • editorial • mono',
    templateStyle: 'paper',
    colorSchemeId: 'mono',
    fontId: 'playfair',
    fontSize: 32,
    alignment: 'left',
  },
];

function TemplateLibraryContent({
  selectedTemplate,
  selectedColorScheme,
  onApplyPreset,
  onApplyUserTemplate,
  onClose,
  quote,
  author,
  fontSize,
  alignment,
  fontFamily,
  isPro,
}: {
  selectedTemplate: TemplateStyleId;
  selectedColorScheme: ColorSchemeId;
  onApplyPreset: (preset: TemplatePreset) => void;
  onApplyUserTemplate: (tmpl: UserTemplateRow) => void;
  onClose: () => void;
  quote: string;
  author: string;
  fontSize: number;
  alignment: 'left' | 'center' | 'right';
  fontFamily: string;
  isPro: boolean;
}) {
  const { lang, t } = useLanguage();
  const { user } = useAuth();
  const [tab, setTab] = useState<Tab>('presets_free');
  const [query, setQuery] = useState('');
  const [hoverPresetId, setHoverPresetId] = useState<string | null>(null);
  const [hoverUserTemplate, setHoverUserTemplate] = useState<UserTemplateRow | null>(null);
  const [loading, setLoading] = useState(false);
  const [communityTemplates, setCommunityTemplates] = useState<UserTemplateRow[]>([]);
  const [myTemplates, setMyTemplates] = useState<UserTemplateRow[]>([]);

  const hoveredPreset = useMemo(() => {
    if (!hoverPresetId) return null;
    return [...freePresets, ...vipPresets].find((p) => p.id === hoverPresetId) ?? null;
  }, [hoverPresetId]);

  const previewScheme = useMemo(() => {
    if (hoveredPreset) {
      return getScheme(hoveredPreset.colorSchemeId);
    }

    const base = getScheme(selectedColorScheme);
    if (!hoverUserTemplate) return base;

    const bgType = hoverUserTemplate.bg_type ?? 'solid';
    const bg1 = hoverUserTemplate.bg_color1 ?? base.bg;
    const bg2 = hoverUserTemplate.bg_color2 ?? base.accent;
    return {
      ...base,
      bg: bgType === 'gradient' ? `linear-gradient(135deg, ${bg1}, ${bg2})` : bg1,
      accent: hoverUserTemplate.accent_color ?? base.accent,
      text: hoverUserTemplate.text_color ?? base.text,
    };
  }, [hoverUserTemplate, hoveredPreset, selectedColorScheme]);

  const previewTemplateStyle = hoveredPreset?.templateStyle ?? selectedTemplate;

  const previewFontFamily = useMemo(() => {
    if (hoveredPreset) {
      return fontOptions.find((f) => f.id === hoveredPreset.fontId)?.family ?? fontFamily;
    }

    if (hoverUserTemplate) {
      const nextFontId = (hoverUserTemplate.font_id ?? 'default') as FontId;
      return fontOptions.find((f) => f.id === nextFontId)?.family ?? fontFamily;
    }

    return fontFamily;
  }, [fontFamily, hoverUserTemplate, hoveredPreset]);

  const filteredFreePresets = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return freePresets;
    return freePresets.filter((p) => `${p.name} ${p.nameVi} ${p.description ?? ''}`.toLowerCase().includes(q));
  }, [query]);

  const filteredVipPresets = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return vipPresets;
    return vipPresets.filter((p) => `${p.name} ${p.nameVi} ${p.description ?? ''}`.toLowerCase().includes(q));
  }, [query]);

  useEffect(() => {
    const fetchTemplates = async () => {
      setLoading(true);
      try {
        const [{ data: community }, { data: mine }] = await Promise.all([
          supabase
            .from('user_templates')
            .select('*')
            .eq('is_public', true)
            .order('likes', { ascending: false })
            .limit(20),
          user
            ? supabase
                .from('user_templates')
                .select('*')
                .eq('user_id', user.id)
                .order('updated_at', { ascending: false })
            : Promise.resolve({ data: [] } as { data: UserTemplateRow[] }),
        ]);

        setCommunityTemplates(community || []);
        setMyTemplates(mine || []);
      } catch (e) {
        console.error('Failed to fetch templates:', e);
      } finally {
        setLoading(false);
      }
    };

    if (tab === 'community' || tab === 'my') {
      fetchTemplates();
    }
  }, [tab, user]);

  const renderPresetGrid = (presets: TemplatePreset[]) => (
    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
      {presets.map((preset) => {
        const scheme = getScheme(preset.colorSchemeId);
        const font = fontOptions.find((f) => f.id === preset.fontId) ?? fontOptions[0];
        const disabled = !!preset.pro && !isPro;

        return (
          <button
            key={preset.id}
            type="button"
            onMouseEnter={() => setHoverPresetId(preset.id)}
            onMouseLeave={() => setHoverPresetId((prev) => (prev === preset.id ? null : prev))}
            onClick={() => {
              if (disabled) {
                toast.error(lang === 'vi' ? '👑 Cần VIP để dùng preset này' : '👑 VIP required for this preset');
                return;
              }
              onApplyPreset(preset);
              toast.success(lang === 'vi' ? `✅ Đã áp dụng: ${lang === 'vi' ? preset.nameVi : preset.name}` : `✅ Applied: ${preset.name}`);
              onClose();
            }}
            className={`group relative overflow-hidden border-2 transition-all duration-200 ${
              disabled
                ? 'border-foreground/20 opacity-60 cursor-not-allowed'
                : 'border-foreground/20 hover:border-accent hover:scale-[1.02] hover:shadow-xl'
            }`}
            disabled={disabled}
          >
            <div className="relative aspect-square bg-background">
              <div className="absolute inset-0">
                <QuoteCanvas
                  quote={quote}
                  author={author}
                  colorScheme={scheme}
                  templateStyle={preset.templateStyle}
                  fontSize={Math.max(18, Math.min(26, preset.fontSize - 8))}
                  alignment={preset.alignment}
                  fontFamily={font.family}
                />
              </div>
              {!!preset.pro && (
                <div className="absolute top-2 left-2 bg-accent text-accent-foreground text-[10px] font-heading font-bold uppercase px-2 py-1 border border-foreground">
                  VIP
                </div>
              )}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-3 text-left">
                  <div className="text-white text-xs font-bold truncate">
                    {lang === 'vi' ? preset.nameVi : preset.name}
                  </div>
                  <div className="text-white/80 text-[10px] truncate">
                    {(preset.description ?? `${preset.templateStyle} • ${preset.colorSchemeId} • ${preset.fontId}`).toLowerCase()}
                  </div>
                </div>
              </div>
              {disabled && (
                <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                  <span className="text-4xl">🔒</span>
                </div>
              )}
            </div>
          </button>
        );
      })}
    </div>
  );

  const renderTemplateGrid = (templates: UserTemplateRow[], showLock: boolean = false) => (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
      {templates.map((tmpl) => (
        <button
          key={tmpl.id}
          type="button"
          onMouseEnter={() => setHoverUserTemplate(tmpl)}
          onMouseLeave={() => setHoverUserTemplate(null)}
          onClick={() => {
            if (showLock && !isPro) {
              toast.error(lang === 'vi' ? '👑 Cần VIP để sử dụng' : '👑 VIP required');
              return;
            }
            onApplyUserTemplate(tmpl);
            toast.success(lang === 'vi' ? `✅ ${tmpl.name}` : `✅ ${tmpl.name}`);
          }}
          className={`group relative overflow-hidden border-2 transition-all duration-200 ${
            showLock && !isPro
              ? 'border-foreground/20 opacity-60 cursor-not-allowed'
              : 'border-foreground/20 hover:border-accent hover:scale-[1.02] hover:shadow-xl'
          }`}
          disabled={showLock && !isPro}
        >
          <div className="relative aspect-square bg-background">
            <div className="absolute inset-0">
              {(() => {
                const base = getScheme(selectedColorScheme);
                const bgType = tmpl.bg_type ?? 'solid';
                const bg1 = tmpl.bg_color1 ?? base.bg;
                const bg2 = tmpl.bg_color2 ?? base.accent;
                const scheme = {
                  ...base,
                  bg: bgType === 'gradient' ? `linear-gradient(135deg, ${bg1}, ${bg2})` : bg1,
                  accent: tmpl.accent_color ?? base.accent,
                  text: tmpl.text_color ?? base.text,
                };
                const nextFontId = (tmpl.font_id ?? 'default') as FontId;
                const font = fontOptions.find((f) => f.id === nextFontId) ?? fontOptions[0];
                const nextAlignment = (tmpl.alignment as 'left' | 'center' | 'right' | null) ?? 'center';
                const align = nextAlignment === 'left' || nextAlignment === 'center' || nextAlignment === 'right' ? nextAlignment : 'center';
                const size = typeof tmpl.font_size === 'number' ? Math.min(36, Math.max(18, tmpl.font_size - 6)) : 24;

                return (
                  <QuoteCanvas
                    quote={quote}
                    author={author}
                    colorScheme={scheme}
                    templateStyle={selectedTemplate}
                    fontSize={size}
                    alignment={align}
                    fontFamily={font.family}
                  />
                );
              })()}
            </div>

            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity">
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-3 text-left">
                <div className="text-white text-xs font-bold truncate">{tmpl.name}</div>
                <div className="text-white/80 text-[10px] truncate">
                  {(tmpl.description ?? '').toLowerCase()}
                </div>
              </div>
            </div>
          </div>
          {showLock && !isPro && (
            <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
              <span className="text-4xl">🔒</span>
            </div>
          )}
        </button>
      ))}
    </div>
  );

  return (
    <div className="grid lg:grid-cols-[350px_1fr] gap-6 max-h-[80vh]">
      {/* Preview */}
      <div className="space-y-3">
        <div className="font-heading font-bold text-sm uppercase">
          {lang === 'vi' ? 'Xem trước' : 'Preview'}
        </div>
        <div className="border-4 border-foreground overflow-hidden bg-background">
          <QuoteCanvas
            quote={quote}
            author={author}
            colorScheme={previewScheme}
            templateStyle={previewTemplateStyle}
            fontSize={Math.min(40, Math.max(22, fontSize))}
            alignment={alignment}
            fontFamily={previewFontFamily}
          />
        </div>
        <div className="text-xs text-muted-foreground">
          {lang === 'vi'
            ? 'Di chuột lên preset để xem trước, click để áp dụng.'
            : 'Hover a preset to preview, click to apply.'}
        </div>
      </div>

      {/* Templates & Controls */}
      <div className="space-y-4 overflow-y-auto max-h-[75vh] pr-2">
        <div className="space-y-2">
          <div className="font-heading font-bold text-sm uppercase">
            {lang === 'vi' ? 'Preset Gallery' : 'Preset Gallery'}
          </div>
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={lang === 'vi' ? 'Tìm preset… (neon, retro, y2k...)' : 'Search presets… (neon, retro, y2k...)'}
          />
        </div>

        <div className="flex gap-1 border-4 border-foreground p-1 bg-muted">
          {([
            { id: 'presets_free' as const, label: lang === 'vi' ? '✨ Preset Free' : '✨ Free Presets' },
            { id: 'presets_vip' as const, label: lang === 'vi' ? '👑 Preset VIP' : '👑 VIP Presets' },
            { id: 'my' as const, label: lang === 'vi' ? '📁 Của tôi' : '📁 My' },
            { id: 'community' as const, label: lang === 'vi' ? '🌍 Cộng đồng' : '🌍 Community' },
          ] as const).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`flex-1 py-2 px-2 font-heading font-bold text-xs uppercase transition-colors ${
                tab === item.id ? 'bg-foreground text-background' : 'hover:bg-background'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {tab === 'presets_free' && (
          <div className="space-y-3">
            <div className="text-xs text-muted-foreground">
              {lang === 'vi'
                ? `✨ ${filteredFreePresets.length} preset miễn phí (combo sẵn)`
                : `✨ ${filteredFreePresets.length} free presets (ready-made combos)`}
            </div>
            {renderPresetGrid(filteredFreePresets)}
          </div>
        )}

        {tab === 'presets_vip' && (
          <div className="space-y-3">
            {!isPro && (
              <div className="brutal-card p-4 bg-accent/10 border-accent">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-2xl">👑</span>
                  <div className="font-heading font-bold text-sm uppercase">
                    {lang === 'vi' ? 'VIP Presets' : 'VIP Presets'}
                  </div>
                </div>
                <div className="text-xs text-muted-foreground">
                  {lang === 'vi' ? 'Mở khóa preset VIP để dùng combos cao cấp.' : 'Unlock VIP presets for premium combos.'}
                </div>
              </div>
            )}
            <div className="text-xs text-muted-foreground">
              {lang === 'vi' ? `👑 ${filteredVipPresets.length} preset VIP` : `👑 ${filteredVipPresets.length} VIP presets`}
            </div>
            {renderPresetGrid(filteredVipPresets)}
          </div>
        )}

        {/* My Templates */}
        {tab === 'my' && (
          <div className="space-y-3">
            {!user ? (
              <div className="brutal-card p-4">
                <div className="font-heading font-bold text-sm uppercase mb-2">
                  {lang === 'vi' ? 'Cần đăng nhập' : 'Sign in required'}
                </div>
                <div className="text-sm text-muted-foreground">
                  {lang === 'vi' ? 'Đăng nhập để xem templates của bạn' : 'Sign in to see your templates'}
                </div>
              </div>
            ) : loading ? (
              <div className="brutal-card p-4 text-sm text-muted-foreground">
                {lang === 'vi' ? 'Đang tải...' : 'Loading...'}
              </div>
            ) : myTemplates.length === 0 ? (
              <div className="brutal-card p-4 text-sm text-muted-foreground">
                {lang === 'vi' ? 'Chưa có template nào' : 'No templates yet'}
              </div>
            ) : (
              <>
                <div className="text-xs text-muted-foreground">
                  {lang === 'vi' ? `📁 ${myTemplates.length} templates` : `📁 ${myTemplates.length} templates`}
                </div>
                {renderTemplateGrid(myTemplates)}
              </>
            )}
          </div>
        )}

        {/* Community Templates */}
        {tab === 'community' && (
          <div className="space-y-3">
            {loading ? (
              <div className="brutal-card p-4 text-sm text-muted-foreground">
                {lang === 'vi' ? 'Đang tải...' : 'Loading...'}
              </div>
            ) : communityTemplates.length === 0 ? (
              <div className="brutal-card p-4 text-sm text-muted-foreground">
                {lang === 'vi' ? 'Chưa có template cộng đồng' : 'No community templates yet'}
              </div>
            ) : (
              <>
                <div className="text-xs text-muted-foreground">
                  {lang === 'vi'
                    ? `🌍 ${communityTemplates.length} templates cộng đồng`
                    : `🌍 ${communityTemplates.length} community templates`}
                </div>
                {renderTemplateGrid(communityTemplates)}
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export function TemplateLibraryModal({
  open,
  onOpenChange,
  selectedTemplate,
  selectedColorScheme,
  onSelectTemplate,
  onSelectColorScheme,
  onApplyPreset,
  onApplyUserTemplate,
  quote,
  author,
  fontSize,
  alignment,
  fontFamily,
  isPro,
}: TemplateLibraryModalProps) {
  const { lang } = useLanguage();
  const isMobile = useIsMobile();

  const close = () => onOpenChange(false);

  const content = (
    <TemplateLibraryContent
      selectedTemplate={selectedTemplate}
      selectedColorScheme={selectedColorScheme}
      onApplyPreset={onApplyPreset}
      onApplyUserTemplate={onApplyUserTemplate}
      onClose={close}
      quote={quote}
      author={author}
      fontSize={fontSize}
      alignment={alignment}
      fontFamily={fontFamily}
      isPro={isPro}
    />
  );

  if (isMobile) {
    return (
      <Drawer open={open} onOpenChange={onOpenChange}>
        <DrawerContent className="max-h-[90vh]">
          <DrawerHeader>
            <DrawerTitle className="font-heading font-bold text-xl uppercase tracking-wider">
              {lang === 'vi' ? '🎨 Thư viện Template' : '🎨 Template Library'}
            </DrawerTitle>
          </DrawerHeader>
          <div className="p-4 overflow-y-auto">{content}</div>
        </DrawerContent>
      </Drawer>
    );
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-6xl max-h-[90vh] p-0 gap-0">
        <DialogHeader className="px-6 pt-6 pb-4 border-b-4 border-foreground">
          <DialogTitle className="font-heading font-bold text-xl uppercase tracking-wider flex items-center justify-between">
            <span>{lang === 'vi' ? '🎨 Thư viện Template' : '🎨 Template Library'}</span>
            <button
              onClick={close}
              className="brutal-btn p-2 bg-muted text-muted-foreground hover:bg-accent hover:text-accent-foreground"
            >
              <X className="w-4 h-4" />
            </button>
          </DialogTitle>
        </DialogHeader>
        <div className="px-6 py-4 overflow-y-auto max-h-[calc(90vh-100px)]">{content}</div>
      </DialogContent>
    </Dialog>
  );
}
