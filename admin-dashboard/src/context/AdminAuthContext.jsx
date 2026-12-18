import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import {
  ApiService,
  getAuthToken,
  clearAuthToken,
  registerUnauthorizedHandler,
} from '../data/apiService';

const AdminAuthContext = createContext();

export function AdminAuthProvider({ children }) {
  const [isAuthenticated, setIsAuthenticated] = useState(() => Boolean(getAuthToken()));
  const [authLoading, setAuthLoading] = useState(false);
  const [adminUser, setAdminUser] = useState(() => ({
    name: 'Aman Saxsena',
    email: '',
    role: 'Super Administrator',
    avatar: '',
    lastLogin: '',
  }));

  const logout = useCallback(() => {
    clearAuthToken();
    setIsAuthenticated(false);
    setAdminUser({
      name: 'Aman Saxsena',
      email: '',
      role: 'Super Administrator',
      avatar: '',
      lastLogin: '',
    });
  }, []);

  useEffect(() => {
    registerUnauthorizedHandler(() => {
      logout();
    });
  }, [logout]);

  useEffect(() => {
    const token = getAuthToken();
    if (!token || !ApiService.isConfigured) {
      if (!token) setIsAuthenticated(false);
      return;
    }

    let active = true;
    setAuthLoading(true);
    ApiService.getMe()
      .then((res) => {
        if (!active) return;
        if (res?.user) {
          setAdminUser({
            ...res.user,
            lastLogin: res.user.lastLoginAt
              ? new Date(res.user.lastLoginAt).toLocaleString()
              : 'Active Session',
          });
          setIsAuthenticated(true);
        }
      })
      .catch(() => {
        if (!active) return;
        logout();
      })
      .finally(() => {
        if (active) setAuthLoading(false);
      });

    return () => {
      active = false;
    };
  }, [logout]);

  const login = async (email, password) => {
    if (!email || !password) {
      return { success: false, error: 'Email and password are required.' };
    }

    try {
      const res = await ApiService.login(email.trim(), password);
      if (res?.user) {
        setAdminUser({
          ...res.user,
          lastLogin: res.user.lastLoginAt
            ? new Date(res.user.lastLoginAt).toLocaleString()
            : new Date().toLocaleString(),
        });
      }
      setIsAuthenticated(true);
      return { success: true };
    } catch (err) {
      return {
        success: false,
        error: err?.message || 'Authentication failed. Check your email and password.',
      };
    }
  };

  const updateProfile = async (updatedData) => {
    const res = await ApiService.updateProfile(updatedData);
    if (res?.user) {
      setAdminUser((prev) => ({ ...prev, ...res.user }));
    }
    return res;
  };

  const changePassword = async (currentPassword, newPassword) => {
    return ApiService.changePassword(currentPassword, newPassword);
  };

  return (
    <AdminAuthContext.Provider
      value={{
        isAuthenticated,
        authLoading,
        adminUser,
        user: adminUser,
        login,
        logout,
        updateProfile,
        changePassword,
      }}
    >
      {children}
    </AdminAuthContext.Provider>
  );
}

export const useAdminAuth = () => useContext(AdminAuthContext);
