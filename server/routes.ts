import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertAIChatbotSchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  // User routes
  app.get("/api/users/:id", async (req, res) => {
    try {
      const user = await storage.getUser(req.params.id);
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }
      res.json(user);
    } catch (error) {
      res.status(500).json({ message: "Internal server error" });
    }
  });

  app.patch("/api/users/:id/plan", async (req, res) => {
    try {
      const { plan } = req.body;
      if (!["free", "premium"].includes(plan)) {
        return res.status(400).json({ message: "Invalid plan type" });
      }
      
      const user = await storage.updateUserPlan(req.params.id, plan);
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }
      res.json(user);
    } catch (error) {
      res.status(500).json({ message: "Internal server error" });
    }
  });

  // AI Chatbot routes
  app.get("/api/ai-chatbots/user/:userId", async (req, res) => {
    try {
      const chatbots = await storage.getAIChatbotsByUser(req.params.userId);
      res.json(chatbots);
    } catch (error) {
      res.status(500).json({ message: "Internal server error" });
    }
  });

  app.get("/api/ai-chatbots/:id", async (req, res) => {
    try {
      const chatbot = await storage.getAIChatbot(req.params.id);
      if (!chatbot) {
        return res.status(404).json({ message: "AI chatbot not found" });
      }
      res.json(chatbot);
    } catch (error) {
      res.status(500).json({ message: "Internal server error" });
    }
  });

  app.post("/api/ai-chatbots", async (req, res) => {
    try {
      const validated = insertAIChatbotSchema.parse(req.body);
      const chatbot = await storage.createAIChatbot(validated);
      res.status(201).json(chatbot);
    } catch (error) {
      if (error instanceof Error) {
        res.status(400).json({ message: error.message });
      } else {
        res.status(500).json({ message: "Internal server error" });
      }
    }
  });

  app.patch("/api/ai-chatbots/:id", async (req, res) => {
    try {
      const chatbot = await storage.updateAIChatbot(req.params.id, req.body);
      if (!chatbot) {
        return res.status(404).json({ message: "AI chatbot not found" });
      }
      res.json(chatbot);
    } catch (error) {
      res.status(500).json({ message: "Internal server error" });
    }
  });

  app.delete("/api/ai-chatbots/:id", async (req, res) => {
    try {
      const success = await storage.deleteAIChatbot(req.params.id);
      if (!success) {
        return res.status(404).json({ message: "AI chatbot not found" });
      }
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ message: "Internal server error" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
