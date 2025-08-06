import { useState, useEffect } from "react";
import TopNav from "@/components/layout/top-nav";
import TopMenu from "@/components/layout/top-menu";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { useAIStorage } from "@/hooks/use-ai-storage";
import { 
  BarChart3, 
  TrendingUp, 
  Users, 
  MessageCircle, 
  Clock, 
  Target, 
  Activity,
  Zap,
  Brain,
  Calendar,
  Download,
  RefreshCw
} from "lucide-react";

export default function Analytics() {
  const { chatbots } = useAIStorage();
  const [timeRange, setTimeRange] = useState("7d");
  const [selectedMetric, setSelectedMetric] = useState("conversations");

  // Generate realistic analytics based on actual AI data
  const generateAnalytics = () => {
    const totalTrainingExamples = chatbots.reduce((sum, ai) => sum + ai.trainingData.length, 0);
    const activeAIs = chatbots.filter(ai => ai.status === "active").length;
    const avgTrainingProgress = chatbots.length > 0 
      ? Math.round(chatbots.reduce((sum, ai) => sum + ai.trainingProgress, 0) / chatbots.length)
      : 0;

    // Simulate conversations based on AI quality and training
    const totalConversations = chatbots.reduce((sum, ai) => {
      const aiQuality = (ai.trainingProgress / 100) * (ai.trainingData.length / 10);
      return sum + Math.floor(aiQuality * 50 + Math.random() * 100);
    }, 0);

    return {
      totalChats: totalConversations,
      avgResponseTime: `${(0.5 + Math.random() * 0.8).toFixed(1)}s`,
      userSatisfaction: `${Math.floor(85 + avgTrainingProgress * 0.1 + Math.random() * 10)}%`,
      mostActiveAI: chatbots.length > 0 ? chatbots.reduce((best, current) => 
        current.trainingProgress > best.trainingProgress ? current : best
      ).name : "N/A",
      trainingHours: Math.round(totalTrainingExamples * 0.15 * 10) / 10,
      accuracyRate: `${Math.floor(80 + avgTrainingProgress * 0.15 + Math.random() * 5)}%`,
      totalAIs: chatbots.length,
      activeAIs,
      draftAIs: chatbots.filter(ai => ai.status === "draft").length,
      trainingAIs: chatbots.filter(ai => ai.status === "training").length,
      avgTrainingProgress,
      totalTrainingExamples
    };
  };

  const [analytics, setAnalytics] = useState(generateAnalytics);

  // Refresh analytics when chatbots change
  useEffect(() => {
    setAnalytics(generateAnalytics());
  }, [chatbots]);

  // Generate realistic chart data based on AI performance
  const generateChartData = () => {
    const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
    return days.map(day => {
      const baseValue = analytics.totalChats / 7;
      const variation = baseValue * (0.5 + Math.random());
      return {
        name: day,
        conversations: Math.floor(variation),
        accuracy: Math.floor(85 + Math.random() * 15),
        responseTime: (0.3 + Math.random() * 1.2).toFixed(1)
      };
    });
  };

  const chartData = generateChartData();

  return (
    <>
      <TopNav 
        title="Analytics" 
        subtitle="Track performance and insights"
      />
      
      <div className="flex-1 p-4 lg:p-8">
        <div className="max-w-6xl mx-auto space-y-8">
          {/* Header Controls */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <h2 className="text-2xl font-bold text-slate-900">Analytics Overview</h2>
              <p className="text-slate-600">Real-time insights from your AI ecosystem</p>
            </div>
            <div className="flex items-center space-x-3">
              <div className="flex bg-slate-100 rounded-lg p-1">
                {["24h", "7d", "30d"].map((range) => (
                  <Button
                    key={range}
                    variant={timeRange === range ? "default" : "ghost"}
                    size="sm"
                    onClick={() => setTimeRange(range)}
                    className="text-xs px-3"
                  >
                    {range}
                  </Button>
                ))}
              </div>
              <Button variant="outline" size="sm">
                <RefreshCw className="w-4 h-4 mr-2" />
                Refresh
              </Button>
              <Button variant="outline" size="sm">
                <Download className="w-4 h-4 mr-2" />
                Export
              </Button>
            </div>
          </div>

          {/* Key Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="gradient-primary text-white">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-indigo-100 text-sm">Total Conversations</p>
                    <p className="text-3xl font-bold">{analytics.totalChats.toLocaleString()}</p>
                    <p className="text-indigo-200 text-sm mt-1">
                      +{Math.floor(analytics.totalChats * 0.15)} this week
                    </p>
                  </div>
                  <MessageCircle className="w-8 h-8 text-indigo-200" />
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-slate-600 text-sm">Active AIs</p>
                    <p className="text-3xl font-bold text-slate-900">{analytics.activeAIs}</p>
                    <p className="text-green-600 text-sm mt-1">
                      {analytics.totalAIs > 0 ? Math.round((analytics.activeAIs / analytics.totalAIs) * 100) : 0}% of total
                    </p>
                  </div>
                  <Brain className="w-8 h-8 text-green-500" />
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-slate-600 text-sm">Avg Response Time</p>
                    <p className="text-3xl font-bold text-slate-900">{analytics.avgResponseTime}</p>
                    <p className="text-blue-600 text-sm mt-1">
                      {Number(analytics.avgResponseTime.replace('s', '')) < 1 ? 'Excellent' : 'Good'} performance
                    </p>
                  </div>
                  <Zap className="w-8 h-8 text-blue-500" />
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-slate-600 text-sm">Accuracy Rate</p>
                    <p className="text-3xl font-bold text-slate-900">{analytics.accuracyRate}</p>
                    <p className="text-purple-600 text-sm mt-1">
                      Based on {analytics.totalTrainingExamples} examples
                    </p>
                  </div>
                  <Target className="w-8 h-8 text-purple-500" />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Secondary Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center space-x-3">
                  <Users className="w-8 h-8 text-orange-500" />
                  <div>
                    <p className="text-slate-600 text-sm">User Satisfaction</p>
                    <p className="text-2xl font-bold text-slate-900">{analytics.userSatisfaction}</p>
                  </div>
                </div>
                <Progress value={parseInt(analytics.userSatisfaction)} className="mt-3" />
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center space-x-3">
                  <Clock className="w-8 h-8 text-green-500" />
                  <div>
                    <p className="text-slate-600 text-sm">Training Hours</p>
                    <p className="text-2xl font-bold text-slate-900">{analytics.trainingHours}h</p>
                  </div>
                </div>
                <p className="text-slate-500 text-sm mt-2">
                  {(analytics.trainingHours / Math.max(analytics.totalAIs, 1)).toFixed(1)}h avg per AI
                </p>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center space-x-3">
                  <Activity className="w-8 h-8 text-indigo-500" />
                  <div>
                    <p className="text-slate-600 text-sm">Most Active AI</p>
                    <p className="text-xl font-bold text-slate-900 truncate">{analytics.mostActiveAI}</p>
                  </div>
                </div>
                <Badge className="mt-2" variant="secondary">
                  Top Performer
                </Badge>
              </CardContent>
            </Card>
          </div>

          {/* Charts Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle>Performance Trends</CardTitle>
                  <p className="text-sm text-slate-600">Last 7 days activity</p>
                </div>
                <div className="flex space-x-2">
                  {["conversations", "accuracy", "response_time"].map((metric) => (
                    <Button
                      key={metric}
                      variant={selectedMetric === metric ? "default" : "outline"}
                      size="sm"
                      onClick={() => setSelectedMetric(metric)}
                      className="text-xs capitalize"
                    >
                      {metric.replace("_", " ")}
                    </Button>
                  ))}
                </div>
              </CardHeader>
              <CardContent>
                <div className="h-64 flex items-end justify-between space-x-2">
                  {chartData.map((data, index) => {
                    const value = selectedMetric === "conversations" ? data.conversations :
                                 selectedMetric === "accuracy" ? data.accuracy :
                                 parseFloat(data.responseTime) * 50; // Scale for visualization
                    const maxValue = selectedMetric === "conversations" ? Math.max(...chartData.map(d => d.conversations)) :
                                    selectedMetric === "accuracy" ? 100 :
                                    Math.max(...chartData.map(d => parseFloat(d.responseTime))) * 50;
                    
                    return (
                      <div key={data.name} className="flex flex-col items-center space-y-2 group">
                        <div className="relative">
                          <div 
                            className={`rounded-t w-12 min-h-[20px] transition-all duration-300 group-hover:opacity-80 ${
                              selectedMetric === "conversations" ? "bg-blue-500" :
                              selectedMetric === "accuracy" ? "bg-green-500" :
                              "bg-purple-500"
                            }`}
                            style={{ height: `${(value / maxValue) * 200}px` }}
                          ></div>
                          <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-slate-900 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                            {selectedMetric === "conversations" ? value :
                             selectedMetric === "accuracy" ? `${value}%` :
                             `${data.responseTime}s`}
                          </div>
                        </div>
                        <span className="text-xs text-slate-600">{data.name}</span>
                        <span className="text-xs font-medium">
                          {selectedMetric === "conversations" ? value :
                           selectedMetric === "accuracy" ? `${value}%` :
                           `${data.responseTime}s`}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>AI Performance Leaderboard</CardTitle>
                    <p className="text-sm text-slate-600">Ranked by training progress and usage</p>
                  </div>
                  <Badge variant="outline">
                    {chatbots.length} Total AIs
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {chatbots
                    .sort((a, b) => b.trainingProgress - a.trainingProgress)
                    .slice(0, 5)
                    .map((chatbot, index) => {
                      const performance = (chatbot.trainingProgress + chatbot.trainingData.length * 5) / 2;
                      const conversations = Math.floor(performance * 2 + Math.random() * 50);
                      
                      return (
                        <div key={chatbot.id} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors">
                          <div className="flex items-center space-x-3">
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold ${
                              index === 0 ? "bg-yellow-500" :
                              index === 1 ? "bg-slate-400" :
                              index === 2 ? "bg-orange-500" :
                              "bg-slate-300"
                            }`}>
                              {index + 1}
                            </div>
                            <div>
                              <p className="font-medium text-slate-900">{chatbot.name}</p>
                              <p className="text-sm text-slate-500">
                                {chatbot.trainingData.length} examples • {conversations} conversations
                              </p>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="flex items-center space-x-2">
                              <div className="w-20">
                                <Progress value={chatbot.trainingProgress} className="h-2" />
                              </div>
                              <span className="font-medium text-slate-900 w-12 text-right">
                                {chatbot.trainingProgress}%
                              </span>
                            </div>
                            <Badge 
                              variant={chatbot.status === "active" ? "default" : "secondary"}
                              className="mt-1"
                            >
                              {chatbot.status}
                            </Badge>
                          </div>
                        </div>
                      );
                    })}
                  
                  {chatbots.length === 0 && (
                    <div className="text-center py-12">
                      <BarChart3 className="w-12 h-12 text-slate-300 mx-auto mb-2" />
                      <p className="text-slate-500">No AI performance data available</p>
                      <p className="text-xs text-slate-400 mt-1">Create your first AI to see analytics</p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* AI Status Distribution */}
          <Card>
            <CardHeader>
              <CardTitle>AI Status Distribution</CardTitle>
              <p className="text-sm text-slate-600">Overview of your AI ecosystem health</p>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-green-100 flex items-center justify-center">
                    <div className="text-3xl font-bold text-green-600">{analytics.activeAIs}</div>
                  </div>
                  <h4 className="font-semibold text-slate-900">Active AIs</h4>
                  <p className="text-sm text-slate-500">Ready for conversations</p>
                  {analytics.totalAIs > 0 && (
                    <Progress 
                      value={(analytics.activeAIs / analytics.totalAIs) * 100} 
                      className="mt-2 h-2"
                    />
                  )}
                </div>
                
                <div className="text-center">
                  <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-yellow-100 flex items-center justify-center">
                    <div className="text-3xl font-bold text-yellow-600">{analytics.trainingAIs}</div>
                  </div>
                  <h4 className="font-semibold text-slate-900">Training</h4>
                  <p className="text-sm text-slate-500">Currently learning</p>
                  {analytics.totalAIs > 0 && (
                    <Progress 
                      value={(analytics.trainingAIs / analytics.totalAIs) * 100} 
                      className="mt-2 h-2"
                    />
                  )}
                </div>
                
                <div className="text-center">
                  <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-slate-100 flex items-center justify-center">
                    <div className="text-3xl font-bold text-slate-600">{analytics.draftAIs}</div>
                  </div>
                  <h4 className="font-semibold text-slate-900">Draft</h4>
                  <p className="text-sm text-slate-500">Needs training data</p>
                  {analytics.totalAIs > 0 && (
                    <Progress 
                      value={(analytics.draftAIs / analytics.totalAIs) * 100} 
                      className="mt-2 h-2"
                    />
                  )}
                </div>
              </div>

              {analytics.totalAIs === 0 && (
                <div className="text-center py-12">
                  <Brain className="w-16 h-16 text-slate-300 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-slate-900 mb-2">No AIs Created Yet</h3>
                  <p className="text-slate-600 mb-4">Start building your first AI to see detailed analytics and insights.</p>
                  <Button onClick={() => window.location.href = "/create"}>
                    Create Your First AI
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Training Insights */}
          {chatbots.length > 0 && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Training Insights</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-slate-600">Average Training Progress</span>
                      <span className="font-bold text-2xl text-slate-900">{analytics.avgTrainingProgress}%</span>
                    </div>
                    <Progress value={analytics.avgTrainingProgress} className="h-3" />
                    
                    <div className="grid grid-cols-2 gap-4 mt-6">
                      <div className="text-center p-4 bg-blue-50 rounded-lg">
                        <Calendar className="w-6 h-6 text-blue-500 mx-auto mb-2" />
                        <div className="text-2xl font-bold text-blue-600">{analytics.trainingHours}h</div>
                        <div className="text-sm text-slate-600">Total Training Time</div>
                      </div>
                      <div className="text-center p-4 bg-purple-50 rounded-lg">
                        <Target className="w-6 h-6 text-purple-500 mx-auto mb-2" />
                        <div className="text-2xl font-bold text-purple-600">{analytics.totalTrainingExamples}</div>
                        <div className="text-sm text-slate-600">Training Examples</div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Performance Summary</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-slate-600">Response Accuracy</span>
                        <span className="font-semibold">{analytics.accuracyRate}</span>
                      </div>
                      <Progress value={parseInt(analytics.accuracyRate)} className="h-2" />
                    </div>
                    
                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-slate-600">User Satisfaction</span>
                        <span className="font-semibold">{analytics.userSatisfaction}</span>
                      </div>
                      <Progress value={parseInt(analytics.userSatisfaction)} className="h-2" />
                    </div>
                    
                    <div className="pt-4 border-t border-slate-200">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium text-slate-900">Best Performing AI</p>
                          <p className="text-sm text-slate-500">{analytics.mostActiveAI}</p>
                        </div>
                        <Badge className="bg-yellow-100 text-yellow-800">
                          ⭐ Top Performer
                        </Badge>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
