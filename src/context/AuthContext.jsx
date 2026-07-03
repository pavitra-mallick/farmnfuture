import { createContext, useContext, useEffect, useState } from 'react';
import { insforge } from '../lib/insforge';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    insforge.auth.getCurrentUser()
      .then(({ data }) => {
        setUser(data?.user ?? null);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Auth init error", err);
        setLoading(false);
      });
  }, []);

  const signInWithEmail = async (email, password) => {
    const res = await insforge.auth.signInWithPassword({ email, password });
    if (res.data?.user) setUser(res.data.user);
    return res;
  };

  const signUpWithEmail = async (email, password, options = {}) => {
    const res = await insforge.auth.signUp({ email, password, ...options });
    if (res.data?.user) setUser(res.data.user);
    return res;
  };

  const signInWithGoogle = async () => {
    return await insforge.auth.signInWithOAuth("google", {
      redirectTo: window.location.origin,
    });
  };

  const signOut = async () => {
    const res = await insforge.auth.signOut();
    setUser(null);
    return res;
  };

  const updateAvatar = async (file) => {
    if (!user) throw new Error("Must be logged in to update avatar");

    const fileExt = file.name.split('.').pop();
    const fileName = `${user.id}/${Date.now()}.${fileExt}`;

    const { error: uploadError } = await insforge.storage.from('avatars').upload(fileName, file);
    if (uploadError) throw uploadError;

    const publicUrl = insforge.storage.from('avatars').getPublicUrl(fileName);

    const { error: profileError } = await insforge.auth.setProfile({
      avatar_url: publicUrl
    });
    if (profileError) throw profileError;

    // Refresh user state to get the new avatar_url in user.profile
    const { data } = await insforge.auth.getCurrentUser();
    if (data?.user) {
      setUser(data.user);
    }
    
    return publicUrl;
  };

  return (
    <AuthContext.Provider value={{
      user,
      loading,
      signInWithEmail,
      signUpWithEmail,
      signInWithGoogle,
      signOut,
      updateAvatar
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  return useContext(AuthContext);
};
