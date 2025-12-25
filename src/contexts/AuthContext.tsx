import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User, Session } from '@supabase/supabase-js';
import { supabase } from '@/integrations/supabase/client';
import { handleApiError, logError } from '@/utils/error-handler';

interface Profile {
  id: string;
  user_id: string;
  display_name: string | null;
  avatar_url: string | null;
  is_pro: boolean;
  pro_expires_at: string | null;
  trial_expires_at?: string | null;
  trial_used?: boolean;
}

interface AuthContextType {
  user: User | null;
  session: Session | null;
  profile: Profile | null;
  loading: boolean;
  isPro: boolean;
  devProMode: boolean;
  toggleDevProMode: () => void;
  startProTrial: () => Promise<{ error: Error | null }>;
  signUp: (email: string, password: string) => Promise<{ error: Error | null }>;
  signIn: (email: string, password: string) => Promise<{ error: Error | null }>;
  signOut: () => Promise<void>;
  refreshProfile: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);
  const [devProMode, setDevProMode] = useState(true);

  const toggleDevProMode = () => {
    setDevProMode(prev => {
      const newValue = !prev;
      localStorage.setItem('devProMode', String(newValue));
      return newValue;
    });
  };

  const fetchProfile = async (userId: string) => {
    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('user_id', userId)
        .single();
      
      if (error) {
        logError(handleApiError(error), { operation: 'fetchProfile', userId });
        return null;
      }
      return data as Profile;
    } catch (error) {
      logError(handleApiError(error), { operation: 'fetchProfile', userId });
      return null;
    }
  };

  const refreshProfile = async () => {
    if (user) {
      const profileData = await fetchProfile(user.id);
      setProfile(profileData);
    }
  };

  useEffect(() => {
    // Set up auth state listener FIRST
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (event, session) => {
        setSession(session);
        setUser(session?.user ?? null);
        
        // Defer profile fetch with setTimeout to avoid deadlock
        if (session?.user) {
          setTimeout(() => {
            fetchProfile(session.user.id).then(setProfile);
          }, 0);
        } else {
          setProfile(null);
        }
      }
    );

    // THEN check for existing session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setUser(session?.user ?? null);
      
      if (session?.user) {
        fetchProfile(session.user.id).then(setProfile);
      }
      setLoading(false);
    });

    return () => subscription.unsubscribe();
  }, []);

  const signUp = async (email: string, password: string) => {
    const redirectUrl = `${window.location.origin}/`;
    
    try {
      const { error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          emailRedirectTo: redirectUrl
        }
      });

      if (error) {
        const appError = handleApiError(error);
        logError(appError, { operation: 'signUp' });
        return { error: appError };
      }

      return { error: null };
    } catch (error) {
      const appError = handleApiError(error);
      logError(appError, { operation: 'signUp' });
      return { error: appError };
    }
  };

  const signIn = async (email: string, password: string) => {
    try {
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) {
        const appError = handleApiError(error);
        logError(appError, { operation: 'signIn' });
        return { error: appError };
      }

      return { error: null };
    } catch (error) {
      const appError = handleApiError(error);
      logError(appError, { operation: 'signIn' });
      return { error: appError };
    }
  };

  const signOut = async () => {
    try {
      const { error } = await supabase.auth.signOut();
      if (error) {
        const appError = handleApiError(error);
        logError(appError, { operation: 'signOut' });
        return;
      }

      setProfile(null);
    } catch (error) {
      const appError = handleApiError(error);
      logError(appError, { operation: 'signOut' });
    }
  };

  const startProTrial = async () => {
    if (!user) return { error: new Error('Not authenticated') };
    if (!profile) return { error: new Error('Profile not loaded') };

    const now = new Date();
    const trialActive = !!profile.trial_expires_at && new Date(profile.trial_expires_at) > now;
    const trialUsed = profile.trial_used === true;

    if (trialActive || trialUsed) {
      return { error: new Error('Trial already used') };
    }

    const trialExpiresAt = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000).toISOString();

    try {
      const { error } = await supabase
        .from('profiles')
        .update({ trial_used: true, trial_expires_at: trialExpiresAt })
        .eq('user_id', user.id);

      if (error) {
        const appError = handleApiError(error);
        logError(appError, { operation: 'startProTrial' });
        return { error: appError };
      }

      await refreshProfile();
      return { error: null };
    } catch (error) {
      const appError = handleApiError(error);
      logError(appError, { operation: 'startProTrial' });
      return { error: appError };
    }
  };

  const now = new Date();
  const proActive =
    profile?.is_pro === true && (!profile.pro_expires_at || new Date(profile.pro_expires_at) > now);
  const trialActive = !!profile?.trial_expires_at && new Date(profile.trial_expires_at) > now;
  const isPro = devProMode || proActive || trialActive;

  return (
    <AuthContext.Provider value={{
      user,
      session,
      profile,
      loading,
      isPro,
      devProMode,
      toggleDevProMode,
      startProTrial,
      signUp,
      signIn,
      signOut,
      refreshProfile,
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
