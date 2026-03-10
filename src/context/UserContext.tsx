"use client";

import { createContext, useState, useContext, ReactNode, useEffect, Dispatch, SetStateAction } from 'react';

export interface ConfirmedSocialProfile {
  platform: string;
  url: string;
}

interface UserContextType {
  userEmail: string;
  setUserEmail: Dispatch<SetStateAction<string>>;
  userName: string;
  setUserName: Dispatch<SetStateAction<string>>;
  confirmedSocialProfiles: ConfirmedSocialProfile[];
  setConfirmedSocialProfiles: Dispatch<SetStateAction<ConfirmedSocialProfile[]>>;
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
    if (storedEmail) setUserEmail(storedEmail);
    if (storedName) setUserName(storedName);
    if (storedProfiles) setConfirmedSocialProfiles(JSON.parse(storedProfiles));
  }, []);

  useEffect(() => {
    if (userEmail) sessionStorage.setItem('userEmail', userEmail);
    if (userName) sessionStorage.setItem('userName', userName);
    sessionStorage.setItem('confirmedSocialProfiles', JSON.stringify(confirmedSocialProfiles));
  }, [userEmail, userName, confirmedSocialProfiles]);

  return (
    <UserContext.Provider value={{ userEmail, setUserEmail, userName, setUserName, confirmedSocialProfiles, setConfirmedSocialProfiles, preferences, interactionHistory }}>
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