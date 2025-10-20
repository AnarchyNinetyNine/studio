
'use client';

import { createContext, useState, useEffect, ReactNode } from 'react';
import { useRouter } from 'next/navigation';

interface User {
  fullName: string;
  email: string;
  password?: string; // Add password to user type for mock auth
}

interface AdminUser {
    username: string;
}

interface AuthContextType {
  user: User | null;
  adminUser: AdminUser | null;
  signIn: (email: string, password?: string) => boolean;
  signUp: (fullName: string, email: string, password?: string) => boolean;
  signOut: () => void;
  signInWithGoogle: () => boolean;
  forgotPassword: (email: string) => boolean;
  signInAdmin: (username: string, password?: string) => boolean;
  signOutAdmin: () => void;
}

export const AuthContext = createContext<AuthContextType>({
  user: null,
  adminUser: null,
  signIn: () => false,
  signUp: () => false,
  signOut: () => {},
  signInWithGoogle: () => false,
  forgotPassword: () => false,
  signInAdmin: () => false,
  signOutAdmin: () => {},
});

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [adminUser, setAdminUser] = useState<AdminUser | null>(null);
  const router = useRouter();

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    const storedAdminUser = localStorage.getItem('adminUser');
    if (storedAdminUser) {
        setAdminUser(JSON.parse(storedAdminUser));
    }
  }, []);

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

  const signInAdmin = (username: string, password?: string): boolean => {
    // Hardcoded admin credentials for mock purposes
    if (username.toLowerCase() === 'admin' && password === 'admin') {
        const adminToStore = { username: 'Admin' };
        localStorage.setItem('adminUser', JSON.stringify(adminToStore));
        setAdminUser(adminToStore);
        return true;
    }
    return false;
  }
  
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
      console.log(`Password reset requested for ${email}. In a real app, an email would be sent.`);
      return true;
    }
    console.log(`Password reset requested for non-existent user ${email}.`);
    return true; 
  };


  const signOut = () => {
    localStorage.removeItem('user');
    setUser(null);
    if(adminUser) signOutAdmin();
    router.push('/');
  };

  const signOutAdmin = () => {
    localStorage.removeItem('adminUser');
    setAdminUser(null);
    router.push('/admin-portal');
  }

  return (
    <AuthContext.Provider value={{ user, adminUser, signIn, signUp, signOut, signInWithGoogle, forgotPassword, signInAdmin, signOutAdmin }}>
      {children}
    </AuthContext.Provider>
  );
};
