import { AlignLeft, AlignCenter, AlignRight } from 'lucide-react';
import { Slider } from '@/components/ui/slider';
import { useLanguage } from '@/contexts/LanguageContext';
import { templateStyles, fontOptions, colorSchemes, TemplateStyleId, FontId, ColorSchemeId } from '@/types/quote';
import { sanitizeColorHex, validateColorHex } from '@/utils/input-validation';
import { toast } from 'sonner';

interface QuoteControlsPanelProps {
  templateStyle: TemplateStyleId;
  onTemplateChange: (template: TemplateStyleId) => void;
  fontId: FontId;
  onFontChange: (font: FontId) => void;
  colorSchemeId: ColorSchemeId;
  onColorSchemeChange: (scheme: ColorSchemeId) => void;
  fontSize: number;
  onFontSizeChange: (size: number) => void;
  alignment: 'left' | 'center' | 'right';
  onAlignmentChange: (alignment: 'left' | 'center' | 'right') => void;
  useCustomColors: boolean;
  onUseCustomColorsChange: (use: boolean) => void;
  customQuoteColor: string;
  onCustomQuoteColorChange: (color: string) => void;
  customAuthorColor: string;
  onCustomAuthorColorChange: (color: string) => void;
}

export function QuoteControlsPanel({
  templateStyle,
  onTemplateChange,
  fontId,
  onFontChange,
  colorSchemeId,
  onColorSchemeChange,
  fontSize,
  onFontSizeChange,
  alignment,
  onAlignmentChange,
  useCustomColors,
  onUseCustomColorsChange,
  customQuoteColor,
  onCustomQuoteColorChange,
  customAuthorColor,
  onCustomAuthorColorChange
}: QuoteControlsPanelProps) {
  const { lang, t } = useLanguage();

  return (
    <>
      {/* Templates */}
      <div className="brutal-card space-y-4">
        <h3 className="font-heading font-bold text-lg uppercase tracking-wider">{t.generator.template}</h3>
        <div className="grid grid-cols-4 gap-2">
          {templateStyles.map(tmpl => (
            <button 
              key={tmpl.id} 
              onClick={() => onTemplateChange(tmpl.id)} 
              className={`brutal-btn py-2 px-1 text-xs relative ${templateStyle === tmpl.id ? 'bg-accent text-accent-foreground' : 'bg-muted text-muted-foreground'}`}
            >
              <div className="font-bold uppercase truncate">{lang === 'vi' ? tmpl.nameVi : tmpl.name}</div>
              {tmpl.pro && <span className="absolute -top-1 -right-1 w-2 h-2 bg-accent rounded-full" />}
            </button>
          ))}
        </div>
      </div>

      {/* Font Selection */}
      <div className="brutal-card space-y-4">
        <h3 className="font-heading font-bold text-lg uppercase tracking-wider">{t.generator.font}</h3>
        <div className="grid grid-cols-3 gap-2">
          {fontOptions.map(font => (
            <button 
              key={font.id} 
              onClick={() => onFontChange(font.id)} 
              className={`brutal-btn py-2 px-2 text-xs ${fontId === font.id ? 'bg-accent text-accent-foreground' : 'bg-muted text-muted-foreground'}`}
            >
              <div className="font-bold truncate" style={{ fontFamily: font.family }}>{font.name}</div>
              <div className="text-[10px] opacity-70">{font.style}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Colors */}
      <div className="brutal-card space-y-4">
        <h3 className="font-heading font-bold text-lg uppercase tracking-wider">
          {t.generator.color} <span className="text-muted-foreground text-sm">({t.generator.pressKey})</span>
        </h3>
        <div className="grid grid-cols-4 gap-3">
          {colorSchemes.map((s, i) => (
            <button 
              key={s.id} 
              onClick={() => onColorSchemeChange(s.id)} 
              className={`relative p-1 border-4 transition-transform hover:scale-105 ${colorSchemeId === s.id ? 'border-accent scale-105' : 'border-foreground'}`} 
              title={`${i + 1}: ${s.name}`}
            >
              <div className="w-full aspect-square flex">
                <div className="w-1/2 h-full" style={{ backgroundColor: s.bg }} />
                <div className="w-1/2 h-full" style={{ backgroundColor: s.accent }} />
              </div>
              <span className="absolute top-0 left-1 text-xs font-bold" style={{ color: s.text }}>{i + 1}</span>
            </button>
          ))}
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
          <Slider value={[fontSize]} onValueChange={v => onFontSizeChange(v[0])} min={16} max={64} step={1} />
        </div>
        <div className="flex gap-2">
          {[
            { v: 'left' as const, i: AlignLeft },
            { v: 'center' as const, i: AlignCenter },
            { v: 'right' as const, i: AlignRight }
          ].map(({ v, i: Icon }) => (
            <button 
              key={v} 
              onClick={() => onAlignmentChange(v)} 
              className={`brutal-btn p-3 ${alignment === v ? 'bg-accent text-accent-foreground' : 'bg-muted text-muted-foreground'}`}
            >
              <Icon className="w-4 h-4" />
            </button>
          ))}
        </div>

        {/* Custom Colors */}
        <div className="pt-4 border-t-2 border-muted space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-sm font-body">{lang === 'vi' ? 'Màu tùy chỉnh' : 'Custom Colors'}</span>
            <button 
              onClick={() => onUseCustomColorsChange(!useCustomColors)}
              className={`brutal-btn py-1 px-3 text-xs ${useCustomColors ? 'bg-accent text-accent-foreground' : 'bg-muted text-muted-foreground'}`}
            >
              {useCustomColors ? 'ON' : 'OFF'}
            </button>
          </div>
          {useCustomColors && (
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs text-muted-foreground block mb-1">{lang === 'vi' ? 'Màu Quote' : 'Quote Color'}</label>
                <div className="flex gap-2 items-center">
                  <input 
                    type="color" 
                    value={customQuoteColor}
                    onChange={e => {
                      const sanitized = sanitizeColorHex(e.target.value);
                      onCustomQuoteColorChange(sanitized);
                    }}
                    className="w-10 h-10 border-2 border-foreground cursor-pointer"
                  />
                  <input 
                    type="text"
                    value={customQuoteColor}
                    onChange={e => {
                      const value = e.target.value;
                      if (validateColorHex(value)) {
                        onCustomQuoteColorChange(value);
                      } else if (value.length <= 7) {
                        // Allow typing
                        onCustomQuoteColorChange(value);
                      }
                    }}
                    onBlur={e => {
                      const sanitized = sanitizeColorHex(e.target.value);
                      if (!validateColorHex(sanitized)) {
                        toast.error('Invalid color format. Using default.');
                      }
                      onCustomQuoteColorChange(sanitized);
                    }}
                    className="brutal-input flex-1 text-xs font-mono"
                    placeholder="#FFFFFF"
                  />
                </div>
              </div>
              <div>
                <label className="text-xs text-muted-foreground block mb-1">{lang === 'vi' ? 'Màu Tác giả' : 'Author Color'}</label>
                <div className="flex gap-2 items-center">
                  <input 
                    type="color" 
                    value={customAuthorColor}
                    onChange={e => {
                      const sanitized = sanitizeColorHex(e.target.value);
                      onCustomAuthorColorChange(sanitized);
                    }}
                    className="w-10 h-10 border-2 border-foreground cursor-pointer"
                  />
                  <input 
                    type="text"
                    value={customAuthorColor}
                    onChange={e => {
                      const value = e.target.value;
                      if (validateColorHex(value)) {
                        onCustomAuthorColorChange(value);
                      } else if (value.length <= 7) {
                        // Allow typing
                        onCustomAuthorColorChange(value);
                      }
                    }}
                    onBlur={e => {
                      const sanitized = sanitizeColorHex(e.target.value);
                      if (!validateColorHex(sanitized)) {
                        toast.error('Invalid color format. Using default.');
                      }
                      onCustomAuthorColorChange(sanitized);
                    }}
                    className="brutal-input flex-1 text-xs font-mono"
                    placeholder="#8B5CF6"
                  />
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
