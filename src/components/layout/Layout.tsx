import { ReactNode } from 'react';
import { TopNav } from './TopNav';
import { BottomNav } from './BottomNav';
import { Globe } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const { lang, setLang } = useLanguage();

  return (
    <div className="min-h-screen bg-background">
      <TopNav />
      
      {/* Mobile language switcher */}
      <div className="md:hidden fixed top-4 right-4 z-50">
        <button 
          onClick={() => setLang(lang === 'en' ? 'vi' : 'en')} 
          className="brutal-btn py-2 px-3 text-sm flex items-center gap-2 bg-accent"
        >
          <Globe className="w-4 h-4" />
          {lang === 'en' ? '🇻🇳' : '🇬🇧'}
        </button>
      </div>
      
      <main className="md:pt-16 pb-20 md:pb-0">
        {children}
      </main>
      
      <BottomNav />
    </div>
  );
}
