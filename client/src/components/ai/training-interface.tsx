import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ClientAIChatbot, TrainingDataEntry } from "@shared/schema";
import { 
  Play, 
  Pause, 
  BarChart3, 
  Brain, 
  Plus, 
  Trash2, 
  Save,
  TrendingUp,
  Target,
  Clock
} from "lucide-react";
import { createAIEngine } from "@/lib/ai-engine";
import { useToast } from "@/hooks/use-toast";

interface TrainingInterfaceProps {
  chatbot: ClientAIChatbot;
  onUpdateChatbot: (id: string, updates: Partial<ClientAIChatbot>) => void;
  isTraining?: boolean;
  onStartTraining?: (chatbot: ClientAIChatbot) => void;
}

export default function TrainingInterface({ 
  chatbot, 
  onUpdateChatbot, 
  isTraining = false,
  onStartTraining 
}: TrainingInterfaceProps) {
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState<"progress" | "data" | "suggestions">("progress");
  const [newTrainingEntry, setNewTrainingEntry] = useState<TrainingDataEntry>({
    input: "",
    output: "",
    keywords: []
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active": return "bg-green-500";
      case "training": return "bg-yellow-500";
      case "draft": return "bg-gray-500";
      default: return "bg-gray-500";
    }
  };

  const getTrainingSuggestions = () => {
    const aiEngine = createAIEngine(chatbot);
    return aiEngine.getTrainingSuggestions();
  };

  const handleAddTrainingData = () => {
    if (!newTrainingEntry.input.trim() || !newTrainingEntry.output.trim()) {
      toast({
        title: "Validation Error",
        description: "Please fill in both input and output fields.",
        variant: "destructive",
      });
      return;
    }

    const updatedTrainingData = [...chatbot.trainingData, newTrainingEntry];
    onUpdateChatbot(chatbot.id, { 
      trainingData: updatedTrainingData,
      trainingProgress: Math.min(chatbot.trainingProgress + 5, 100)
    });

    setNewTrainingEntry({ input: "", output: "", keywords: [] });
    
    toast({
      title: "Training Data Added",
      description: "New training example has been added successfully.",
    });
  };

  const handleRemoveTrainingData = (index: number) => {
    const updatedTrainingData = chatbot.trainingData.filter((_, i) => i !== index);
    onUpdateChatbot(chatbot.id, { 
      trainingData: updatedTrainingData,
      trainingProgress: Math.max(chatbot.trainingProgress - 5, 0)
    });
    
    toast({
      title: "Training Data Removed",
      description: "Training example has been removed.",
    });
  };

  const trainingStats = {
    totalExamples: chatbot.trainingData.length,
    completedTraining: chatbot.trainingProgress,
    estimatedAccuracy: Math.min(chatbot.trainingProgress + Math.random() * 10, 100),
    lastTrainedDate: chatbot.lastTrained ? new Date(chatbot.lastTrained) : null,
  };

  const suggestions = getTrainingSuggestions();

  return (
    <div className="space-y-6">
      {/* Training Header */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                <Brain className="w-6 h-6 text-white" />
              </div>
              <div>
                <CardTitle className="text-xl">{chatbot.name}</CardTitle>
                <p className="text-sm text-slate-600">{chatbot.description}</p>
              </div>
            </div>
            <Badge className={`${getStatusColor(chatbot.status)} text-white`}>
              {chatbot.status}
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="flex items-center space-x-2">
              <Target className="w-5 h-5 text-blue-500" />
              <div>
                <p className="text-sm text-slate-600">Examples</p>
                <p className="text-lg font-bold">{trainingStats.totalExamples}</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-2">
              <TrendingUp className="w-5 h-5 text-green-500" />
              <div>
                <p className="text-sm text-slate-600">Progress</p>
                <p className="text-lg font-bold">{trainingStats.completedTraining}%</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-2">
              <BarChart3 className="w-5 h-5 text-purple-500" />
              <div>
                <p className="text-sm text-slate-600">Accuracy</p>
                <p className="text-lg font-bold">{Math.round(trainingStats.estimatedAccuracy)}%</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-2">
              <Clock className="w-5 h-5 text-orange-500" />
              <div>
                <p className="text-sm text-slate-600">Last Trained</p>
                <p className="text-sm font-medium">
                  {trainingStats.lastTrainedDate 
                    ? trainingStats.lastTrainedDate.toLocaleDateString()
                    : "Never"
                  }
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Training Controls */}
      <Card>
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div className="flex-1 mr-6">
              <div className="flex justify-between text-sm mb-2">
                <span className="text-slate-600">Training Progress</span>
                <span className="font-medium text-slate-700">{chatbot.trainingProgress}%</span>
              </div>
              <Progress value={chatbot.trainingProgress} className="h-3" />
            </div>
            
            <Button
              onClick={() => onStartTraining?.(chatbot)}
              disabled={isTraining || chatbot.status === "training" || chatbot.trainingData.length === 0}
              className="flex items-center space-x-2"
            >
              {isTraining ? (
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
          
          {chatbot.trainingData.length === 0 && (
            <p className="text-sm text-amber-600 mt-2">
              Add training examples below to start training your AI.
            </p>
          )}
        </CardContent>
      </Card>

      {/* Training Tabs */}
      <Card>
        <CardHeader>
          <div className="flex space-x-4 border-b border-slate-200">
            {[
              { id: "progress", label: "Progress", icon: TrendingUp },
              { id: "data", label: "Training Data", icon: Brain },
              { id: "suggestions", label: "Suggestions", icon: Target },
            ].map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`flex items-center space-x-2 px-4 py-2 border-b-2 transition-colors ${
                    activeTab === tab.id
                      ? "border-primary text-primary"
                      : "border-transparent text-slate-600 hover:text-slate-900"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </CardHeader>
        
        <CardContent className="p-6">
          {activeTab === "progress" && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-medium text-slate-900 mb-3">Training Metrics</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-sm text-slate-600">Completion Rate</span>
                      <span className="text-sm font-medium">{chatbot.trainingProgress}%</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-slate-600">Training Examples</span>
                      <span className="text-sm font-medium">{chatbot.trainingData.length}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-slate-600">Status</span>
                      <span className="text-sm font-medium capitalize">{chatbot.status}</span>
                    </div>
                  </div>
                </div>
                
                <div>
                  <h4 className="font-medium text-slate-900 mb-3">Performance Indicators</h4>
                  <div className="space-y-3">
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-slate-600">Response Accuracy</span>
                        <span className="font-medium">{Math.round(trainingStats.estimatedAccuracy)}%</span>
                      </div>
                      <Progress value={trainingStats.estimatedAccuracy} className="h-2" />
                    </div>
                    
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-slate-600">Knowledge Coverage</span>
                        <span className="font-medium">{Math.min(chatbot.trainingData.length * 5, 100)}%</span>
                      </div>
                      <Progress value={Math.min(chatbot.trainingData.length * 5, 100)} className="h-2" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === "data" && (
            <div className="space-y-4">
              {/* Add New Training Data */}
              <Card className="border-2 border-dashed border-slate-300">
                <CardContent className="p-4">
                  <h4 className="font-medium text-slate-900 mb-3">Add New Training Example</h4>
                  <div className="space-y-3">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <div>
                        <Label>User Input</Label>
                        <Input
                          placeholder="What the user might say..."
                          value={newTrainingEntry.input}
                          onChange={(e) => setNewTrainingEntry(prev => ({ ...prev, input: e.target.value }))}
                        />
                      </div>
                      <div>
                        <Label>AI Response</Label>
                        <Input
                          placeholder="How the AI should respond..."
                          value={newTrainingEntry.output}
                          onChange={(e) => setNewTrainingEntry(prev => ({ ...prev, output: e.target.value }))}
                        />
                      </div>
                    </div>
                    
                    <div>
                      <Label>Keywords (optional)</Label>
                      <Input
                        placeholder="comma, separated, keywords"
                        value={newTrainingEntry.keywords?.join(", ") || ""}
                        onChange={(e) => setNewTrainingEntry(prev => ({ 
                          ...prev, 
                          keywords: e.target.value.split(",").map(k => k.trim()).filter(k => k) 
                        }))}
                      />
                    </div>
                    
                    <Button onClick={handleAddTrainingData} className="w-full">
                      <Plus className="w-4 h-4 mr-2" />
                      Add Training Example
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Existing Training Data */}
              <div className="space-y-3">
                <h4 className="font-medium text-slate-900">Existing Training Examples ({chatbot.trainingData.length})</h4>
                {chatbot.trainingData.length === 0 ? (
                  <p className="text-sm text-slate-500">No training examples yet. Add some above to get started.</p>
                ) : (
                  chatbot.trainingData.map((entry, index) => (
                    <Card key={index} className="border border-slate-200">
                      <CardContent className="p-4">
                        <div className="flex items-start justify-between">
                          <div className="flex-1 space-y-2">
                            <div>
                              <span className="text-sm font-medium text-slate-700">Input:</span>
                              <p className="text-sm text-slate-900">{entry.input}</p>
                            </div>
                            <div>
                              <span className="text-sm font-medium text-slate-700">Response:</span>
                              <p className="text-sm text-slate-900">{entry.output}</p>
                            </div>
                            {entry.keywords && entry.keywords.length > 0 && (
                              <div>
                                <span className="text-sm font-medium text-slate-700">Keywords:</span>
                                <p className="text-sm text-slate-600">{entry.keywords.join(", ")}</p>
                              </div>
                            )}
                          </div>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleRemoveTrainingData(index)}
                            className="text-red-500 hover:text-red-700 ml-2"
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))
                )}
              </div>
            </div>
          )}

          {activeTab === "suggestions" && (
            <div className="space-y-4">
              <h4 className="font-medium text-slate-900">Training Suggestions</h4>
              <div className="space-y-3">
                {suggestions.map((suggestion, index) => (
                  <Card key={index} className="border-l-4 border-l-blue-500 bg-blue-50">
                    <CardContent className="p-4">
                      <p className="text-sm text-slate-700">{suggestion}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
              
              <Card className="bg-slate-50">
                <CardContent className="p-4">
                  <h5 className="font-medium text-slate-900 mb-2">Best Practices</h5>
                  <ul className="text-sm text-slate-600 space-y-1">
                    <li>• Provide diverse examples covering different conversation scenarios</li>
                    <li>• Include edge cases and error handling responses</li>
                    <li>• Keep responses consistent with your AI's personality</li>
                    <li>• Test your AI regularly and refine based on performance</li>
                    <li>• Add keywords to help with pattern matching</li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
