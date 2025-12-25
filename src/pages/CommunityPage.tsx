import { Layout } from '@/components/layout/Layout';
import { Users, TrendingUp } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

export default function CommunityPage() {
  const { t } = useLanguage();

  return (
    <Layout>
      <div className="min-h-screen px-4 py-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center py-20">
            <div className="inline-block p-6 border-4 border-foreground bg-muted mb-6">
              <Users className="w-16 h-16" />
            </div>
            <h1 className="font-display text-3xl uppercase mb-4">{t.nav.community}</h1>
            <p className="text-muted-foreground max-w-md mx-auto mb-8">
              Community features coming soon! Share templates, discover trending quotes, and connect with creators.
            </p>
            <div className="inline-flex items-center gap-2 bg-accent text-accent-foreground px-4 py-2 font-heading font-bold uppercase">
              <TrendingUp className="w-4 h-4" />
              Coming Soon
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
