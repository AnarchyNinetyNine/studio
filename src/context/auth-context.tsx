'use client';

import { createContext, useState, useEffect, ReactNode } from 'react';
import { useRouter } from 'next/navigation';

interface User {
  fullName: string;
  email: string;
  password?: string; // Add password to user type for mock auth
}

interface AuthContextType {
  user: User | null;
  signIn: (email: string, password?: string) => boolean;
  signUp: (fullName: string, email: string, password?: string) => boolean;
  signOut: () => void;
  signInWithGoogle: () => boolean;
  forgotPassword: (email: string) => boolean;
}

export const AuthContext = createContext<AuthContextType>({
  user: null,
  signIn: () => false,
  signUp: () => false,
  signOut: () => {},
  signInWithGoogle: () => false,
  forgotPassword: () => false,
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
  const getUsers = (): User[] => {
    const users = localStorage.getItem('users_db');
    return users ? JSON.parse(users) : [];
  };

  const setUsers = (users: User[]) => {
    localStorage.setItem('users_db', JSON.stringify(users));
  };
  
  const signIn = (email: string, password?: string): boolean => {
    const users = getUsers();
    const foundUser = users.find((u) => u.email === email && u.password === password);
    if (foundUser) {
      const userToStore = { fullName: foundUser.fullName, email: foundUser.email };
      localStorage.setItem('user', JSON.stringify(userToStore));
      setUser(userToStore);
      return true;
    }
    return false;
  };
  
  const signUp = (fullName: string, email: string, password?: string): boolean => {
    const users = getUsers();
    if (users.find((u: User) => u.email === email)) {
        return false; // User already exists
    }

    const newUser: User = { fullName, email, password };
    users.push(newUser);
    setUsers(users);

    const userToStore = { fullName: newUser.fullName, email: newUser.email };
    localStorage.setItem('user', JSON.stringify(userToStore));
    setUser(userToStore);
    return true;
  };

  const signInWithGoogle = (): boolean => {
    // This is a mock implementation.
    const users = getUsers();
    const googleEmail = 'user@google.com';
    let mockUser = users.find(u => u.email === googleEmail);

    if (!mockUser) {
       mockUser = {
        fullName: 'Google User',
        email: googleEmail,
      };
      users.push(mockUser);
      setUsers(users);
    }
    
    const userToStore = { fullName: mockUser.fullName, email: mockUser.email };
    localStorage.setItem('user', JSON.stringify(userToStore));
    setUser(userToStore);
    return true;
  };

  const forgotPassword = (email: string): boolean => {
    const users = getUsers();
    const foundUser = users.find((u) => u.email === email);
    if (foundUser) {
      // In a real app, you'd trigger an email. Here we just log it.
      console.log(`Password reset requested for ${email}. In a real app, an email would be sent.`);
      return true;
    }
    // Return true even if user not found to prevent email enumeration
    console.log(`Password reset requested for non-existent user ${email}.`);
    return true; 
  };


  const signOut = () => {
    localStorage.removeItem('user');
    setUser(null);
    router.push('/');
  };

  return (
    <AuthContext.Provider value={{ user, signIn, signUp, signOut, signInWithGoogle, forgotPassword }}>
      {children}
    </AuthContext.Provider>
  );
};
