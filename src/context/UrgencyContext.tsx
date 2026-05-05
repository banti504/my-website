import { createContext, useContext, useEffect, useState } from "react";

interface UrgencyContextType {
  timeLeft: number;
  formatTime: (time: number) => string;
  isExpired: boolean;
}

const UrgencyContext = createContext<UrgencyContextType | undefined>(undefined);

export const UrgencyProvider = ({ children }: { children: React.ReactNode }) => {
  // 60 minutes session-based timer
  const SESSION_KEY = "digital_dukaan_timer";
  const DEFAULT_TIME = 60 * 60; // 60 minutes in seconds

  const [timeLeft, setTimeLeft] = useState<number>(() => {
    const saved = sessionStorage.getItem(SESSION_KEY);
    if (saved) {
      const parsed = parseInt(saved, 10);
      return isNaN(parsed) ? DEFAULT_TIME : parsed;
    }
    return DEFAULT_TIME;
  });

  useEffect(() => {
    sessionStorage.setItem(SESSION_KEY, timeLeft.toString());
    
    if (timeLeft <= 0) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => Math.max(0, prev - 1));
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft]);

  const formatTime = (time: number) => {
    const minutes = Math.floor(time / 60);
    const seconds = time % 60;
    return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
  };

  return (
    <UrgencyContext.Provider value={{ timeLeft, formatTime, isExpired: timeLeft <= 0 }}>
      {children}
    </UrgencyContext.Provider>
  );
};

export const useUrgency = () => {
  const context = useContext(UrgencyContext);
  if (context === undefined) {
    throw new Error("useUrgency must be used within a UrgencyProvider");
  }
  return context;
};
