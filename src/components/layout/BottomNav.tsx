import { Home, Palette, Users, User, Image } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { useLanguage } from '@/contexts/LanguageContext';

export function BottomNav() {
  const location = useLocation();
  const { t } = useLanguage();
  
  const navItems = [
    { icon: Home, label: t.nav.home, path: '/' },
    { icon: Palette, label: t.nav.templates, path: '/?modal=templates#generator' },
    { icon: Image, label: 'Mockup', path: '/mockup' },
    { icon: Users, label: t.nav.community, path: '/community' },
    { icon: User, label: t.nav.profile, path: '/profile' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-card border-t-4 border-foreground md:hidden">
      <div className="flex items-center justify-around">
        {navItems.map(({ icon: Icon, label, path }) => {
          const isActive = location.pathname === path;
          return (
            <Link
              key={path}
              to={path}
              className={`flex flex-col items-center py-3 px-4 min-h-[56px] transition-colors ${
                isActive 
                  ? 'text-accent bg-accent/10' 
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              <Icon className="w-6 h-6" />
              <span className="text-xs font-heading font-bold uppercase mt-1">{label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
