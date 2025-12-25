import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Mail, Lock, Loader2, ArrowRight, Sparkles } from 'lucide-react';
import { toast } from 'sonner';
import { useAuth } from '@/contexts/AuthContext';
import { Crown } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { getUserErrorMessage, handleApiError, logError } from '@/utils/error-handler';

export default function AuthPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { signIn, signUp, devProMode, toggleDevProMode } = useAuth();
  const { lang } = useLanguage();
  
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const state = location.state as { from?: { pathname?: string } } | null;
  const from = state?.from?.pathname || '/';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email || !password) {
      toast.error(lang === 'vi' ? 'Vui lòng nhập email và mật khẩu' : 'Please enter email and password');
      return;
    }

    if (password.length < 6) {
      toast.error(lang === 'vi' ? 'Mật khẩu phải có ít nhất 6 ký tự' : 'Password must be at least 6 characters');
      return;
    }

    setLoading(true);
    
    try {
      if (isLogin) {
        const { error } = await signIn(email, password);
        if (error) {
          if (error.message.includes('Invalid login credentials')) {
            toast.error(lang === 'vi' ? 'Email hoặc mật khẩu không đúng' : 'Invalid email or password');
          } else {
            toast.error(getUserErrorMessage(error));
          }
        } else {
          toast.success(lang === 'vi' ? 'Đăng nhập thành công!' : 'Logged in successfully!');
          navigate(from, { replace: true });
        }
      } else {
        const { error } = await signUp(email, password);
        if (error) {
          if (error.message.includes('already registered')) {
            toast.error(lang === 'vi' ? 'Email này đã được đăng ký' : 'This email is already registered');
          } else {
            toast.error(getUserErrorMessage(error));
          }
        } else {
          toast.success(lang === 'vi' ? 'Đăng ký thành công! Đang đăng nhập...' : 'Account created! Logging in...');
          navigate(from, { replace: true });
        }
      }
    } catch (error) {
      const appError = handleApiError(error);
      logError(appError, { operation: 'AuthPage.handleSubmit' });
      toast.error(lang === 'vi' ? 'Đã xảy ra lỗi' : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4 noise-bg">
      <div className="absolute top-0 left-0 w-48 h-48 bg-secondary opacity-50" />
      <div className="absolute bottom-0 right-0 w-64 h-64 bg-accent opacity-30" />
      
      <div className="relative z-10 w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 border-4 border-foreground bg-secondary text-secondary-foreground px-4 py-2 mb-4">
            <Sparkles className="w-4 h-4" />
            <span className="font-heading font-bold text-sm uppercase">Brutal Quotes</span>
          </div>
          <h1 className="font-display text-3xl md:text-4xl uppercase">
            {isLogin 
              ? (lang === 'vi' ? 'Đăng Nhập' : 'Sign In')
              : (lang === 'vi' ? 'Đăng Ký' : 'Sign Up')
            }
          </h1>
          <p className="text-muted-foreground mt-2">
            {isLogin 
              ? (lang === 'vi' ? 'Đăng nhập để lưu quotes và mở khóa Pro' : 'Sign in to save quotes and unlock Pro')
              : (lang === 'vi' ? 'Tạo tài khoản miễn phí' : 'Create a free account')
            }
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="brutal-card space-y-4">
          <div className="space-y-2">
            <label className="font-heading font-bold text-sm uppercase">Email</label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                className="brutal-input w-full pl-12"
                disabled={loading}
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="font-heading font-bold text-sm uppercase">
              {lang === 'vi' ? 'Mật Khẩu' : 'Password'}
            </label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="brutal-input w-full pl-12"
                disabled={loading}
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full brutal-btn py-4 bg-accent text-accent-foreground flex items-center justify-center gap-2"
          >
            {loading ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : (
              <>
                {isLogin 
                  ? (lang === 'vi' ? 'Đăng Nhập' : 'Sign In')
                  : (lang === 'vi' ? 'Đăng Ký' : 'Sign Up')
                }
                <ArrowRight className="w-5 h-5" />
              </>
            )}
          </button>

          {/* Dev Pro Mode Toggle */}
          <div className="mt-4 p-3 border-2 border-dashed border-accent/50 rounded-lg bg-accent/5">
            <p className="text-xs text-center text-muted-foreground mb-2">
              {lang === 'vi' ? '🧪 Chế độ test VIP (không cần đăng nhập):' : '🧪 VIP Test Mode (no login required):'}
            </p>
            <button
              type="button"
              onClick={() => {
                toggleDevProMode();
                toast.success(devProMode 
                  ? (lang === 'vi' ? 'Đã tắt chế độ VIP test' : 'VIP test mode disabled')
                  : (lang === 'vi' ? 'Đã bật chế độ VIP test!' : 'VIP test mode enabled!')
                );
              }}
              className={`w-full brutal-btn py-2 text-xs flex items-center justify-center gap-1 ${
                devProMode 
                  ? 'bg-accent text-accent-foreground' 
                  : 'bg-accent/20 text-accent hover:bg-accent/30'
              }`}
            >
              <Crown className="w-3 h-3" />
              {devProMode 
                ? (lang === 'vi' ? '✅ VIP Mode: ON' : '✅ VIP Mode: ON')
                : (lang === 'vi' ? 'Bật chế độ VIP test' : 'Enable VIP test mode')
              }
            </button>
            {devProMode && (
              <p className="text-[10px] text-center text-accent mt-2">
                {lang === 'vi' ? 'Tất cả tính năng Pro đã được mở khóa!' : 'All Pro features unlocked!'}
              </p>
            )}
          </div>
        </form>

        {/* Toggle */}
        <div className="text-center mt-6">
          <p className="text-muted-foreground">
            {isLogin 
              ? (lang === 'vi' ? 'Chưa có tài khoản?' : "Don't have an account?")
              : (lang === 'vi' ? 'Đã có tài khoản?' : 'Already have an account?')
            }
            {' '}
            <button
              onClick={() => setIsLogin(!isLogin)}
              className="text-accent font-bold hover:underline"
            >
              {isLogin 
                ? (lang === 'vi' ? 'Đăng ký ngay' : 'Sign up')
                : (lang === 'vi' ? 'Đăng nhập' : 'Sign in')
              }
            </button>
          </p>
        </div>

        {/* Back to home */}
        <div className="text-center mt-4">
          <button
            onClick={() => navigate('/')}
            className="text-muted-foreground hover:text-foreground text-sm"
          >
            ← {lang === 'vi' ? 'Về trang chủ' : 'Back to home'}
          </button>
        </div>
      </div>
    </div>
  );
}
