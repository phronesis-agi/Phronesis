import { Menu, Bell, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useAIStorage } from "@/hooks/use-ai-storage";

interface TopNavProps {
  title: string;
  subtitle?: string;
  onMenuClick?: () => void;
}

export default function TopNav({ title, subtitle, onMenuClick }: TopNavProps) {
  const { getUsageStats } = useAIStorage();
  const usageStats = getUsageStats();

  return (
    <header className="bg-white border-b border-slate-200 p-4 lg:px-8">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden"
            onClick={onMenuClick}
          >
            <Menu className="w-5 h-5" />
          </Button>
          
          <div className="lg:hidden flex items-center space-x-2">
            <div className="w-8 h-8 gradient-primary rounded-lg flex items-center justify-center">
              <span className="text-white text-sm font-bold">P</span>
            </div>
            <span className="font-bold text-slate-900">Phronesis</span>
          </div>
          
          <div className="hidden lg:block">
            <h2 className="text-2xl font-bold text-slate-900">{title}</h2>
            {subtitle && <p className="text-slate-600">{subtitle}</p>}
          </div>
        </div>
        
        <div className="flex items-center space-x-4">
          <div className="hidden md:flex items-center space-x-2 bg-slate-100 rounded-full px-3 py-1.5">
            <div className="w-2 h-2 bg-accent rounded-full"></div>
            <span className="text-sm font-medium text-slate-700">
              {usageStats.current} / {usageStats.limit}
            </span>
            <span className="text-xs text-slate-500">AIs</span>
          </div>
          
          <Button variant="ghost" size="icon" className="relative">
            <Bell className="w-5 h-5" />
            <Badge className="absolute -top-1 -right-1 w-3 h-3 p-0 bg-red-500" />
          </Button>
          
          <Button variant="ghost" size="icon">
            <div className="w-8 h-8 bg-slate-300 rounded-full flex items-center justify-center">
              <User className="w-4 h-4 text-slate-600" />
            </div>
          </Button>
        </div>
      </div>
    </header>
  );
}
