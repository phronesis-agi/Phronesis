import { ClientAIChatbot, ClientUser, TrainingDataEntry } from "@shared/schema";

const STORAGE_KEYS = {
  USER: "phronesis_user",
  AI_CHATBOTS: "phronesis_ai_chatbots",
  CHAT_SESSIONS: "phronesis_chat_sessions",
} as const;

export class LocalStorage {
  // User methods
  getUser(): ClientUser | null {
    try {
      const userData = localStorage.getItem(STORAGE_KEYS.USER);
      return userData ? JSON.parse(userData) : null;
    } catch {
      return null;
    }
  }
  
  setUser(user: ClientUser): void {
    localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
  }
  
  // Initialize demo user if none exists
  initializeUser(): ClientUser {
    let user = this.getUser();
    if (!user) {
      user = {
        id: "demo-user-1",
        username: "demo",
        email: "demo@phronesis.ai",
        plan: "free",
        createdAt: new Date().toISOString(),
      };
      this.setUser(user);
    }
    return user;
  }
  
  // AI Chatbot methods
  getAIChatbots(): ClientAIChatbot[] {
    try {
      const chatbotsData = localStorage.getItem(STORAGE_KEYS.AI_CHATBOTS);
      return chatbotsData ? JSON.parse(chatbotsData) : [];
    } catch {
      return [];
    }
  }
  
  setAIChatbots(chatbots: ClientAIChatbot[]): void {
    localStorage.setItem(STORAGE_KEYS.AI_CHATBOTS, JSON.stringify(chatbots));
  }
  
  addAIChatbot(chatbot: Omit<ClientAIChatbot, "id" | "createdAt" | "updatedAt">): ClientAIChatbot {
    const newChatbot: ClientAIChatbot = {
      ...chatbot,
      id: `ai_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    
    const chatbots = this.getAIChatbots();
    chatbots.push(newChatbot);
    this.setAIChatbots(chatbots);
    
    return newChatbot;
  }
  
  updateAIChatbot(id: string, updates: Partial<ClientAIChatbot>): ClientAIChatbot | null {
    const chatbots = this.getAIChatbots();
    const index = chatbots.findIndex(bot => bot.id === id);
    
    if (index === -1) return null;
    
    chatbots[index] = {
      ...chatbots[index],
      ...updates,
      updatedAt: new Date().toISOString(),
    };
    
    this.setAIChatbots(chatbots);
    return chatbots[index];
  }
  
  deleteAIChatbot(id: string): boolean {
    const chatbots = this.getAIChatbots();
    const filteredChatbots = chatbots.filter(bot => bot.id !== id);
    
    if (filteredChatbots.length === chatbots.length) return false;
    
    this.setAIChatbots(filteredChatbots);
    return true;
  }
  
  getAIChatbot(id: string): ClientAIChatbot | null {
    const chatbots = this.getAIChatbots();
    return chatbots.find(bot => bot.id === id) || null;
  }
  
  // Export/Import functionality
  exportAIChatbot(id: string): string | null {
    const chatbot = this.getAIChatbot(id);
    if (!chatbot) return null;
    
    return JSON.stringify(chatbot, null, 2);
  }
  
  importAIChatbot(data: string): ClientAIChatbot | null {
    try {
      const chatbot = JSON.parse(data);
      // Validate required fields
      if (!chatbot.name || !chatbot.description) {
        throw new Error("Invalid chatbot data");
      }
      
      // Remove old ID and create new one
      const { id, ...chatbotData } = chatbot;
      return this.addAIChatbot(chatbotData);
    } catch {
      return null;
    }
  }
  
  // Usage tracking
  canCreateNewAI(): boolean {
    const user = this.getUser();
    const chatbots = this.getAIChatbots();
    
    if (!user) return false;
    
    const limit = user.plan === "premium" ? 25 : 5;
    return chatbots.length < limit;
  }
  
  getUsageStats() {
    const user = this.getUser();
    const chatbots = this.getAIChatbots();
    
    if (!user) {
      return { current: 0, limit: 5, plan: "free" };
    }
    
    const limit = user.plan === "premium" ? 25 : 5;
    return {
      current: chatbots.length,
      limit,
      plan: user.plan,
    };
  }
}

export const localStorage_instance = new LocalStorage();
