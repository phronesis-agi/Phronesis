import { useState } from "react";
import { useLocation } from "wouter";
import TopNav from "@/components/layout/top-nav";
import AICard from "@/components/ai/ai-card";
import ChatTestModal from "@/components/ai/chat-test-modal";
import UpgradeModal from "@/components/modals/upgrade-modal";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useAIStorage } from "@/hooks/use-ai-storage";
import { useUserPlan } from "@/hooks/use-user-plan";
import { ClientAIChatbot } from "@shared/schema";
import { Plus, Upload, Filter, ArrowUpDown, Check, Clock, UserPlus } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function Dashboard() {
  const [, navigate] = useLocation();
  const { chatbots, deleteChatbot, canCreateNew, getUsageStats } = useAIStorage();
  const { isPremium } = useUserPlan();
  const { toast } = useToast();
  
  const [selectedChatbot, setSelectedChatbot] = useState<ClientAIChatbot | null>(null);
  const [showChatModal, setShowChatModal] = useState(false);
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);

  const usageStats = getUsageStats();
  const remainingSlots = usageStats.limit - usageStats.current;

  const handleCreateNew = () => {
    if (!canCreateNew()) {
      setShowUpgradeModal(true);
      return;
    }
    navigate("/create");
  };

  const handleTestAI = (chatbot: ClientAIChatbot) => {
    setSelectedChatbot(chatbot);
    setShowChatModal(true);
  };

  const handleEditAI = (chatbot: ClientAIChatbot) => {
    navigate(`/create?edit=${chatbot.id}`);
  };

  const handleDeleteAI = (id: string) => {
    const success = deleteChatbot(id);
    if (success) {
      toast({
        title: "AI Deleted",
        description: "Your AI chatbot has been successfully deleted.",
      });
    }
  };

  const handleImportAI = () => {
    // For now, just navigate to create page
    navigate("/create?import=true");
  };

  // Show only one empty slot card if there are remaining slots
  const showEmptySlot = remainingSlots > 0 && chatbots.length > 0;
  const emptySlotCard = showEmptySlot ? (
    <Card key="empty-slot" className="border-2 border-dashed border-slate-300 bg-slate-50 hover:border-primary/50 hover:bg-slate-100 transition-all duration-200">
      <CardContent className="p-6 flex flex-col items-center justify-center text-center min-h-[280px]">
        <div className="w-12 h-12 bg-slate-200 rounded-lg flex items-center justify-center mb-4">
          <Plus className="w-6 h-6 text-slate-400" />
        </div>
        <h4 className="text-lg font-medium text-slate-600 mb-2">Create Another AI</h4>
        <p className="text-slate-500 text-sm mb-4">
          You have {remainingSlots} slot{remainingSlots !== 1 ? 's' : ''} remaining
        </p>
        <Button onClick={handleCreateNew} className="text-sm font-medium">
          Get Started
        </Button>
      </CardContent>
    </Card>
  ) : null;

  // Recent activity items
  const recentActivity = [
    {
      icon: Check,
      color: "green",
      title: "Customer Support Bot training completed",
      time: "2 hours ago"
    },
    {
      icon: Clock,
      color: "blue", 
      title: "Sales Assistant training started",
      time: "4 hours ago"
    },
    {
      icon: UserPlus,
      color: "purple",
      title: "Personal Wellness Coach created", 
      time: "1 day ago"
    }
  ];

  return (
    <>
      <TopNav 
        title="Dashboard" 
        subtitle="Manage your AI chatbots"
      />
      
      <div className="flex-1 p-4 lg:p-8">
        {/* Quick Actions */}
        <div className="mb-8">
          <div className="flex flex-col sm:flex-row gap-4">
            <Button 
              onClick={handleCreateNew}
              className="flex-1 bg-slate-900 hover:bg-slate-800 text-white rounded-xl p-6 h-auto hover:shadow-lg transition-all duration-200"
            >
              <div className="flex items-center justify-between w-full">
                <div className="text-left">
                  <h3 className="text-lg font-semibold mb-1 text-white">Create New AI</h3>
                  <p className="text-slate-200 text-sm">Build your next creation</p>
                </div>
                <Plus className="w-6 h-6 text-white" />
              </div>
            </Button>
            
            <Button 
              variant="outline"
              onClick={handleImportAI}
              className="flex-1 rounded-xl p-6 h-auto hover:shadow-md transition-all duration-200"
            >
              <div className="flex items-center justify-between w-full">
                <div className="text-left">
                  <h3 className="text-lg font-semibold mb-1 text-slate-900">Import AI</h3>
                  <p className="text-slate-500 text-sm">Load saved configuration</p>
                </div>
                <Upload className="w-6 h-6 text-slate-400" />
              </div>
            </Button>
          </div>
        </div>

        {/* AI Grid */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-semibold text-slate-900">Your AI Chatbots</h3>
            <div className="flex items-center space-x-3">
              <Button variant="ghost" size="sm" className="text-slate-600">
                <ArrowUpDown className="w-4 h-4 mr-2" />
                Sort
              </Button>
              <Button variant="ghost" size="sm" className="text-slate-600">
                <Filter className="w-4 h-4 mr-2" />
                Filter
              </Button>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {chatbots.map((chatbot) => (
              <AICard
                key={chatbot.id}
                chatbot={chatbot}
                onTest={handleTestAI}
                onEdit={handleEditAI}
                onDelete={handleDeleteAI}
              />
            ))}
            {emptySlotCard}
          </div>
        </div>

        {/* Recent Activity */}
        <Card>
          <CardContent className="p-6">
            <h3 className="text-lg font-semibold text-slate-900 mb-4">Recent Activity</h3>
            <div className="space-y-4">
              {recentActivity.map((activity, index) => {
                const Icon = activity.icon;
                const bgColor = {
                  green: "bg-green-100",
                  blue: "bg-blue-100", 
                  purple: "bg-purple-100"
                }[activity.color];
                const iconColor = {
                  green: "text-green-600",
                  blue: "text-blue-600",
                  purple: "text-purple-600"
                }[activity.color];
                
                return (
                  <div key={index} className="flex items-center space-x-4">
                    <div className={`w-10 h-10 ${bgColor} rounded-full flex items-center justify-center`}>
                      <Icon className={`w-5 h-5 ${iconColor}`} />
                    </div>
                    <div className="flex-1">
                      <p className="text-slate-900 font-medium">{activity.title}</p>
                      <p className="text-slate-500 text-sm">{activity.time}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </div>

      <ChatTestModal
        open={showChatModal}
        onOpenChange={setShowChatModal}
        chatbot={selectedChatbot}
      />

      <UpgradeModal 
        open={showUpgradeModal}
        onOpenChange={setShowUpgradeModal}
      />
    </>
  );
}
