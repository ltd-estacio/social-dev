import { useState, createContext, useEffect, ReactNode } from 'react';
import { supabase } from '../services/supabase';
import { User as SupabaseUser } from '@supabase/supabase-js';

type User = {
    id: string;
    name: string;
    avatar?: string;
    occupation?: string;
    company?: string;
    contact: string;
}
  
type AuthContextType = {
    user: User | undefined;
    signUp: (email: string, password: string, name: string) => Promise<void>;
    signIn: (email: string, password: string) => Promise<void>;
    signOut: () => Promise<void>;
    loading: boolean;
}

type AuthContextProviderProps = {
    children: ReactNode;
}

export const AuthContext = createContext({} as AuthContextType);

export function AuthContextProvider( props: AuthContextProviderProps ) {
  const [user, setUser] = useState<User>();
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    // Verificar sessão existente
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session?.user) {
        handleUserSession(session.user);
      }
      setLoading(false);
    });

    // Escutar mudanças de autenticação
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        if (session?.user) {
          handleUserSession(session.user);
        } else {
          setUser(undefined);
        }
        setLoading(false);
      }
    );

    return () => subscription.unsubscribe();
  }, []);

  async function handleUserSession(supabaseUser: SupabaseUser) {
    const { data: userData } = await supabase
      .from('users')
      .select('*')
      .eq('id', supabaseUser.id)
      .single();

    if (userData) {
      setUser({
        id: userData.id,
        name: userData.name,
        avatar: userData.avatar,
        occupation: userData.occupation,
        company: userData.company,
        contact: userData.email || supabaseUser.email
      });
    } else if (supabaseUser.email) {
      // Usuário existe no auth mas não na tabela users - criar automaticamente
      const userName = supabaseUser.user_metadata?.name || supabaseUser.email.split('@')[0];
      const userAvatar = supabaseUser.user_metadata?.avatar_url || 
                        `https://ui-avatars.com/api/?name=${encodeURIComponent(userName)}&background=ed8936&color=fff`;

      try {
        // Criar usuário na tabela users
        const { error } = await supabase
          .from('users')
          .insert([{
            id: supabaseUser.id,
            name: userName,
            email: supabaseUser.email,
            avatar: userAvatar
          }]);

        if (error) {
          console.log('Note: User might already exist:', error.message);
        }
      } catch (error) {
        console.log('Note: Could not create user in users table:', error);
      }

      // Definir usuário mesmo se a inserção falhar
      setUser({
        id: supabaseUser.id,
        name: userName,
        avatar: userAvatar,
        contact: supabaseUser.email
      });
    }
  }

  async function signUp(email: string, password: string, name: string) {
    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          name: name,
          avatar_url: `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=ed8936&color=fff`
        }
      }
    });

    if (error) throw error;
  }

  async function signIn(email: string, password: string) {
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password
    });

    if (error) throw error;
  }

  async function signOut() {
    const { error } = await supabase.auth.signOut();
    if (error) throw error;
    setUser(undefined);
  }

  return (
    <AuthContext.Provider value={{ user, signUp, signIn, signOut, loading }}>
        {props.children}
    </AuthContext.Provider>
  );
}