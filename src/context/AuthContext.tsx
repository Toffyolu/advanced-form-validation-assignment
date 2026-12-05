import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import type { Session } from '@supabase/supabase-js';
import { supabase } from '../lib/supabase';

type AuthState = {
  session: Session | null;
  isLoading: boolean;
  error: string | null;
};

const AuthContext = createContext<AuthState>({
  session: null,
  isLoading: true,
  error: null,
});

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const receivedAuthEvent = useRef(false);

  useEffect(() => {
    let isMounted = true;
    const { data } = supabase.auth.onAuthStateChange((_event, newSession) => {
      receivedAuthEvent.current = true;
      setSession(newSession);
      setError(null);
    });

    supabase.auth
      .getSession()
      .then(({ data: sessionData, error: sessionError }) => {
        if (sessionError) {
          throw sessionError;
        }
        if (isMounted && !receivedAuthEvent.current) {
          setSession(sessionData.session);
        }
      })
      .catch((sessionError: unknown) => {
        if (isMounted && !receivedAuthEvent.current) {
          setError(
            sessionError instanceof Error
              ? sessionError.message
              : 'Unable to restore the saved session.',
          );
        }
      })
      .finally(() => {
        if (isMounted) {
          setIsLoading(false);
        }
      });

    return () => {
      isMounted = false;
      data.subscription.unsubscribe();
    };
  }, []);

  return (
    <AuthContext.Provider value={{ session, isLoading, error }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
