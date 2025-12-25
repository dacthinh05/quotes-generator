import { Layout } from '@/components/layout/Layout';
import { User, Bookmark, Palette, Settings, Crown, LogOut, Loader2 } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useAuth } from '@/contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';

export default function ProfilePage() {
  const { t, lang } = useLanguage();
  const { user, profile, isPro, loading, signOut } = useAuth();
  const navigate = useNavigate();

  const handleSignOut = async () => {
    await signOut();
    toast.success(lang === 'vi' ? 'Đã đăng xuất' : 'Signed out');
    navigate('/');
  };

  if (loading) {
    return (
      <Layout>
        <div className="min-h-screen flex items-center justify-center">
          <Loader2 className="w-8 h-8 animate-spin" />
        </div>
      </Layout>
    );
  }

  if (!user) {
    return (
      <Layout>
        <div className="min-h-screen px-4 py-6">
          <div className="max-w-2xl mx-auto space-y-6">
            {/* Guest Profile */}
            <div className="brutal-card text-center">
              <div className="inline-block p-4 border-4 border-foreground bg-muted mb-4">
                <User className="w-12 h-12" />
              </div>
              <h1 className="font-display text-2xl uppercase mb-2">
                {lang === 'vi' ? 'Khách' : 'Guest User'}
              </h1>
              <p className="text-muted-foreground text-sm mb-4">
                {lang === 'vi' 
                  ? 'Đăng nhập để lưu quotes, tạo templates và mở khóa Pro' 
                  : 'Sign in to save quotes, create templates and unlock Pro'}
              </p>
              <button 
                onClick={() => navigate('/auth')}
                className="brutal-btn bg-accent text-accent-foreground"
              >
                {lang === 'vi' ? 'Đăng Nhập / Đăng Ký' : 'Sign In / Sign Up'}
              </button>
            </div>

            {/* Pro Features Preview */}
            <div className="brutal-card border-accent">
              <div className="flex items-center gap-2 mb-4">
                <Crown className="w-5 h-5 text-accent" />
                <h2 className="font-heading font-bold text-lg uppercase">
                  {lang === 'vi' ? 'Tính năng Pro' : 'Pro Features'}
                </h2>
              </div>
              <ul className="space-y-2 text-sm">
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-accent" />
                  {lang === 'vi' ? 'Xuất 4K không giới hạn' : 'Unlimited 4K exports'}
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-accent" />
                  {lang === 'vi' ? 'Tất cả templates premium' : 'All premium templates'}
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-accent" />
                  {lang === 'vi' ? 'AI không giới hạn' : 'Unlimited AI generations'}
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-accent" />
                  {lang === 'vi' ? 'Không watermark' : 'No watermark'}
                </li>
              </ul>
            </div>
          </div>
        </div>
      </Layout>
    );
  }

  const stats = [
    { label: lang === 'vi' ? 'Quotes đã lưu' : 'Saved Quotes', value: 0 },
    { label: lang === 'vi' ? 'Templates của tôi' : 'My Templates', value: 0 },
    { label: lang === 'vi' ? 'Tổng lượt chia sẻ' : 'Total Shares', value: 0 },
  ];

  return (
    <Layout>
      <div className="min-h-screen px-4 py-6">
        <div className="max-w-2xl mx-auto space-y-6">
          {/* Profile Header */}
          <div className="brutal-card text-center">
            <div className="inline-block p-4 border-4 border-foreground bg-muted mb-4 relative">
              <User className="w-12 h-12" />
              {isPro && (
                <div className="absolute -top-2 -right-2 bg-accent text-accent-foreground p-1">
                  <Crown className="w-4 h-4" />
                </div>
              )}
            </div>
            <h1 className="font-display text-2xl uppercase mb-2">
              {profile?.display_name || user.email?.split('@')[0]}
            </h1>
            <p className="text-muted-foreground text-sm">{user.email}</p>
            
            {isPro ? (
              <div className="inline-flex items-center gap-2 mt-4 bg-accent text-accent-foreground px-4 py-2 font-heading font-bold text-sm uppercase">
                <Crown className="w-4 h-4" />
                Pro Member
              </div>
            ) : (
              <button 
                className="brutal-btn mt-4 bg-secondary text-secondary-foreground flex items-center gap-2 mx-auto"
                onClick={() => toast.info(lang === 'vi' ? 'Tính năng thanh toán sắp có!' : 'Payment coming soon!')}
              >
                <Crown className="w-4 h-4" />
                {lang === 'vi' ? 'Nâng cấp Pro' : 'Upgrade to Pro'}
              </button>
            )}
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4">
            {stats.map((stat) => (
              <div key={stat.label} className="brutal-card text-center p-4">
                <p className="font-display text-2xl">{stat.value}</p>
                <p className="text-xs text-muted-foreground uppercase">{stat.label}</p>
              </div>
            ))}
          </div>

          {/* Quick Actions */}
          <div className="space-y-2">
            <button className="w-full brutal-btn py-4 flex items-center gap-3 justify-start">
              <Bookmark className="w-5 h-5" />
              {lang === 'vi' ? 'Quotes đã lưu' : 'Saved Quotes'}
            </button>
            <button 
              className="w-full brutal-btn py-4 flex items-center gap-3 justify-start"
              onClick={() => navigate('/templates')}
            >
              <Palette className="w-5 h-5" />
              {lang === 'vi' ? 'Templates của tôi' : 'My Templates'}
            </button>
            <button className="w-full brutal-btn py-4 flex items-center gap-3 justify-start">
              <Settings className="w-5 h-5" />
              {lang === 'vi' ? 'Cài đặt' : 'Settings'}
            </button>
            <button 
              onClick={handleSignOut}
              className="w-full brutal-btn py-4 flex items-center gap-3 justify-start text-destructive"
            >
              <LogOut className="w-5 h-5" />
              {lang === 'vi' ? 'Đăng xuất' : 'Sign Out'}
            </button>
          </div>
        </div>
      </div>
    </Layout>
  );
}
