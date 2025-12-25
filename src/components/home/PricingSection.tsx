import { Crown, Zap, Check } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useAuth } from '@/contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { toast } from 'sonner';

export function PricingSection() {
  const { lang, t } = useLanguage();
  const { user, profile, isPro, startProTrial } = useAuth();
  const navigate = useNavigate();
  const [startingTrial, setStartingTrial] = useState(false);

  const now = new Date();
  const trialActive = !!profile?.trial_expires_at && new Date(profile.trial_expires_at) > now;
  const trialUsed = profile?.trial_used === true;

  const handleFreeCta = () => {
    const el = document.getElementById('generator');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
      return;
    }
    navigate('/');
  };

  const handleProCta = async () => {
    if (!user) {
      navigate('/auth');
      return;
    }

    if (isPro) {
      toast.info(lang === 'vi' ? 'Bạn đã là Pro.' : 'You are already Pro.');
      return;
    }

    if (!trialActive && !trialUsed) {
      setStartingTrial(true);
      const { error } = await startProTrial();
      setStartingTrial(false);

      if (error) {
        toast.error(lang === 'vi' ? 'Không thể bắt đầu trial.' : 'Failed to start trial.');
        return;
      }

      toast.success(lang === 'vi' ? 'Đã bật Pro trial 7 ngày!' : '7-day Pro trial activated!');
      return;
    }

    toast.info(lang === 'vi' ? 'Tính năng thanh toán sắp có!' : 'Payment coming soon!');
  };

  const plans = [{
    name: lang === 'vi' ? 'Miễn Phí' : 'Free',
    price: '$0',
    originalPrice: null as string | null,
    period: lang === 'vi' ? 'mãi mãi' : 'forever',
    icon: Zap,
    highlighted: false,
    features: lang === 'vi' 
      ? ['12 Mẫu thiết kế', 'Tất cả màu sắc', 'Xuất 1080px', '10 quote AI/lần', '9 font chữ', 'Có watermark']
      : ['12 Templates', 'All colors', '1080px export', '10 AI quotes/gen', '9 fonts', 'Watermark'],
    cta: lang === 'vi' ? 'Bắt Đầu Miễn Phí' : 'Get Started Free'
  }, {
    name: 'Pro',
    price: '$9',
    originalPrice: '$19',
    period: lang === 'vi' ? 'tháng' : 'month',
    icon: Crown,
    highlighted: true,
    features: lang === 'vi'
      ? ['Tất cả mẫu', 'Tất cả màu', 'Xuất 4K', 'AI không giới hạn', 'Không watermark', 'Tạo hàng loạt', 'Đặt lịch đăng tự động']
      : ['All templates', 'All colors', '4K export', 'Unlimited AI', 'No watermark', 'Bulk generation', 'Auto-post scheduler'],
    cta: lang === 'vi' ? 'Nâng Cấp Pro' : 'Upgrade to Pro'
  }, {
    name: 'Lifetime',
    price: '$49',
    originalPrice: '$99',
    period: lang === 'vi' ? 'trọn đời' : 'lifetime',
    icon: Crown,
    highlighted: false,
    gold: true,
    features: lang === 'vi'
      ? ['Tất cả tính năng Pro', 'Trả 1 lần - dùng mãi', 'Ưu tiên cập nhật tính năng mới', 'Không watermark', 'Xuất 4K', 'AI không giới hạn']
      : ['Everything in Pro', 'One-time payment', 'Priority feature updates', 'No watermark', '4K export', 'Unlimited AI'],
    cta: lang === 'vi' ? 'Mua Trọn Đời' : 'Get Lifetime'
  }];

  return (
    <section id="pricing" className="py-24 px-4 noise-bg">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-display text-4xl md:text-6xl uppercase mb-4">{t.pricing.title}</h2>
          <p className="font-body text-xl text-muted-foreground">{t.pricing.subtitle}</p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {plans.map(p => {
            const Icon = p.icon;
            const isProPlan = p.name === 'Pro';
            const isLifetimePlan = p.name === 'Lifetime';
            const proCtaText = isPro
              ? (lang === 'vi' ? 'Bạn Đã Là Pro' : 'You Are Pro')
              : (!trialActive && !trialUsed)
                ? (lang === 'vi' ? 'Dùng Thử 7 Ngày' : 'Start 7-Day Free Trial')
                : p.cta;

            return (
              <div
                key={p.name}
                className={`brutal-card relative transition-transform hover:-translate-y-1 flex flex-col ${p.highlighted ? 'border-accent' : ''} ${p.gold ? 'border-yellow-500' : ''}`}
                style={{
                  boxShadow: p.highlighted
                    ? '12px 12px 0 hsl(var(--accent))'
                    : p.gold
                      ? '12px 12px 0 #eab308'
                      : '8px 8px 0 hsl(var(--foreground))'
                }}
              >
                {p.highlighted && (
                  <div className="absolute -top-4 -right-4 bg-accent text-accent-foreground px-4 py-2 font-heading font-bold text-sm uppercase border-4 border-foreground">
                    {lang === 'vi' ? 'Phổ Biến' : 'Popular'}
                  </div>
                )}
                <div className="flex items-center gap-3 mb-4">
                  <div className={`p-3 border-4 ${p.gold ? 'border-yellow-500 bg-yellow-400 text-black' : 'border-foreground'} ${p.highlighted ? 'bg-accent text-accent-foreground border-foreground' : ''} ${!p.highlighted && !p.gold ? 'bg-secondary text-secondary-foreground' : ''}`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-heading font-bold text-2xl uppercase">{p.name}</h3>
                </div>
                <div className="mb-6">
                  <div className="flex items-end gap-3 flex-wrap">
                    <span className="font-display text-5xl">{p.price}</span>
                    {p.originalPrice && (
                      <span className="font-heading font-bold text-lg text-muted-foreground line-through">{p.originalPrice}</span>
                    )}
                  </div>
                  <span className="font-body text-muted-foreground">/{p.period}</span>
                </div>
                <ul className="space-y-3 mb-8">
                  {p.features.map((f, i) => (
                    <li key={i} className="flex items-center gap-3 font-body">
                      <Check className="w-5 h-5 text-accent" />{f}
                    </li>
                  ))}
                </ul>
                <button
                  onClick={isProPlan ? handleProCta : (isLifetimePlan ? () => toast.info(lang === 'vi' ? 'Tính năng thanh toán sắp có!' : 'Payment coming soon!') : handleFreeCta)}
                  disabled={isProPlan && (startingTrial || isPro)}
                  className={`w-full brutal-btn mt-auto min-h-[56px] ${p.highlighted ? 'bg-accent text-accent-foreground' : ''} ${p.gold ? 'bg-yellow-400 text-black border-yellow-600' : ''} ${isProPlan && (startingTrial || isPro) ? 'opacity-70 cursor-not-allowed' : ''}`}
                >
                  {isProPlan ? (startingTrial ? (lang === 'vi' ? 'Đang bật trial...' : 'Starting trial...') : proCtaText) : p.cta}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
