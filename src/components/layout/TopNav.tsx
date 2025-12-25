import { Home, Palette, Users, User, Globe, Image } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { useLanguage } from '@/contexts/LanguageContext';

export function TopNav() {
  const location = useLocation();
  const { lang, setLang, t } = useLanguage();
  
  const navItems = [
    { icon: Home, label: t.nav.home, path: '/' },
    { icon: Palette, label: t.nav.templates, path: '/?modal=templates#generator' },
    { icon: Image, label: 'Mockup', path: '/mockup' },
    { icon: Users, label: t.nav.community, path: '/community' },
    { icon: User, label: t.nav.profile, path: '/profile' },
  ];

  return (
    <nav className="hidden md:flex fixed top-0 left-0 right-0 z-50 bg-card border-b-4 border-foreground">
      <div className="max-w-7xl mx-auto w-full flex items-center justify-between px-6 py-3">
        <Link to="/" className="font-display text-xl uppercase hover:text-accent transition-colors">
          QuoteCraft
        </Link>
        
        <div className="flex items-center gap-1">
          {navItems.map(({ icon: Icon, label, path }) => {
            const isActive = location.pathname === path;
            return (
              <Link
                key={path}
                to={path}
                className={`flex items-center gap-2 px-4 py-2 font-heading font-bold text-sm uppercase transition-colors ${
                  isActive 
                    ? 'bg-accent text-accent-foreground' 
                    : 'hover:bg-muted'
                }`}
              >
                <Icon className="w-4 h-4" />
                {label}
              </Link>
            );
          })}
        </div>

        <button 
          onClick={() => setLang(lang === 'en' ? 'vi' : 'en')} 
          className="brutal-btn py-2 px-3 text-sm flex items-center gap-2"
        >
          <Globe className="w-4 h-4" />
          {lang === 'en' ? '🇻🇳 VI' : '🇬🇧 EN'}
        </button>
      </div>
    </nav>
  );
}
