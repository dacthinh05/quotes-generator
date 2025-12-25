import { Video, Type, MessageSquare, Coffee } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

export function RoadmapSection() {
  const { lang, t } = useLanguage();
  const features = [
    { icon: Video, title: lang === 'vi' ? 'Xuất Động' : 'Animated Export', status: lang === 'vi' ? 'Đang làm' : 'Building', description: lang === 'vi' ? 'MP4 & GIF' : 'MP4 & GIF exports' },
    { icon: Type, title: lang === 'vi' ? 'Font Tùy Chọn' : 'Custom Fonts', status: lang === 'vi' ? 'Sắp có' : 'Soon', description: lang === 'vi' ? 'Tải font riêng' : 'Upload your own' },
    { icon: MessageSquare, title: lang === 'vi' ? 'Cộng Đồng' : 'Community', status: lang === 'vi' ? 'Kế hoạch' : 'Planned', description: lang === 'vi' ? 'Chia sẻ & khám phá' : 'Share & discover' },
    { icon: Coffee, title: lang === 'vi' ? 'Tạo Hàng Loạt' : 'Bulk Mode', status: lang === 'vi' ? 'Kế hoạch' : 'Planned', description: lang === 'vi' ? '50 quote/phút' : '50 quotes in 1 min' }
  ];

  return (
    <section className="py-24 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-block border-4 border-foreground px-4 py-2 mb-4 bg-secondary text-secondary-foreground">
            <span className="font-heading font-bold text-sm uppercase">{t.roadmap.badge}</span>
          </div>
          <h2 className="font-display text-4xl md:text-6xl uppercase mb-4">{t.roadmap.title}</h2>
          <p className="font-body text-lg text-muted-foreground">{t.roadmap.subtitle}</p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map(f => {
            const Icon = f.icon;
            return (
              <div key={f.title} className="brutal-card hover:-translate-y-1 transition-transform">
                <div className="flex items-start justify-between mb-4">
                  <div className="p-3 border-4 border-foreground bg-muted">
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="px-3 py-1 text-xs font-heading font-bold uppercase bg-accent text-accent-foreground">{f.status}</span>
                </div>
                <h3 className="font-heading font-bold text-lg uppercase">{f.title}</h3>
                <p className="text-sm text-muted-foreground mt-1">{f.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
