import { ClientAIChatbot, TrainingDataEntry, ChatMessage } from "@shared/schema";

export class AIEngine {
  private chatbot: ClientAIChatbot;
  
  constructor(chatbot: ClientAIChatbot) {
    this.chatbot = chatbot;
  }
  
  // Simple pattern matching for responses
  generateResponse(input: string): string {
    const normalizedInput = input.toLowerCase().trim();
    
    // First check for exact matches in training data
    for (const entry of this.chatbot.trainingData) {
      if (entry.input.toLowerCase() === normalizedInput) {
        return entry.output;
      }
    }
    
    // Then check for partial matches using keywords
    const inputWords = normalizedInput.split(/\s+/);
    let bestMatch = { score: 0, response: "" };
    
    for (const entry of this.chatbot.trainingData) {
      const entryWords = entry.input.toLowerCase().split(/\s+/);
      const keywords = entry.keywords || entryWords;
      
      let score = 0;
      for (const word of inputWords) {
        if (keywords.includes(word) || entryWords.includes(word)) {
          score += 1;
        }
      }
      
      if (score > bestMatch.score && score > 0) {
        bestMatch = { score, response: entry.output };
      }
    }
    
    if (bestMatch.score > 0) {
      return bestMatch.response;
    }
    
    // Fallback responses based on personality
    return this.getFallbackResponse(normalizedInput);
  }
  
  private getFallbackResponse(input: string): string {
    const personality = this.chatbot.personality?.toLowerCase() || "helpful";
    
    // Simple sentiment analysis
    const greetings = ["hello", "hi", "hey", "greetings"];
    const questions = ["what", "how", "why", "when", "where", "who"];
    const thanks = ["thank", "thanks", "appreciate"];
    
    if (greetings.some(greeting => input.includes(greeting))) {
      return this.getPersonalityGreeting(personality);
    }
    
    if (thanks.some(thank => input.includes(thank))) {
      return this.getPersonalityThanks(personality);
    }
    
    if (questions.some(question => input.includes(question))) {
      return this.getPersonalityQuestion(personality);
    }
    
    return this.getPersonalityDefault(personality);
  }
  
  private getPersonalityGreeting(personality: string): string {
    const greetings = {
      helpful: "Hello! I'm here to help you. How can I assist you today?",
      friendly: "Hi there! Great to see you! What can I do for you?",
      professional: "Good day. How may I be of service to you?",
      casual: "Hey! What's up? How can I help?",
      enthusiastic: "Hello! I'm excited to help you today! What can I do for you?",
    };
    
    return greetings[personality as keyof typeof greetings] || greetings.helpful;
  }
  
  private getPersonalityThanks(personality: string): string {
    const thanks = {
      helpful: "You're welcome! I'm glad I could help.",
      friendly: "No problem at all! Happy to help a friend!",
      professional: "You're most welcome. It was my pleasure to assist.",
      casual: "No worries! Glad I could help out!",
      enthusiastic: "You're so welcome! I love being helpful!",
    };
    
    return thanks[personality as keyof typeof thanks] || thanks.helpful;
  }
  
  private getPersonalityQuestion(personality: string): string {
    const questions = {
      helpful: "That's a great question! I'd be happy to help you find the answer.",
      friendly: "Hmm, that's interesting! Let me think about that for you.",
      professional: "I understand your inquiry. Let me provide you with the information you need.",
      casual: "Good question! Let me see what I can tell you about that.",
      enthusiastic: "Ooh, I love questions! Let me help you figure that out!",
    };
    
    return questions[personality as keyof typeof questions] || questions.helpful;
  }
  
  private getPersonalityDefault(personality: string): string {
    const defaults = {
      helpful: "I'm not sure I understand exactly what you're looking for, but I'm here to help. Could you provide more details?",
      friendly: "I'm not quite getting what you mean, but I'd love to help! Can you tell me more?",
      professional: "I apologize, but I don't have enough information to provide an accurate response. Could you please clarify your request?",
      casual: "Hmm, I'm not quite following. Can you give me a bit more to work with?",
      enthusiastic: "I'm not sure I got that, but I'm excited to help once I understand what you need!",
    };
    
    return defaults[personality as keyof typeof defaults] || defaults.helpful;
  }
  
  // Training simulation
  async trainOnData(trainingData: TrainingDataEntry[]): Promise<number> {
    // Simulate training progress
    let progress = 0;
    const totalSteps = 10;
    
    for (let i = 0; i < totalSteps; i++) {
      await new Promise(resolve => setTimeout(resolve, 100));
      progress = Math.round(((i + 1) / totalSteps) * 100);
    }
    
    // Update chatbot with new training data
    this.chatbot.trainingData = [...this.chatbot.trainingData, ...trainingData];
    this.chatbot.trainingProgress = progress;
    this.chatbot.status = "active";
    this.chatbot.lastTrained = new Date().toISOString();
    
    return progress;
  }
  
  // Get training suggestions based on conversation gaps
  getTrainingSuggestions(): string[] {
    const suggestions = [
      "Add more greeting variations to make conversations feel natural",
      "Include FAQ responses for common customer questions",
      "Train on edge cases where users might be confused",
      "Add personality-specific responses to match your brand voice",
      "Include error handling for when the AI doesn't understand",
    ];
    
    // Return random suggestions based on current training data
    const numSuggestions = Math.min(3, suggestions.length);
    return suggestions.slice(0, numSuggestions);
  }
}

export function createAIEngine(chatbot: ClientAIChatbot): AIEngine {
  return new AIEngine(chatbot);
}
