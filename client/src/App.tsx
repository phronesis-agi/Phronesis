import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Home from "@/pages/home";
import Dashboard from "@/pages/dashboard";
import CreateAI from "@/pages/create-ai";
import TrainingHub from "@/pages/training-hub";
import Analytics from "@/pages/analytics";
import Sidebar from "@/components/layout/sidebar";
import MobileNav from "@/components/layout/mobile-nav";
import { useIsMobile } from "@/hooks/use-mobile";

function Router() {
  return (
    <Switch>
      <Route path="/create" component={CreateAI} />
      <Route path="/training" component={TrainingHub} />
      <Route path="/analytics" component={Analytics} />
      <Route component={NotFound} />
    </Switch>
  );
}

function AppLayout() {
  const isMobile = useIsMobile();

  return (
    <Switch>
      <Route path="/">
        <Home />
      </Route>
      <Route path="/dashboard">
        <div className="min-h-screen flex flex-col lg:flex-row bg-slate-50">
          {!isMobile && <Sidebar />}
          <main className="flex-1 flex flex-col min-h-screen">
            <Dashboard />
          </main>
          {isMobile && <MobileNav />}
        </div>
      </Route>
      <Route path="/analytics">
        <div className="min-h-screen flex flex-col lg:flex-row bg-slate-50">
          {!isMobile && <Sidebar />}
          <main className="flex-1 flex flex-col min-h-screen">
            <Analytics />
          </main>
          {isMobile && <MobileNav />}
        </div>
      </Route>
      <Route>
        <div className="min-h-screen flex flex-col lg:flex-row bg-slate-50">
          {!isMobile && <Sidebar />}
          <main className="flex-1 flex flex-col min-h-screen">
            <Router />
          </main>
          {isMobile && <MobileNav />}
        </div>
      </Route>
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <AppLayout />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
