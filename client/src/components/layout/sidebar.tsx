import { Link, useLocation } from "wouter";
import { Brain, LayoutDashboard, Plus, GraduationCap, BarChart3, Crown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useUserPlan } from "@/hooks/use-user-plan";
import { useState } from "react";
import UpgradeModal from "@/components/modals/upgrade-modal";

export default function Sidebar() {
  const [location] = useLocation();
  const { isPremium } = useUserPlan();
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);

  const navItems = [
    { path: "/dashboard", icon: LayoutDashboard, label: "Dashboard" },
    { path: "/create", icon: Plus, label: "Create AI" },
    { path: "/training", icon: GraduationCap, label: "Training Hub" },
    { path: "/analytics", icon: BarChart3, label: "Analytics" },
  ];

  return (
    <>
      <aside className="w-64 bg-white border-r border-slate-200 fixed lg:relative h-full z-30 flex flex-col">
        <div className="p-6 border-b border-slate-200">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 gradient-primary rounded-lg flex items-center justify-center">
              <Brain className="w-5 h-5 text-white" />
            </div>
            <div className="flex items-center space-x-2">
              <h1 className="text-xl font-bold text-slate-900">Phronesis</h1>
              <img
                src="/path-to-your-image.png"
                alt="Logo"
                className="w-6 h-6 rounded-full object-cover"
              />
            </div>
          </div>
          <p className="text-sm text-slate-500 mt-1">AI Creator</p>
        </div>

        <nav className="flex-1 p-4 space-y-2">
          {navItems.map((item) => {
            const isActive = location === item.path;
            const Icon = item.icon;

            return (
              <Link key={item.path} href={item.path}>
                <div
                  className={`flex items-center space-x-3 px-3 py-2.5 rounded-lg transition-colors cursor-pointer ${
                    isActive ? "bg-primary text-white" : "text-slate-600 hover:bg-slate-100"
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span>{item.label}</span>
                </div>
              </Link>
            );
          })}
        </nav>

        {!isPremium && (
          <div className="p-4 border-t border-slate-200">
            <div className="gradient-primary rounded-lg p-4 text-white">
              <h3 className="font-medium mb-2">Upgrade to Premium</h3>
              <p className="text-sm text-indigo-100 mb-3">Create up to 25 AI chatbots</p>
              <Button
                onClick={() => setShowUpgradeModal(true)}
                className="w-full bg-white text-primary font-medium hover:bg-slate-100"
              >
                <Crown className="w-4 h-4 mr-2" />
                Upgrade Now
              </Button>
            </div>
          </div>
        )}
      </aside>

      <UpgradeModal open={showUpgradeModal} onOpenChange={setShowUpgradeModal} />
    </>
  );
}
