import { useState } from 'react';
import { Plus, Crown, Users, User, TrendingUp, Clock, Flame, Image, FileStack } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useAuth } from '@/contexts/AuthContext';
import { templateStyles, colorSchemes } from '@/types/quote';
import { Layout } from '@/components/layout/Layout';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'sonner';

type Tab = 'official' | 'community' | 'my' | 'mockup' | 'bulk';
type Sort = 'trending' | 'most-used' | 'newest';

const mockupTemplates = [
  { id: 'basic', name: 'Basic Quote', nameVi: 'Quote Cơ Bản', icon: '✨', color: '#1a1a2e' },
  { id: 'facebook', name: 'Facebook Post', nameVi: 'Bài Facebook', icon: '📘', color: '#1877f2' },
  { id: 'twitter', name: 'Twitter/X Post', nameVi: 'Bài Twitter/X', icon: '🐦', color: '#000000' },
  { id: 'threads', name: 'Threads Post', nameVi: 'Bài Threads', icon: '🧵', color: '#000000' },
];

export default function TemplatesPage() {
  const { lang, t } = useLanguage();
  const { isPro, devProMode } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<Tab>('official');
  const [sortBy, setSortBy] = useState<Sort>('trending');

  const tabs = [
    { id: 'official' as Tab, label: t.templateLibrary.official, icon: Crown },
    { id: 'community' as Tab, label: t.templateLibrary.community, icon: Users },
    { id: 'mockup' as Tab, label: 'Mockup', icon: Image },
    { id: 'bulk' as Tab, label: 'Bulk', icon: FileStack },
    { id: 'my' as Tab, label: t.templateLibrary.myTemplates, icon: User },
  ];

  const sortOptions = [
    { id: 'trending' as Sort, label: t.templateLibrary.trending, icon: TrendingUp },
    { id: 'most-used' as Sort, label: t.templateLibrary.mostUsed, icon: Flame },
    { id: 'newest' as Sort, label: t.templateLibrary.newest, icon: Clock },
  ];

  // Mock template data
  const templates = templateStyles.map((tmpl, i) => ({
    ...tmpl,
    uses: Math.floor(Math.random() * 10000) + 1000,
    likes: Math.floor(Math.random() * 500) + 100,
    isOfficial: true,
    colorScheme: colorSchemes[i % colorSchemes.length],
  }));

  const handleTemplateSelect = (templateId: string, requiresPro?: boolean) => {
    if (requiresPro && !isPro) {
      toast.error(lang === 'vi' ? 'Template này cần Pro. Hãy nâng cấp để sử dụng.' : 'This template requires Pro. Please upgrade to use it.');
      navigate('/#pricing');
      return;
    }
    navigate('/?modal=templates#generator');
  };

  const handleMockupSelect = (mockupId: string) => {
    navigate(`/mockup?template=${mockupId}`);
  };

  return (
    <Layout>
      <div className="min-h-screen px-4 py-6">
        <div className="max-w-4xl mx-auto space-y-6">
          {/* Header */}
          <div className="flex items-center justify-between flex-wrap gap-3">
            <div className="flex items-center gap-3">
              <h1 className="font-display text-2xl md:text-4xl uppercase">{t.templateLibrary.title}</h1>
              {isPro && (
                <span className="inline-flex items-center gap-1 px-2 py-1 bg-accent text-accent-foreground text-xs font-bold uppercase border-2 border-foreground">
                  <Crown className="w-3 h-3" />
                  {devProMode ? 'VIP Test' : 'Pro'}
                </span>
              )}
            </div>
            <Link to="/templates/create" className="brutal-btn py-2 px-4 flex items-center gap-2 bg-accent text-accent-foreground">
              <Plus className="w-5 h-5" />
              <span className="hidden sm:inline">{t.templateLibrary.createNew}</span>
            </Link>
          </div>

          {/* Tabs */}
          <div className="flex gap-1 border-4 border-foreground p-1 bg-muted">
            {tabs.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => setActiveTab(id)}
                className={`flex-1 py-3 px-4 flex items-center justify-center gap-2 font-heading font-bold text-sm uppercase transition-colors ${
                  activeTab === id ? 'bg-foreground text-background' : 'hover:bg-background'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span className="hidden sm:inline">{label}</span>
              </button>
            ))}
          </div>

          {/* Sort - only for community tab */}
          {activeTab === 'community' && (
            <div className="flex gap-2">
              {sortOptions.map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  onClick={() => setSortBy(id)}
                  className={`brutal-btn py-2 px-3 text-xs flex items-center gap-1 ${
                    sortBy === id ? 'bg-accent text-accent-foreground' : 'bg-muted text-muted-foreground'
                  }`}
                >
                  <Icon className="w-3 h-3" />
                  {label}
                </button>
              ))}
            </div>
          )}

          {/* Mockup Templates */}
          {activeTab === 'mockup' && (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {mockupTemplates.map((tmpl) => (
                <button
                  key={tmpl.id}
                  onClick={() => handleMockupSelect(tmpl.id)}
                  className="brutal-card p-4 hover:-translate-y-1 transition-transform cursor-pointer text-left"
                >
                  {/* Preview */}
                  <div 
                    className="aspect-square border-4 border-foreground mb-3 overflow-hidden flex items-center justify-center"
                    style={{ backgroundColor: tmpl.color }}
                  >
                    <span className="text-5xl">{tmpl.icon}</span>
                  </div>
                  
                  {/* Info */}
                  <div className="space-y-1">
                    <h3 className="font-heading font-bold text-sm uppercase">
                      {lang === 'vi' ? tmpl.nameVi : tmpl.name}
                    </h3>
                    <p className="text-xs text-muted-foreground">
                      {lang === 'vi' ? 'Click để tạo mockup' : 'Click to create mockup'}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          )}

          {/* Bulk Quotes Tab */}
          {activeTab === 'bulk' && (
            <div className="brutal-card p-8 text-center space-y-6">
              <div className="w-20 h-20 mx-auto bg-accent/20 rounded-full flex items-center justify-center">
                <FileStack className="w-10 h-10 text-accent" />
              </div>
              <div>
                <h2 className="font-heading font-bold text-2xl uppercase mb-2">
                  {lang === 'vi' ? 'Bulk Quotes' : 'Bulk Quotes'}
                </h2>
                <p className="text-muted-foreground max-w-md mx-auto">
                  {lang === 'vi' 
                    ? 'Nhập file .txt hoặc .csv để tạo nhiều quote cùng lúc. Tiết kiệm thời gian cho nội dung nhiều.'
                    : 'Import .txt or .csv files to create multiple quotes at once. Save time for bulk content.'}
                </p>
              </div>
              <Link 
                to="/bulk"
                className="brutal-btn py-3 px-6 bg-accent text-accent-foreground inline-flex items-center gap-2"
              >
                <Plus className="w-5 h-5" />
                {lang === 'vi' ? 'Bắt đầu Bulk Quotes' : 'Start Bulk Quotes'}
              </Link>
            </div>
          )}

          {/* Quote Template Grid */}
          {(activeTab === 'official' || activeTab === 'community' || activeTab === 'my') && (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {templates.map((tmpl) => (
                <button
                  key={tmpl.id}
                  type="button"
                  onClick={() => handleTemplateSelect(tmpl.id, tmpl.pro)}
                  className={`brutal-card p-3 hover:-translate-y-1 transition-transform cursor-pointer text-left`}
                >
                  {/* Preview */}
                  <div className="aspect-square border-4 border-foreground mb-3 overflow-hidden" style={{ backgroundColor: tmpl.colorScheme.bg }}>
                    <div className="w-full h-full flex items-center justify-center p-4">
                      <p className="font-heading font-bold text-center text-sm" style={{ color: tmpl.colorScheme.text }}>
                        "Sample Quote"
                      </p>
                    </div>
                  </div>
                  
                  {/* Info */}
                  <div className="space-y-1">
                    <div className="flex items-center justify-between">
                      <h3 className="font-heading font-bold text-sm uppercase truncate">
                        {lang === 'vi' ? tmpl.nameVi : tmpl.name}
                      </h3>
                      {tmpl.isOfficial && (
                        <Crown className="w-4 h-4 text-accent flex-shrink-0" />
                      )}
                    </div>
                    <p className="text-xs text-muted-foreground">
                      {tmpl.uses.toLocaleString()} {lang === 'vi' ? 'lượt dùng' : 'uses'}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
}
