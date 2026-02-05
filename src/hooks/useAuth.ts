import { useState, useEffect } from 'react';
import { User, Session } from '@supabase/supabase-js';
import { supabase } from '@/integrations/supabase/client';

export const useAuth = () => {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);
   const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    // Set up auth state listener FIRST
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
       async (event, session) => {
        setSession(session);
        setUser(session?.user ?? null);
         
         if (session?.user) {
           // Check admin role
           const { data } = await supabase.rpc('has_role', {
             _user_id: session.user.id,
             _role: 'admin'
           });
           setIsAdmin(!!data);
         } else {
           setIsAdmin(false);
         }
         
        setLoading(false);
      }
    );

    // THEN check for existing session
     supabase.auth.getSession().then(async ({ data: { session } }) => {
      setSession(session);
      setUser(session?.user ?? null);
       
       if (session?.user) {
         const { data } = await supabase.rpc('has_role', {
           _user_id: session.user.id,
           _role: 'admin'
         });
         setIsAdmin(!!data);
       }
       
      setLoading(false);
    });

    return () => subscription.unsubscribe();
  }, []);

  const signOut = async () => {
    await supabase.auth.signOut();
  };

  return {
    user,
    session,
    loading,
     isLoading: loading,
     isAdmin,
    signOut,
    isAuthenticated: !!user,
  };
};
