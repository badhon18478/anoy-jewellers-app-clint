// src/AuthContext.jsx
import { createContext, useContext, useEffect, useState } from 'react';
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider,
  signOut,
  onAuthStateChanged,
  updateProfile,
} from 'firebase/auth';
import { auth } from '../firebase/firebase.config';
import axios from 'axios';

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000';
const AuthCtx = createContext(null);

const saveUserToDB = async user => {
  try {
    await axios.post(`${API}/users`, {
      email: user.email,
      name: user.displayName || '',
      photo: user.photoURL || '',
    });
  } catch {}
};

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [dbUser, setDbUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const isAdmin = dbUser?.role === 'admin';

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async u => {
      setUser(u);
      if (u) {
        try {
          const token = await u.getIdToken();
          const res = await axios.get(`${API}/users/${u.email}`, {
            headers: { Authorization: `Bearer ${token}` },
          });
          setDbUser(res.data.data);
        } catch {
          setDbUser(null);
        }
      } else {
        setDbUser(null);
      }
      setLoading(false);
    });
    return unsub;
  }, []);

  const register = async (email, password, name) => {
    const cred = await createUserWithEmailAndPassword(auth, email, password);
    await updateProfile(cred.user, { displayName: name });
    await saveUserToDB({ ...cred.user, displayName: name });
    return cred;
  };

  const login = (email, password) =>
    signInWithEmailAndPassword(auth, email, password);

  const googleLogin = async () => {
    const res = await signInWithPopup(auth, new GoogleAuthProvider());
    await saveUserToDB(res.user);
    return res;
  };

  const logout = () => signOut(auth);

  const getToken = () => user?.getIdToken();

  const authAxios = async () => {
    const token = await getToken();
    return axios.create({
      baseURL: API,
      headers: { Authorization: `Bearer ${token}` },
    });
  };

  // Add updateUserProfile function
  const updateUserProfile = async (name, photoURL = '') => {
    if (!user) throw new Error('No user logged in');

    await updateProfile(user, {
      displayName: name,
      photoURL: photoURL || user.photoURL,
    });

    // Update the user state to trigger re-render
    setUser({
      ...user,
      displayName: name,
      photoURL: photoURL || user.photoURL,
    });

    // Update in database
    try {
      const token = await user.getIdToken();
      await axios.patch(
        `${API}/users/${user.email}`,
        {
          name: name,
          photo: photoURL || user.photoURL,
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        },
      );
    } catch (error) {
      console.error('Error updating user in database:', error);
    }
  };

  return (
    <AuthCtx.Provider
      value={{
        user,
        dbUser,
        loading,
        isAdmin,
        register,
        login,
        googleLogin,
        logout,
        getToken,
        authAxios,
        updateUserProfile, // Add this to the provider value
      }}
    >
      {children}
    </AuthCtx.Provider>
  );
}

export const useAuth = () => useContext(AuthCtx);
