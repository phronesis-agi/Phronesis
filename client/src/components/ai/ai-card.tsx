import { ClientAIChatbot } from "@shared/schema";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Bot, Play, Edit, Trash2, Clock } from "lucide-react";
import { formatDistanceToNow } from "date-fns";

interface AICardProps {
  chatbot: ClientAIChatbot;
  onTest: (chatbot: ClientAIChatbot) => void;
  onEdit: (chatbot: ClientAIChatbot) => void;
  onDelete: (id: string) => void;
}

const getStatusColor = (status: string) => {
  switch (status) {
    case "active":
      return "bg-green-500";
    case "training":
      return "bg-yellow-500";
    case "draft":
      return "bg-gray-500";
    default:
      return "bg-gray-500";
  }
};

const getStatusText = (status: string) => {
  switch (status) {
    case "active":
      return "Active";
    case "training":
      return "Training";
    case "draft":
      return "Draft";
    default:
      return "Unknown";
  }
};

const getGradientClass = (index: number) => {
  const gradients = [
    "from-blue-500 to-purple-600",
    "from-green-500 to-teal-600",
    "from-pink-500 to-red-600",
    "from-orange-500 to-yellow-600",
    "from-purple-500 to-indigo-600",
  ];
  return gradients[index % gradients.length];
};

export default function AICard({ chatbot, onTest, onEdit, onDelete }: AICardProps) {
  const isTraining = chatbot.status === "training";
  const gradientClass = getGradientClass(chatbot.name.length);

  const handleCardClick = () => {
    onEdit(chatbot);
  };

  return (
    <Card className="hover:shadow-lg transition-all duration-200 cursor-pointer" onClick={handleCardClick}>
      <CardContent className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className={`w-12 h-12 bg-gradient-to-br ${gradientClass} rounded-lg flex items-center justify-center`}>
            <Bot className="w-6 h-6 text-white" />
          </div>
          <div className="flex items-center space-x-2">
            <div className={`w-2 h-2 ${getStatusColor(chatbot.status)} rounded-full`}></div>
            <span className="text-xs text-slate-500">{getStatusText(chatbot.status)}</span>
          </div>
        </div>
        
        <h4 className="text-lg font-semibold text-slate-900 mb-2">{chatbot.name}</h4>
        <p className="text-slate-600 text-sm mb-4 line-clamp-2">{chatbot.description}</p>
        
        <div className="space-y-3">
          <div className="flex justify-between text-sm">
            <span className="text-slate-500">Training Progress</span>
            <span className="font-medium text-slate-700">{chatbot.trainingProgress}%</span>
          </div>
          <Progress value={chatbot.trainingProgress} className="h-2" />
          
          <div className="flex items-center justify-between text-sm">
            <span className="text-slate-500">Last trained</span>
            <span className="text-slate-700">
              {chatbot.lastTrained 
                ? formatDistanceToNow(new Date(chatbot.lastTrained), { addSuffix: true })
                : "Never"
              }
            </span>
          </div>
        </div>
        
        <div className="flex items-center space-x-2 mt-4 pt-4 border-t border-slate-100">
          {isTraining ? (
            <Button disabled className="flex-1 text-sm font-medium">
              <Clock className="w-4 h-4 mr-2" />
              Training...
            </Button>
          ) : (
            <Button 
              onClick={(e) => {
                e.stopPropagation();
                onTest(chatbot);
              }}
              className="flex-1 text-sm font-medium"
            >
              <Play className="w-4 h-4 mr-2" />
              Test
            </Button>
          )}
          
          <Button
            variant="ghost"
            size="icon"
            onClick={(e) => {
              e.stopPropagation();
              onEdit(chatbot);
            }}
          >
            <Edit className="w-4 h-4" />
          </Button>
          
          <Button
            variant="ghost"
            size="icon"
            onClick={(e) => {
              e.stopPropagation();
              onDelete(chatbot.id);
            }}
            className="text-slate-600 hover:text-red-500"
          >
            <Trash2 className="w-4 h-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
