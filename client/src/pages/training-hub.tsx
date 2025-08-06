import { useState } from "react";
import TopNav from "@/components/layout/top-nav";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { useAIStorage } from "@/hooks/use-ai-storage";
import { ClientAIChatbot } from "@shared/schema";
import { GraduationCap, Play, Pause, BarChart3, Brain, Target, TrendingUp } from "lucide-react";
import { createAIEngine } from "@/lib/ai-engine";
import { useToast } from "@/hooks/use-toast";

export default function TrainingHub() {
  const { chatbots, updateChatbot } = useAIStorage();
  const { toast } = useToast();
  const [trainingAI, setTrainingAI] = useState<string | null>(null);

  const handleStartTraining = async (chatbot: ClientAIChatbot) => {
    if (chatbot.trainingData.length === 0) {
      toast({
        title: "No Training Data",
        description: "Please add training examples to this AI before starting training.",
        variant: "destructive",
      });
      return;
    }

    setTrainingAI(chatbot.id);
    
    // Update status to training
    updateChatbot(chatbot.id, { status: "training", trainingProgress: 0 });

    try {
      const aiEngine = createAIEngine(chatbot);
      
      // Simulate training progress
      for (let progress = 0; progress <= 100; progress += 10) {
        await new Promise(resolve => setTimeout(resolve, 200));
        updateChatbot(chatbot.id, { trainingProgress: progress });
      }

      // Complete training
      updateChatbot(chatbot.id, {
        status: "active",
        trainingProgress: 100,
        lastTrained: new Date().toISOString(),
      });

      toast({
        title: "Training Complete",
        description: `${chatbot.name} has been successfully trained.`,
      });
    } catch (error) {
      toast({
        title: "Training Failed",
        description: "An error occurred during training. Please try again.",
        variant: "destructive",
      });
      
      updateChatbot(chatbot.id, { status: "draft" });
    } finally {
      setTrainingAI(null);
    }
  };

  const getTrainingSuggestions = (chatbot: ClientAIChatbot) => {
    const aiEngine = createAIEngine(chatbot);
    return aiEngine.getTrainingSuggestions();
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active": return "bg-green-500";
      case "training": return "bg-yellow-500";
      case "draft": return "bg-gray-500";
      default: return "bg-gray-500";
    }
  };

  const trainingStats = {
    totalAIs: chatbots.length,
    activeAIs: chatbots.filter(ai => ai.status === "active").length,
    trainingAIs: chatbots.filter(ai => ai.status === "training").length,
    avgProgress: chatbots.length > 0 
      ? Math.round(chatbots.reduce((sum, ai) => sum + ai.trainingProgress, 0) / chatbots.length)
      : 0,
  };

  return (
    <>
      <TopNav 
        title="Training Hub" 
        subtitle="Train and optimize your AI chatbots"
      />
      
      <div className="flex-1 p-4 lg:p-8">
        <div className="max-w-6xl mx-auto space-y-8">
          {/* Training Overview */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center space-x-2">
                  <Brain className="w-8 h-8 text-primary" />
                  <div>
                    <p className="text-sm text-slate-600">Total AIs</p>
                    <p className="text-2xl font-bold">{trainingStats.totalAIs}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center space-x-2">
                  <Target className="w-8 h-8 text-green-500" />
                  <div>
                    <p className="text-sm text-slate-600">Active</p>
                    <p className="text-2xl font-bold">{trainingStats.activeAIs}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center space-x-2">
                  <GraduationCap className="w-8 h-8 text-yellow-500" />
                  <div>
                    <p className="text-sm text-slate-600">Training</p>
                    <p className="text-2xl font-bold">{trainingStats.trainingAIs}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center space-x-2">
                  <TrendingUp className="w-8 h-8 text-blue-500" />
                  <div>
                    <p className="text-sm text-slate-600">Avg Progress</p>
                    <p className="text-2xl font-bold">{trainingStats.avgProgress}%</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* AI Training List */}
          {chatbots.length === 0 ? (
            <Card>
              <CardContent className="p-12 text-center">
                <GraduationCap className="w-16 h-16 text-slate-300 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-slate-900 mb-2">No AIs to Train</h3>
                <p className="text-slate-600 mb-4">Create your first AI chatbot to start training.</p>
                <Button onClick={() => window.location.href = "/create"}>
                  Create AI
                </Button>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-6">
              {chatbots.map((chatbot) => {
                const isCurrentlyTraining = trainingAI === chatbot.id;
                const suggestions = getTrainingSuggestions(chatbot);
                
                return (
                  <Card key={chatbot.id}>
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                            <Brain className="w-5 h-5 text-white" />
                          </div>
                          <div>
                            <CardTitle className="text-lg">{chatbot.name}</CardTitle>
                            <p className="text-sm text-slate-600">{chatbot.description}</p>
                          </div>
                        </div>
                        <Badge className={`${getStatusColor(chatbot.status)} text-white`}>
                          {chatbot.status}
                        </Badge>
                      </div>
                    </CardHeader>
                    
                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div>
                          <p className="text-sm text-slate-600 mb-1">Training Progress</p>
                          <div className="flex items-center space-x-2">
                            <Progress value={chatbot.trainingProgress} className="flex-1" />
                            <span className="text-sm font-medium">{chatbot.trainingProgress}%</span>
                          </div>
                        </div>
                        
                        <div>
                          <p className="text-sm text-slate-600 mb-1">Training Examples</p>
                          <p className="text-lg font-semibold">{chatbot.trainingData.length}</p>
                        </div>
                        
                        <div>
                          <p className="text-sm text-slate-600 mb-1">Last Trained</p>
                          <p className="text-sm">
                            {chatbot.lastTrained 
                              ? new Date(chatbot.lastTrained).toLocaleDateString()
                              : "Never"
                            }
                          </p>
                        </div>
                      </div>

                      {suggestions.length > 0 && (
                        <div>
                          <p className="text-sm font-medium text-slate-700 mb-2">Training Suggestions</p>
                          <div className="space-y-1">
                            {suggestions.map((suggestion, index) => (
                              <p key={index} className="text-sm text-slate-600">• {suggestion}</p>
                            ))}
                          </div>
                        </div>
                      )}

                      <div className="flex items-center justify-between pt-4 border-t border-slate-200">
                        <div className="flex items-center space-x-2">
                          <Button
                            onClick={() => handleStartTraining(chatbot)}
                            disabled={isCurrentlyTraining || chatbot.status === "training"}
                            className="flex items-center space-x-2"
                          >
                            {isCurrentlyTraining ? (
                              <>
                                <Pause className="w-4 h-4" />
                                <span>Training...</span>
                              </>
                            ) : (
                              <>
                                <Play className="w-4 h-4" />
                                <span>Start Training</span>
                              </>
                            )}
                          </Button>
                        </div>
                        
                        <Button variant="outline" size="sm">
                          <BarChart3 className="w-4 h-4 mr-2" />
                          View Analytics
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </>
  );
}
