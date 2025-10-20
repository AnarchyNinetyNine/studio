'use client';

import { createContext, useState, useEffect, ReactNode } from 'react';
import { useRouter } from 'next/navigation';

interface User {
  fullName: string;
  email: string;
}

interface AuthContextType {
  user: User | null;
  signIn: (email: string, password?: string) => boolean;
  signUp: (fullName: string, email: string, password?: string) => boolean;
  signOut: () => void;
  signInWithGoogle: () => boolean;
}

export const AuthContext = createContext<AuthContextType>({
  user: null,
  signIn: () => false,
  signUp: () => false,
  signOut: () => {},
  signInWithGoogle: () => false,
});

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const router = useRouter();

  useEffect(() => {
    // Check if user is in localStorage on initial load
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  // In-memory "database"
  const getUsers = () => {
    const users = localStorage.getItem('users_db');
    return users ? JSON.parse(users) : [];
  };

  const setUsers = (users: User[]) => {
    localStorage.setItem('users_db', JSON.stringify(users));
  };
  
  const signIn = (email: string, password?: string): boolean => {
    // This is a mock implementation. In a real app, you'd validate credentials.
    const users = getUsers();
    const foundUser = users.find((u: User) => u.email === email);
    if (foundUser) {
      localStorage.setItem('user', JSON.stringify(foundUser));
      setUser(foundUser);
      return true;
    }
    return false;
  };
  
  const signUp = (fullName: string, email: string, password?: string): boolean => {
    // This is a mock implementation. In a real app, you'd save the user to a database.
    const users = getUsers();
    if (users.find((u: User) => u.email === email)) {
        return false; // User already exists
    }

    const newUser: User = { fullName, email };
    users.push(newUser);
    setUsers(users);

    localStorage.setItem('user', JSON.stringify(newUser));
    setUser(newUser);
    return true;
  };

  const signInWithGoogle = (): boolean => {
    const mockUser = {
      fullName: 'Google User',
      email: 'user@google.com',
    }
    localStorage.setItem('user', JSON.stringify(mockUser));
    setUser(mockUser);
    return true;
  }

  const signOut = () => {
    localStorage.removeItem('user');
    setUser(null);
    router.push('/');
  };

  return (
    <AuthContext.Provider value={{ user, signIn, signUp, signOut, signInWithGoogle }}>
      {children}
    </AuthContext.Provider>
  );
};
