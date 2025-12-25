import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { Suspense, lazy } from "react";
import { LanguageProvider } from "@/contexts/LanguageContext";
import { AuthProvider } from "@/contexts/AuthContext";
import { ErrorBoundary } from "@/components/common/ErrorBoundary";

const HomePage = lazy(() => import("./pages/HomePage"));
const TemplatesPage = lazy(() => import("./pages/TemplatesPage"));
const CreateTemplatePage = lazy(() => import("./pages/CreateTemplatePage"));
const MockupPage = lazy(() => import("./pages/MockupPage"));
const BulkQuotesPage = lazy(() => import("./pages/BulkQuotesPage"));
const CommunityPage = lazy(() => import("./pages/CommunityPage"));
const ProfilePage = lazy(() => import("./pages/ProfilePage"));
const AuthPage = lazy(() => import("./pages/AuthPage"));
const NotFound = lazy(() => import("./pages/NotFound"));

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});
import { env } from "@/config/env";

const App = () => {
  if (!(env as any).isValid) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 bg-background">
        <div className="max-w-md w-full p-6 border-2 border-destructive rounded-lg space-y-4">
          <h1 className="text-2xl font-bold text-destructive">Cấu hình chưa hoàn tất</h1>
          <p className="text-muted-foreground">
            Vui lòng kiểm tra lại <strong>VITE_SUPABASE_URL</strong> và <strong>VITE_SUPABASE_PUBLISHABLE_KEY</strong> trong phần Settings {"->"} Environment Variables trên Vercel.
          </p>
          <div className="p-3 bg-muted rounded text-sm font-mono break-all">
            URL: {env.VITE_SUPABASE_URL ? "✅ Đã nhận" : "❌ Thiếu"}<br />
            Key: {env.VITE_SUPABASE_PUBLISHABLE_KEY ? "✅ Đã nhận" : "❌ Thiếu"}
          </div>
          <button
            onClick={() => window.location.reload()}
            className="w-full px-4 py-2 bg-primary text-primary-foreground rounded hover:opacity-90 transition-opacity"
          >
            Thử lại
          </button>
        </div>
      </div>
    );
  }

  return (
    <ErrorBoundary>
      <QueryClientProvider client={queryClient}>
        <LanguageProvider>
          <AuthProvider>
            <TooltipProvider>
              <Toaster />
              <Sonner />
              <BrowserRouter>
                <Suspense fallback={<div className="min-h-screen grid place-items-center">Loading…</div>}>
                  <Routes>
                    <Route path="/" element={<HomePage />} />
                    <Route path="/templates" element={<Navigate to="/?modal=templates#generator" replace />} />
                    <Route path="/templates/create" element={<CreateTemplatePage />} />
                    <Route path="/mockup" element={<MockupPage />} />
                    <Route path="/bulk" element={<BulkQuotesPage />} />
                    <Route path="/community" element={<CommunityPage />} />
                    <Route path="/profile" element={<ProfilePage />} />
                    <Route path="/auth" element={<AuthPage />} />
                    <Route path="*" element={<NotFound />} />
                  </Routes>
                </Suspense>
              </BrowserRouter>
            </TooltipProvider>
          </AuthProvider>
        </LanguageProvider>
      </QueryClientProvider>
    </ErrorBoundary>
  );
};

export default App;
