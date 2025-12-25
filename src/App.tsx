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

const App = () => (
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

export default App;
