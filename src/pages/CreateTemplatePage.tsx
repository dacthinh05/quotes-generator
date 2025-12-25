import { useState, useRef } from 'react';
import { ArrowLeft, ArrowRight, Check, Eye, Palette, Type, AlignLeft, AlignCenter, AlignRight, Lock, Globe, Loader2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { Layout } from '@/components/layout/Layout';
import { useLanguage } from '@/contexts/LanguageContext';
import { QuoteCanvas } from '@/components/quote/QuoteCanvas';
import { colorSchemes, fontOptions, ColorSchemeId, FontId } from '@/types/quote';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';

type Step = 'design' | 'publish';

export default function CreateTemplatePage() {
  const navigate = useNavigate();
  const { lang, t } = useLanguage();
  const { user } = useAuth();
  const canvasRef = useRef<HTMLDivElement>(null);
  
  const [step, setStep] = useState<Step>('design');
  const [publishing, setPublishing] = useState(false);
  
  // Design state
  const [bgType, setBgType] = useState<'solid' | 'gradient'>('solid');
  const [bgColor1, setBgColor1] = useState('#FFFFFF');
  const [bgColor2, setBgColor2] = useState('#000000');
  const [textColor, setTextColor] = useState('#000000');
  const [accentColor, setAccentColor] = useState('#FF0000');
  const [selectedFont, setSelectedFont] = useState<FontId>('default');
  const [alignment, setAlignment] = useState<'left' | 'center' | 'right'>('center');
  const [fontSize, setFontSize] = useState(32);
  
  // Publish state
  const [templateName, setTemplateName] = useState('');
  const [description, setDescription] = useState('');
  const [isPublic, setIsPublic] = useState(true);

  const sampleQuote = "The only way to do great work is to love what you do.";
  const sampleAuthor = "Steve Jobs";

  const presetColors = [
    '#FFFFFF', '#000000', '#FF0000', '#00FF00', '#0000FF', 
    '#FFFF00', '#FF69B4', '#00FFFF', '#FF8C42', '#6B7B8A'
  ];

  const customColorScheme = {
    id: 'custom' as ColorSchemeId,
    name: 'Custom',
    bg: bgType === 'gradient' ? `linear-gradient(135deg, ${bgColor1}, ${bgColor2})` : bgColor1,
    accent: accentColor,
    text: textColor,
  };

  const handlePublish = async () => {
    if (!templateName.trim()) {
      toast.error('Please enter a template name');
      return;
    }

    if (!user) {
      toast.error(lang === 'vi' ? 'Vui lòng đăng nhập để lưu template' : 'Please sign in to publish templates');
      navigate('/auth');
      return;
    }
    
    setPublishing(true);

    try {
      const { error } = await supabase
        .from('user_templates')
        .insert({
          user_id: user.id,
          name: templateName.trim(),
          description: description.trim() || null,
          bg_type: bgType,
          bg_color1: bgColor1,
          bg_color2: bgType === 'gradient' ? bgColor2 : null,
          text_color: textColor,
          accent_color: accentColor,
          font_id: selectedFont,
          font_size: fontSize,
          alignment,
          is_public: isPublic,
        });

      if (error) {
        toast.error(lang === 'vi' ? 'Không thể xuất bản template' : 'Failed to publish template');
        return;
      }

      toast.success(lang === 'vi' ? 'Đã xuất bản template!' : 'Template published!');
      navigate('/?modal=templates#generator');
    } finally {
      setPublishing(false);
    }
  };

  return (
    <Layout>
      <div className="min-h-screen px-4 py-6">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <button 
              onClick={() => navigate('/?modal=templates#generator')}
              className="brutal-btn py-2 px-3 flex items-center gap-2"
            >
              <ArrowLeft className="w-4 h-4" />
              Back
            </button>
            <h1 className="font-display text-xl md:text-3xl uppercase">{t.createTemplate.title}</h1>
            <div className="w-20" /> {/* Spacer */}
          </div>

          {/* Progress Steps */}
          <div className="flex items-center justify-center gap-4 mb-8">
            {(['design', 'publish'] as Step[]).map((s, i) => (
              <div key={s} className="flex items-center gap-2">
                <button
                  onClick={() => setStep(s)}
                  className={`w-10 h-10 flex items-center justify-center font-heading font-bold border-4 ${
                    step === s 
                      ? 'bg-accent text-accent-foreground border-accent' 
                      : 'border-foreground'
                  }`}
                >
                  {i + 1}
                </button>
                <span className={`font-heading font-bold text-sm uppercase ${step === s ? 'text-accent' : 'text-muted-foreground'}`}>
                  {s === 'design' ? t.createTemplate.step1 : t.createTemplate.step2}
                </span>
                {i < 1 && <div className="w-8 h-1 bg-muted" />}
              </div>
            ))}
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Preview */}
            <div className="order-2 lg:order-1">
              <div className="sticky top-20 brutal-card p-4">
                <h3 className="font-heading font-bold text-lg uppercase tracking-wider mb-4 flex items-center gap-2">
                  <Eye className="w-5 h-5" />
                  {t.createTemplate.preview}
                </h3>
                <div 
                  className="aspect-square border-4 border-foreground overflow-hidden flex flex-col justify-center p-8"
                  style={{ 
                    background: bgType === 'gradient' 
                      ? `linear-gradient(135deg, ${bgColor1}, ${bgColor2})` 
                      : bgColor1 
                  }}
                >
                  <p 
                    className={`font-heading font-bold leading-tight ${
                      alignment === 'left' ? 'text-left' : alignment === 'right' ? 'text-right' : 'text-center'
                    }`}
                    style={{ 
                      color: textColor, 
                      fontSize: `${fontSize}px`,
                      fontFamily: fontOptions.find(f => f.id === selectedFont)?.family
                    }}
                  >
                    "{sampleQuote}"
                  </p>
                  <p 
                    className={`mt-4 font-body font-medium uppercase tracking-widest ${
                      alignment === 'left' ? 'text-left' : alignment === 'right' ? 'text-right' : 'text-center'
                    }`}
                    style={{ color: accentColor, fontSize: `${fontSize * 0.4}px` }}
                  >
                    — {sampleAuthor}
                  </p>
                </div>
              </div>
            </div>

            {/* Controls */}
            <div className="order-1 lg:order-2 space-y-6">
              {step === 'design' && (
                <>
                  {/* Background */}
                  <div className="brutal-card space-y-4">
                    <h3 className="font-heading font-bold text-lg uppercase tracking-wider flex items-center gap-2">
                      <Palette className="w-5 h-5" />
                      {t.createTemplate.background}
                    </h3>
                    
                    <div className="flex gap-2">
                      <button
                        onClick={() => setBgType('solid')}
                        className={`brutal-btn py-2 px-4 text-sm ${bgType === 'solid' ? 'bg-accent text-accent-foreground' : 'bg-muted'}`}
                      >
                        Solid
                      </button>
                      <button
                        onClick={() => setBgType('gradient')}
                        className={`brutal-btn py-2 px-4 text-sm ${bgType === 'gradient' ? 'bg-accent text-accent-foreground' : 'bg-muted'}`}
                      >
                        Gradient
                      </button>
                    </div>

                    <div className="space-y-3">
                      <div>
                        <label className="text-sm text-muted-foreground block mb-2">
                          {bgType === 'gradient' ? 'Color 1' : 'Background Color'}
                        </label>
                        <div className="flex gap-2 flex-wrap">
                          {presetColors.map(color => (
                            <button
                              key={color}
                              onClick={() => setBgColor1(color)}
                              className={`w-8 h-8 border-2 ${bgColor1 === color ? 'border-accent scale-110' : 'border-foreground'}`}
                              style={{ backgroundColor: color }}
                            />
                          ))}
                          <input
                            type="color"
                            value={bgColor1}
                            onChange={e => setBgColor1(e.target.value)}
                            className="w-8 h-8 border-2 border-foreground cursor-pointer"
                          />
                        </div>
                      </div>

                      {bgType === 'gradient' && (
                        <div>
                          <label className="text-sm text-muted-foreground block mb-2">Color 2</label>
                          <div className="flex gap-2 flex-wrap">
                            {presetColors.map(color => (
                              <button
                                key={color}
                                onClick={() => setBgColor2(color)}
                                className={`w-8 h-8 border-2 ${bgColor2 === color ? 'border-accent scale-110' : 'border-foreground'}`}
                                style={{ backgroundColor: color }}
                              />
                            ))}
                            <input
                              type="color"
                              value={bgColor2}
                              onChange={e => setBgColor2(e.target.value)}
                              className="w-8 h-8 border-2 border-foreground cursor-pointer"
                            />
                          </div>
                        </div>
                      )}

                      <div>
                        <label className="text-sm text-muted-foreground block mb-2">Text Color</label>
                        <div className="flex gap-2 flex-wrap">
                          {presetColors.slice(0, 5).map(color => (
                            <button
                              key={color}
                              onClick={() => setTextColor(color)}
                              className={`w-8 h-8 border-2 ${textColor === color ? 'border-accent scale-110' : 'border-foreground'}`}
                              style={{ backgroundColor: color }}
                            />
                          ))}
                          <input
                            type="color"
                            value={textColor}
                            onChange={e => setTextColor(e.target.value)}
                            className="w-8 h-8 border-2 border-foreground cursor-pointer"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="text-sm text-muted-foreground block mb-2">Accent Color</label>
                        <div className="flex gap-2 flex-wrap">
                          {presetColors.slice(2, 7).map(color => (
                            <button
                              key={color}
                              onClick={() => setAccentColor(color)}
                              className={`w-8 h-8 border-2 ${accentColor === color ? 'border-accent scale-110' : 'border-foreground'}`}
                              style={{ backgroundColor: color }}
                            />
                          ))}
                          <input
                            type="color"
                            value={accentColor}
                            onChange={e => setAccentColor(e.target.value)}
                            className="w-8 h-8 border-2 border-foreground cursor-pointer"
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Font */}
                  <div className="brutal-card space-y-4">
                    <h3 className="font-heading font-bold text-lg uppercase tracking-wider flex items-center gap-2">
                      <Type className="w-5 h-5" />
                      {t.createTemplate.font}
                    </h3>
                    <div className="grid grid-cols-3 gap-2">
                      {fontOptions.map(font => (
                        <button
                          key={font.id}
                          onClick={() => setSelectedFont(font.id)}
                          className={`brutal-btn py-2 px-2 text-xs ${selectedFont === font.id ? 'bg-accent text-accent-foreground' : 'bg-muted'}`}
                        >
                          <div className="font-bold truncate" style={{ fontFamily: font.family }}>{font.name}</div>
                        </button>
                      ))}
                    </div>

                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Font Size</span>
                        <span>{fontSize}px</span>
                      </div>
                      <input
                        type="range"
                        min={16}
                        max={64}
                        value={fontSize}
                        onChange={e => setFontSize(Number(e.target.value))}
                        className="w-full"
                      />
                    </div>
                  </div>

                  {/* Alignment */}
                  <div className="brutal-card space-y-4">
                    <h3 className="font-heading font-bold text-lg uppercase tracking-wider">
                      {t.createTemplate.alignment}
                    </h3>
                    <div className="flex gap-2">
                      {[
                        { v: 'left' as const, i: AlignLeft },
                        { v: 'center' as const, i: AlignCenter },
                        { v: 'right' as const, i: AlignRight }
                      ].map(({ v, i: Icon }) => (
                        <button
                          key={v}
                          onClick={() => setAlignment(v)}
                          className={`brutal-btn p-3 ${alignment === v ? 'bg-accent text-accent-foreground' : 'bg-muted'}`}
                        >
                          <Icon className="w-5 h-5" />
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Next Button */}
                  <button
                    onClick={() => setStep('publish')}
                    className="w-full brutal-btn py-4 bg-accent text-accent-foreground flex items-center justify-center gap-2"
                  >
                    Next: Publish
                    <ArrowRight className="w-5 h-5" />
                  </button>
                </>
              )}

              {step === 'publish' && (
                <>
                  {/* Template Info */}
                  <div className="brutal-card space-y-4">
                    <h3 className="font-heading font-bold text-lg uppercase tracking-wider">
                      Template Info
                    </h3>
                    
                    <div className="space-y-4">
                      <div>
                        <label className="text-sm text-muted-foreground block mb-2">{t.createTemplate.name}</label>
                        <input
                          type="text"
                          value={templateName}
                          onChange={e => setTemplateName(e.target.value)}
                          placeholder="My Awesome Template"
                          className="brutal-input w-full"
                          maxLength={50}
                        />
                      </div>

                      <div>
                        <label className="text-sm text-muted-foreground block mb-2">{t.createTemplate.description}</label>
                        <textarea
                          value={description}
                          onChange={e => setDescription(e.target.value)}
                          placeholder="Describe your template..."
                          className="brutal-input w-full h-24 resize-none"
                          maxLength={200}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Visibility */}
                  <div className="brutal-card space-y-4">
                    <h3 className="font-heading font-bold text-lg uppercase tracking-wider">
                      {t.createTemplate.visibility}
                    </h3>
                    
                    <div className="flex gap-2">
                      <button
                        onClick={() => setIsPublic(true)}
                        className={`flex-1 brutal-btn py-3 flex items-center justify-center gap-2 ${isPublic ? 'bg-accent text-accent-foreground' : 'bg-muted'}`}
                      >
                        <Globe className="w-5 h-5" />
                        {t.createTemplate.public}
                      </button>
                      <button
                        onClick={() => setIsPublic(false)}
                        className={`flex-1 brutal-btn py-3 flex items-center justify-center gap-2 ${!isPublic ? 'bg-accent text-accent-foreground' : 'bg-muted'}`}
                      >
                        <Lock className="w-5 h-5" />
                        {t.createTemplate.private}
                      </button>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      {isPublic 
                        ? 'Your template will be visible to everyone in the community.'
                        : 'Only you can see and use this template.'}
                    </p>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-2">
                    <button
                      onClick={() => setStep('design')}
                      className="brutal-btn py-4 px-6 flex items-center gap-2"
                    >
                      <ArrowLeft className="w-5 h-5" />
                      Back
                    </button>
                    <button
                      onClick={handlePublish}
                      disabled={publishing}
                      className="flex-1 brutal-btn py-4 bg-accent text-accent-foreground flex items-center justify-center gap-2"
                    >
                      {publishing ? (
                        <>
                          <Loader2 className="w-5 h-5 animate-spin" />
                          {t.createTemplate.publishing}
                        </>
                      ) : (
                        <>
                          <Check className="w-5 h-5" />
                          {t.createTemplate.publish}
                        </>
                      )}
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
