import { type User, type InsertUser, type AIChatbot, type InsertAIChatbot } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // User methods
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  updateUserPlan(id: string, plan: "free" | "premium"): Promise<User | undefined>;
  
  // AI Chatbot methods
  getAIChatbot(id: string): Promise<AIChatbot | undefined>;
  getAIChatbotsByUser(userId: string): Promise<AIChatbot[]>;
  createAIChatbot(chatbot: InsertAIChatbot): Promise<AIChatbot>;
  updateAIChatbot(id: string, updates: Partial<AIChatbot>): Promise<AIChatbot | undefined>;
  deleteAIChatbot(id: string): Promise<boolean>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private aiChatbots: Map<string, AIChatbot>;

  constructor() {
    this.users = new Map();
    this.aiChatbots = new Map();
    
    // Create a demo user
    const demoUser: User = {
      id: "demo-user-1",
      username: "demo",
      email: "demo@phronesis.ai",
      plan: "free",
      createdAt: new Date(),
    };
    this.users.set(demoUser.id, demoUser);
  }

  // User methods
  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { 
      ...insertUser, 
      id,
      createdAt: new Date(),
    };
    this.users.set(id, user);
    return user;
  }

  async updateUserPlan(id: string, plan: "free" | "premium"): Promise<User | undefined> {
    const user = this.users.get(id);
    if (!user) return undefined;
    
    const updatedUser = { ...user, plan };
    this.users.set(id, updatedUser);
    return updatedUser;
  }

  // AI Chatbot methods
  async getAIChatbot(id: string): Promise<AIChatbot | undefined> {
    return this.aiChatbots.get(id);
  }

  async getAIChatbotsByUser(userId: string): Promise<AIChatbot[]> {
    return Array.from(this.aiChatbots.values()).filter(
      (chatbot) => chatbot.userId === userId,
    );
  }

  async createAIChatbot(insertChatbot: InsertAIChatbot): Promise<AIChatbot> {
    const id = randomUUID();
    const now = new Date();
    const chatbot: AIChatbot = {
      ...insertChatbot,
      id,
      trainingData: insertChatbot.trainingData || [],
      responses: insertChatbot.responses || {},
      trainingProgress: insertChatbot.trainingProgress || 0,
      status: insertChatbot.status || "draft",
      lastTrained: insertChatbot.lastTrained || null,
      createdAt: now,
      updatedAt: now,
    };
    this.aiChatbots.set(id, chatbot);
    return chatbot;
  }

  async updateAIChatbot(id: string, updates: Partial<AIChatbot>): Promise<AIChatbot | undefined> {
    const chatbot = this.aiChatbots.get(id);
    if (!chatbot) return undefined;

    const updatedChatbot = {
      ...chatbot,
      ...updates,
      updatedAt: new Date(),
    };
    this.aiChatbots.set(id, updatedChatbot);
    return updatedChatbot;
  }

  async deleteAIChatbot(id: string): Promise<boolean> {
    return this.aiChatbots.delete(id);
  }
}

export const storage = new MemStorage();
