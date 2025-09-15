'use client';

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { supabase, isDemoSupabase } from '@/lib/supabase';
import { User } from '@supabase/supabase-js';

function isClient() {
  return typeof window !== 'undefined';
}

function isDemoModeEnabled() {
  if (!isClient()) return false;
  return (localStorage.getItem('greenledger_demo') === '1') || document.cookie.includes('greenledger_demo=1');
}

type AuthContextType = {
  user: User | null;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<{ error: Error | null }>;
  signUp: (email: string, password: string, name: string) => Promise<{ error: Error | null }>;
  signOut: () => Promise<void>;
  resetPassword: (email: string) => Promise<{ error: Error | null }>;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getUser = async () => {
      try {
        // In demo mode, skip remote calls entirely
        if (isDemoSupabase) {
          if (isDemoModeEnabled()) {
            const demoUser = { id: 'demo-user', email: 'demo@greenledger.local', user_metadata: { name: 'Demo User' } } as unknown as User;
            setUser(demoUser);
          } else {
            setUser(null);
          }
          setLoading(false);
          return () => {};
        }

        let session: any = null;
        if (supabase && supabase.auth && typeof supabase.auth.getSession === 'function') {
          const result = await supabase.auth.getSession();
          session = result?.data?.session ?? null;
        } else {
          session = null;
        }
        // Prefer real session when available
        if (session?.user) {
          setUser(session.user);
        } else if (isDemoModeEnabled()) {
          // Demo user
          const demoUser = { id: 'demo-user', email: 'demo@greenledger.local', user_metadata: { name: 'Demo User' } } as unknown as User;
          setUser(demoUser);
        } else {
          setUser(null);
        }
        setLoading(false);

        if (!isDemoSupabase && supabase && supabase.auth && typeof supabase.auth.onAuthStateChange === 'function') {
          const { data: authListener } = supabase.auth.onAuthStateChange((event: any, session: any) => {
            try {
              setUser(session?.user ?? null);
            } catch (e) {
              // ignore
            }
            setLoading(false);
          });

          return () => {
            try { authListener.subscription.unsubscribe(); } catch (e) { /* ignore */ }
          };
        }
        return () => {};
      } catch (error) {
        console.warn('Supabase auth not available, running in demo mode:', error);
        if (isDemoModeEnabled()) {
          const demoUser = { id: 'demo-user', email: 'demo@greenledger.local', user_metadata: { name: 'Demo User' } } as unknown as User;
          setUser(demoUser);
        } else {
          setUser(null);
        }
        setLoading(false);
      }
    };

    getUser();
  }, []);

  const signIn = async (email: string, password: string) => {
    // In demo mode, do not call Supabase
    if (!isDemoSupabase) {
      try {
        if (supabase && supabase.auth && typeof supabase.auth.signInWithPassword === 'function') {
          const { error } = await supabase.auth.signInWithPassword({ email, password });
          if (error) {
            console.warn('Supabase signIn error:', error);
          }
          return { error };
        }
      } catch (err) {
        console.warn('Supabase signIn failed:', err);
      }
    }

    // Demo fallback
    try {
      if (isClient()) {
        localStorage.setItem('greenledger_demo', '1');
        document.cookie = `greenledger_demo=1; path=/`;
        document.cookie = `supabase-auth-token=demo-token; path=/`;
        const demoUser = { id: 'demo-user', email: email || 'demo@greenledger.local', user_metadata: { name: 'Demo User' } } as unknown as User;
        setUser(demoUser);
      }
    } catch (e) {
      console.warn('Failed to set demo cookies/localStorage:', e);
    }
    return { error: null };
  };

  const signUp = async (email: string, password: string, name: string) => {
    if (!isDemoSupabase) {
      try {
        if (supabase && supabase.auth && typeof supabase.auth.signUp === 'function') {
          const { error } = await supabase.auth.signUp({ email, password, options: { data: { name } } });
          return { error };
        }
      } catch (err) {
        console.warn('Supabase signUp failed:', err);
      }
    }

    // Demo fallback
    try {
      if (isClient()) {
        localStorage.setItem('greenledger_demo', '1');
        document.cookie = `greenledger_demo=1; path=/`;
        document.cookie = `supabase-auth-token=demo-token; path=/`;
        const demoUser = { id: 'demo-user', email: email || 'demo@greenledger.local', user_metadata: { name: name || 'Demo User' } } as unknown as User;
        setUser(demoUser);
      }
    } catch (e) {
      console.warn('Failed to set demo cookies/localStorage:', e);
    }
    return { error: null };
  };

  const signOut = async () => {
    if (!isDemoSupabase) {
      try {
        await supabase.auth.signOut();
      } catch (error) {
        console.warn('Supabase signOut failed');
      }
    }
    if (isClient()) {
      localStorage.removeItem('greenledger_demo');
      document.cookie = `greenledger_demo=; Path=/; Expires=Thu, 01 Jan 1970 00:00:01 GMT;`;
      document.cookie = `supabase-auth-token=; Path=/; Expires=Thu, 01 Jan 1970 00:00:01 GMT;`;
      setUser(null);
    }
  };

  const resetPassword = async (email: string) => {
    try {
      if (supabase && supabase.auth && typeof supabase.auth.resetPasswordForEmail === 'function') {
        const { error } = await supabase.auth.resetPasswordForEmail(email);
        return { error };
      }
    } catch (err) {
      console.warn('Supabase resetPassword failed, running in demo mode:', err);
    }
    return { error: null };
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        signIn,
        signUp,
        signOut,
        resetPassword,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
