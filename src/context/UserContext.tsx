"use client";

import { createContext, useState, useContext, ReactNode, useEffect } from 'react';
import { MonitoredAsset, ConfirmedSocialProfile, DashboardCache, UserContextType } from '@/src/types/security';

const UserContext = createContext<UserContextType | undefined>(undefined);

export function UserProvider({ children }: { children: ReactNode }) {
  const [userEmail, setUserEmail] = useState('');
  const [userName, setUserName] = useState('');
  const [confirmedSocialProfiles, setConfirmedSocialProfiles] = useState<ConfirmedSocialProfile[]>([]);
  const [monitoredAssets, setMonitoredAssets] = useState<MonitoredAsset[]>([]);
  const [dashboardCache, setDashboardCache] = useState<DashboardCache | null>(null);
  // Initialize with default values
  const [preferences] = useState({
    learningLevel: 'beginner' as const,
    topicsOfInterest: [] as string[]
  });
  const [interactionHistory] = useState({
    topics: [],
    questions: [],
    lastInteraction: Date.now()
  });

  // Persist user data to localStorage
  useEffect(() => {
    const storedEmail = localStorage.getItem('userEmail');
    const storedName = localStorage.getItem('userName');
    const storedProfiles = localStorage.getItem('confirmedSocialProfiles');
    const storedAssets = localStorage.getItem('monitoredAssets');
    const storedCache = localStorage.getItem('dashboardCache');

    if (storedEmail) setUserEmail(storedEmail);
    if (storedName) setUserName(storedName);
    
    try {
      if (storedProfiles) setConfirmedSocialProfiles(JSON.parse(storedProfiles));
      if (storedAssets) setMonitoredAssets(JSON.parse(storedAssets));
      if (storedCache) {
        const parsedCache = JSON.parse(storedCache);
        const EXPIRATION_TIME = 24 * 60 * 60 * 1000; // 24 hours in milliseconds

        if (Date.now() - (parsedCache.lastUpdated || 0) > EXPIRATION_TIME) {
          localStorage.removeItem('dashboardCache');
        } else {
          setDashboardCache(parsedCache);
        }
      }
    } catch (error) {
      console.error("Error loading persisted security data:", error);
    }
  }, []);

  useEffect(() => {
    if (userEmail) localStorage.setItem('userEmail', userEmail);
    if (userName) localStorage.setItem('userName', userName);
    localStorage.setItem('confirmedSocialProfiles', JSON.stringify(confirmedSocialProfiles));
    localStorage.setItem('monitoredAssets', JSON.stringify(monitoredAssets));
    
    if (dashboardCache) {
      localStorage.setItem('dashboardCache', JSON.stringify(dashboardCache));
    } else {
      localStorage.removeItem('dashboardCache');
    }
  }, [userEmail, userName, confirmedSocialProfiles, monitoredAssets, dashboardCache]);

  return (
    <UserContext.Provider value={{ userEmail, setUserEmail, userName, setUserName, confirmedSocialProfiles, setConfirmedSocialProfiles, monitoredAssets, setMonitoredAssets, dashboardCache, setDashboardCache, preferences, interactionHistory }}>
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  const context = useContext(UserContext);
  if (context === undefined) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
}