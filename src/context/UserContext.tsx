"use client";

import { createContext, useState, useContext, ReactNode, useEffect, Dispatch, SetStateAction } from 'react';
import { MonitoredAsset, ScoreData } from '@/src/types/security';

export interface ConfirmedSocialProfile {
  platform: string;
  url: string;
}

export interface DashboardCache {
  metrics: any[];
  alerts: any[];
  scores: ScoreData;
  recommendations: any[];
  darkWebHits: any[];
  inferredAnalysis: any;
  threatPersonas: any[];
  foundSocialProfiles: any[];
  activities: any[];
  aiInsights: string | null;
  aiConfidence: { score: number; label: string } | null;
  lastUpdated: number;
}

interface UserContextType {
  userEmail: string;
  setUserEmail: Dispatch<SetStateAction<string>>;
  userName: string;
  setUserName: Dispatch<SetStateAction<string>>;
  confirmedSocialProfiles: ConfirmedSocialProfile[];
  setConfirmedSocialProfiles: Dispatch<SetStateAction<ConfirmedSocialProfile[]>>;
  monitoredAssets: MonitoredAsset[];
  setMonitoredAssets: Dispatch<SetStateAction<MonitoredAsset[]>>;
  dashboardCache: DashboardCache | null;
  setDashboardCache: Dispatch<SetStateAction<DashboardCache | null>>;
  // Add fields required by MockResponseGenerator
  preferences: {
    learningLevel: 'beginner' | 'intermediate' | 'advanced';
    topicsOfInterest: string[];
  };
  interactionHistory: {
    topics: string[];
    questions: string[];
    lastInteraction: number;
  };
}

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

  // Persist user data to sessionStorage
  useEffect(() => {
    const storedEmail = sessionStorage.getItem('userEmail');
    const storedName = sessionStorage.getItem('userName');
    const storedProfiles = sessionStorage.getItem('confirmedSocialProfiles');
    const storedAssets = sessionStorage.getItem('monitoredAssets');
    const storedCache = sessionStorage.getItem('dashboardCache');
    if (storedEmail) setUserEmail(storedEmail);
    if (storedName) setUserName(storedName);
    if (storedProfiles) setConfirmedSocialProfiles(JSON.parse(storedProfiles));
    if (storedAssets) setMonitoredAssets(JSON.parse(storedAssets));
    if (storedCache) setDashboardCache(JSON.parse(storedCache));
  }, []);

  useEffect(() => {
    if (userEmail) sessionStorage.setItem('userEmail', userEmail);
    if (userName) sessionStorage.setItem('userName', userName);
    sessionStorage.setItem('confirmedSocialProfiles', JSON.stringify(confirmedSocialProfiles));
    sessionStorage.setItem('monitoredAssets', JSON.stringify(monitoredAssets));
    if (dashboardCache) sessionStorage.setItem('dashboardCache', JSON.stringify(dashboardCache));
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