import TopNav from "@/components/layout/top-nav";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useAIStorage } from "@/hooks/use-ai-storage";
import { BarChart3, TrendingUp, Users, MessageCircle, Clock, Target } from "lucide-react";

export default function Analytics() {
  const { chatbots } = useAIStorage();

  const analytics = {
    totalChats: 0, // This would come from actual usage data
    avgResponseTime: "0.8s",
    userSatisfaction: "94%",
    mostActiveAI: chatbots.length > 0 ? chatbots[0].name : "N/A",
    trainingHours: Math.round(chatbots.reduce((sum, ai) => sum + (ai.trainingData.length * 0.1), 0) * 10) / 10,
    accuracyRate: "96%",
  };

  const chartData = [
    { name: "Mon", chats: 45 },
    { name: "Tue", chats: 52 },
    { name: "Wed", chats: 61 },
    { name: "Thu", chats: 38 },
    { name: "Fri", chats: 67 },
    { name: "Sat", chats: 29 },
    { name: "Sun", chats: 34 },
  ];

  return (
    <>
      <TopNav 
        title="Analytics" 
        subtitle="Track performance and insights"
      />
      
      <div className="flex-1 p-4 lg:p-8">
        <div className="max-w-6xl mx-auto space-y-8">
          {/* Key Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center space-x-2">
                  <MessageCircle className="w-6 h-6 text-blue-500" />
                  <div>
                    <p className="text-sm text-slate-600">Total Chats</p>
                    <p className="text-xl font-bold">{analytics.totalChats}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center space-x-2">
                  <Clock className="w-6 h-6 text-green-500" />
                  <div>
                    <p className="text-sm text-slate-600">Avg Response</p>
                    <p className="text-xl font-bold">{analytics.avgResponseTime}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center space-x-2">
                  <Users className="w-6 h-6 text-purple-500" />
                  <div>
                    <p className="text-sm text-slate-600">Satisfaction</p>
                    <p className="text-xl font-bold">{analytics.userSatisfaction}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center space-x-2">
                  <Target className="w-6 h-6 text-orange-500" />
                  <div>
                    <p className="text-sm text-slate-600">Accuracy</p>
                    <p className="text-xl font-bold">{analytics.accuracyRate}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center space-x-2">
                  <TrendingUp className="w-6 h-6 text-red-500" />
                  <div>
                    <p className="text-sm text-slate-600">Training Hours</p>
                    <p className="text-xl font-bold">{analytics.trainingHours}h</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center space-x-2">
                  <BarChart3 className="w-6 h-6 text-indigo-500" />
                  <div>
                    <p className="text-sm text-slate-600">Active AIs</p>
                    <p className="text-xl font-bold">{chatbots.filter(ai => ai.status === "active").length}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Charts Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Chat Volume (Last 7 Days)</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-64 flex items-end justify-between space-x-2">
                  {chartData.map((data, index) => (
                    <div key={data.name} className="flex flex-col items-center space-y-2">
                      <div 
                        className="bg-primary rounded-t w-12 min-h-[20px]"
                        style={{ height: `${(data.chats / 70) * 200}px` }}
                      ></div>
                      <span className="text-xs text-slate-600">{data.name}</span>
                      <span className="text-xs font-medium">{data.chats}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>AI Performance</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {chatbots.slice(0, 5).map((chatbot, index) => (
                    <div key={chatbot.id} className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center text-white text-xs font-bold">
                          {index + 1}
                        </div>
                        <div>
                          <p className="font-medium text-slate-900">{chatbot.name}</p>
                          <p className="text-sm text-slate-500">{chatbot.trainingData.length} examples</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-medium text-slate-900">{chatbot.trainingProgress}%</p>
                        <p className="text-sm text-slate-500">accuracy</p>
                      </div>
                    </div>
                  ))}
                  
                  {chatbots.length === 0 && (
                    <div className="text-center py-8">
                      <BarChart3 className="w-12 h-12 text-slate-300 mx-auto mb-2" />
                      <p className="text-slate-500">No AI performance data available</p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Detailed Analytics */}
          <Card>
            <CardHeader>
              <CardTitle>AI Chatbot Overview</CardTitle>
            </CardHeader>
            <CardContent>
              {chatbots.length === 0 ? (
                <div className="text-center py-12">
                  <BarChart3 className="w-16 h-16 text-slate-300 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-slate-900 mb-2">No Analytics Available</h3>
                  <p className="text-slate-600">Create and train AI chatbots to see detailed analytics.</p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-slate-200">
                        <th className="text-left py-3 px-4">AI Name</th>
                        <th className="text-left py-3 px-4">Status</th>
                        <th className="text-left py-3 px-4">Training Progress</th>
                        <th className="text-left py-3 px-4">Examples</th>
                        <th className="text-left py-3 px-4">Last Trained</th>
                      </tr>
                    </thead>
                    <tbody>
                      {chatbots.map((chatbot) => (
                        <tr key={chatbot.id} className="border-b border-slate-100">
                          <td className="py-3 px-4">
                            <div>
                              <p className="font-medium text-slate-900">{chatbot.name}</p>
                              <p className="text-sm text-slate-500 line-clamp-1">{chatbot.description}</p>
                            </div>
                          </td>
                          <td className="py-3 px-4">
                            <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                              chatbot.status === "active" 
                                ? "bg-green-100 text-green-800"
                                : chatbot.status === "training"
                                ? "bg-yellow-100 text-yellow-800"
                                : "bg-gray-100 text-gray-800"
                            }`}>
                              {chatbot.status}
                            </span>
                          </td>
                          <td className="py-3 px-4">
                            <div className="flex items-center space-x-2">
                              <div className="w-16 bg-slate-200 rounded-full h-2">
                                <div 
                                  className="bg-primary h-2 rounded-full"
                                  style={{ width: `${chatbot.trainingProgress}%` }}
                                ></div>
                              </div>
                              <span className="text-sm font-medium">{chatbot.trainingProgress}%</span>
                            </div>
                          </td>
                          <td className="py-3 px-4">
                            <span className="font-medium">{chatbot.trainingData.length}</span>
                          </td>
                          <td className="py-3 px-4">
                            <span className="text-sm text-slate-600">
                              {chatbot.lastTrained 
                                ? new Date(chatbot.lastTrained).toLocaleDateString()
                                : "Never"
                              }
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  );
}
