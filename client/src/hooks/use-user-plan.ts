import { useState, useEffect } from "react";
import { ClientUser } from "@shared/schema";
import { localStorage_instance } from "@/lib/storage";

export function useUserPlan() {
  const [user, setUser] = useState<ClientUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadedUser = localStorage_instance.initializeUser();
    setUser(loadedUser);
    setLoading(false);
  }, []);

  const upgradeToPremium = () => {
    if (!user) return false;
    
    const updatedUser = { ...user, plan: "premium" as const };
    localStorage_instance.setUser(updatedUser);
    setUser(updatedUser);
    return true;
  };

  const downgradePlan = () => {
    if (!user) return false;
    
    const updatedUser = { ...user, plan: "free" as const };
    localStorage_instance.setUser(updatedUser);
    setUser(updatedUser);
    return true;
  };

  return {
    user,
    loading,
    upgradeToPremium,
    downgradePlan,
    isPremium: user?.plan === "premium",
    isFree: user?.plan === "free",
  };
}
