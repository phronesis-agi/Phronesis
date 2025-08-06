import { useState, useEffect } from "react";
import { ClientAIChatbot } from "@shared/schema";
import { localStorage_instance } from "@/lib/storage";

export function useAIStorage() {
  const [chatbots, setChatbots] = useState<ClientAIChatbot[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Initialize user and load chatbots
    localStorage_instance.initializeUser();
    const loadedChatbots = localStorage_instance.getAIChatbots();
    setChatbots(loadedChatbots);
    setLoading(false);
  }, []);

  const addChatbot = (chatbot: Omit<ClientAIChatbot, "id" | "createdAt" | "updatedAt">) => {
    const newChatbot = localStorage_instance.addAIChatbot(chatbot);
    setChatbots(prev => [...prev, newChatbot]);
    return newChatbot;
  };

  const updateChatbot = (id: string, updates: Partial<ClientAIChatbot>) => {
    const updatedChatbot = localStorage_instance.updateAIChatbot(id, updates);
    if (updatedChatbot) {
      setChatbots(prev => prev.map(bot => bot.id === id ? updatedChatbot : bot));
    }
    return updatedChatbot;
  };

  const deleteChatbot = (id: string) => {
    const success = localStorage_instance.deleteAIChatbot(id);
    if (success) {
      setChatbots(prev => prev.filter(bot => bot.id !== id));
    }
    return success;
  };

  const getChatbot = (id: string) => {
    return chatbots.find(bot => bot.id === id) || null;
  };

  const canCreateNew = () => {
    return localStorage_instance.canCreateNewAI();
  };

  const getUsageStats = () => {
    return localStorage_instance.getUsageStats();
  };

  return {
    chatbots,
    loading,
    addChatbot,
    updateChatbot,
    deleteChatbot,
    getChatbot,
    canCreateNew,
    getUsageStats,
  };
}
