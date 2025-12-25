import { Heart, Twitter, Instagram, Github } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

export function FooterSection() {
  const { t } = useLanguage();
  return (
    <footer className="border-t-4 border-foreground bg-card py-12 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="grid md:grid-cols-3 gap-12">
          <div>
            <h3 className="font-display text-2xl uppercase mb-4">Brutal Quotes</h3>
            <p className="font-body text-muted-foreground mb-4">{t.footer.description}</p>
            <div className="flex gap-3">
              {[Twitter, Instagram, Github].map((Icon, i) => (
                <a key={i} href="#" className="p-2 border-4 border-foreground hover:bg-foreground hover:text-background transition-colors">
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>
          <div>
            <h4 className="font-heading font-bold text-lg uppercase mb-4">{t.footer.links}</h4>
            <ul className="space-y-2 font-body">
              <li><a href="#generator" className="hover:underline decoration-4 underline-offset-4">{t.footer.generator}</a></li>
              <li><a href="#pricing" className="hover:underline decoration-4 underline-offset-4">{t.footer.pricing}</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-heading font-bold text-lg uppercase mb-4">{t.footer.updates}</h4>
            <ul className="space-y-2 font-body text-sm text-muted-foreground">
              <li className="flex items-start gap-2">
                <span className="w-2 h-2 mt-2 bg-accent flex-shrink-0" />
                v1.1.0 - AI Quote Generation
              </li>
              <li className="flex items-start gap-2">
                <span className="w-2 h-2 mt-2 bg-muted-foreground flex-shrink-0" />
                v1.0.0 - Initial release
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t-4 border-muted flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-body text-sm text-muted-foreground flex items-center gap-1">
            {t.footer.madeWith} <Heart className="w-4 h-4 text-accent fill-accent" /> {t.footer.using}
          </p>
          <p className="font-body text-sm text-muted-foreground">© {new Date().getFullYear()} Brutal Quotes</p>
        </div>
      </div>
    </footer>
  );
}
