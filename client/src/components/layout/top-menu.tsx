import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useUserPlan } from "@/hooks/use-user-plan";
import { Logo } from "@/components/ui/logo";
import { 
  Menu, 
  Home, 
  LayoutDashboard, 
  Plus, 
  GraduationCap, 
  BarChart3,
  User,
  Settings,
  LogOut
} from "lucide-react";

export default function TopMenu() {
  const [location] = useLocation();
  const { user, isPremium } = useUserPlan();

  const navigationItems = [
    { path: "/", icon: Home, label: "Home" },
    { path: "/dashboard", icon: LayoutDashboard, label: "Dashboard" },
    { path: "/create", icon: Plus, label: "Create AI" },
    { path: "/training", icon: GraduationCap, label: "Training Hub" },
    { path: "/analytics", icon: BarChart3, label: "Analytics" },
  ];

  return (
    <header className="bg-white/95 backdrop-blur-sm border-b border-slate-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/">
            <div className="flex items-center space-x-3 cursor-pointer">
              <Logo size="md" />
              <div>
                <h1 className="text-xl font-bold text-slate-900">Phronesis</h1>
                <p className="text-sm text-slate-500">AI Creator</p>
              </div>
            </div>
          </Link>
          
          {/* Navigation Menu */}
          <div className="flex items-center space-x-4">
            {user && isPremium && (
              <Badge variant="default">
                Premium
              </Badge>
            )}
            
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="sm">
                  <Menu className="w-4 h-4 mr-2" />
                  Menu
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <div className="px-3 py-2">
                  <p className="text-sm font-medium text-slate-900">Navigation</p>
                </div>
                <DropdownMenuSeparator />
                {navigationItems.map((item) => {
                  const Icon = item.icon;
                  const isActive = location === item.path;
                  
                  return (
                    <DropdownMenuItem key={item.path} asChild>
                      <Link href={item.path}>
                        <div className={`flex items-center space-x-2 w-full ${
                          isActive ? "bg-slate-100 text-primary" : "text-slate-700"
                        }`}>
                          <Icon className="w-4 h-4" />
                          <span>{item.label}</span>
                        </div>
                      </Link>
                    </DropdownMenuItem>
                  );
                })}
                <DropdownMenuSeparator />
                <DropdownMenuItem>
                  <User className="w-4 h-4 mr-2" />
                  Profile
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Settings className="w-4 h-4 mr-2" />
                  Settings
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem className="text-red-600">
                  <LogOut className="w-4 h-4 mr-2" />
                  Sign Out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </div>
    </header>
  );
}