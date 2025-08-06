import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useUserPlan } from "@/hooks/use-user-plan";
import { Logo } from "@/components/ui/logo";
import TopMenu from "@/components/layout/top-menu";
import { 
  Brain, 
  Zap, 
  Shield, 
  Download, 
  ArrowRight, 
  Star, 
  Users,
  MessageCircle,
  Cpu,
  Play
} from "lucide-react";

export default function Home() {
  const [, navigate] = useLocation();
  const { user, isPremium } = useUserPlan();

  const features = [
    {
      icon: Brain,
      title: "Create Custom AI",
      description: "Build personalized AI chatbots with unique personalities and training data."
    },
    {
      icon: Zap,
      title: "No API Keys Required",
      description: "Train and run AI models completely offline - no external dependencies."
    },
    {
      icon: Shield,
      title: "Private & Secure",
      description: "Your data stays on your device. Complete privacy and security guaranteed."
    },
    {
      icon: Download,
      title: "Export & Share",
      description: "Save your AI configurations and share them with others easily."
    }
  ];

  // Removed testimonials section as requested

  const stats = [
    { icon: Users, value: "100+", label: "Active Users" },
    { icon: MessageCircle, value: "500+", label: "Conversations" },
    { icon: Cpu, value: "250+", label: "AIs Created" },
    { icon: Star, value: "4.5/5", label: "User Rating" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
      <TopMenu />

      {/* Hero Section */}
      <section className="relative py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl lg:text-6xl font-bold text-slate-900 mb-6">
              Create AI Chatbots
              <span className="gradient-primary bg-clip-text text-transparent"> Without Limits</span>
            </h1>
            <p className="text-xl lg:text-2xl text-slate-600 mb-8 max-w-3xl mx-auto">
              Build, train, and deploy custom AI chatbots completely offline. 
              No API keys, no monthly costs, no data leaving your device.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
              <Button 
                size="lg" 
                className="gradient-primary text-white px-8 py-4 text-lg"
                onClick={() => navigate("/dashboard")}
              >
                <Play className="w-5 h-5 mr-2" />
                Start Creating Now
              </Button>
              <Button 
                variant="outline" 
                size="lg" 
                className="px-8 py-4 text-lg"
                onClick={() => navigate("/analytics")}
              >
                View Demo
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 max-w-4xl mx-auto">
              {stats.map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <div key={index} className="text-center">
                    <div className="w-12 h-12 gradient-primary rounded-full flex items-center justify-center mx-auto mb-2">
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <div className="text-2xl font-bold text-slate-900">{stat.value}</div>
                    <div className="text-sm text-slate-600">{stat.label}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">
              Everything You Need to Build AI
            </h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              Powerful features designed to make AI creation accessible to everyone
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Card key={index} className="border-2 border-slate-100 hover:border-primary/20 hover:shadow-lg transition-all duration-200">
                  <CardContent className="p-8">
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 gradient-primary rounded-lg flex items-center justify-center flex-shrink-0">
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold text-slate-900 mb-2">{feature.title}</h3>
                        <p className="text-slate-600">{feature.description}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Features showcase - replaced testimonials */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">
              Why Choose Phronesis?
            </h2>
            <p className="text-xl text-slate-600">
              The most advanced offline AI creation platform
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 gradient-primary rounded-lg flex items-center justify-center flex-shrink-0">
                  <Zap className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-slate-900 mb-2">Lightning Fast</h3>
                  <p className="text-slate-600">Train and deploy AI models in seconds, not hours. Our optimized engine delivers instant results.</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 gradient-primary rounded-lg flex items-center justify-center flex-shrink-0">
                  <Shield className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-slate-900 mb-2">100% Private</h3>
                  <p className="text-slate-600">Your data never leaves your device. No cloud dependencies, no privacy concerns.</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 gradient-primary rounded-lg flex items-center justify-center flex-shrink-0">
                  <Brain className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-slate-900 mb-2">Smart Learning</h3>
                  <p className="text-slate-600">Advanced pattern recognition adapts to your specific use cases and conversation styles.</p>
                </div>
              </div>
            </div>
            
            <div className="relative">
              <div className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl p-8 text-white">
                <h3 className="text-2xl font-bold mb-4">Ready to Get Started?</h3>
                <p className="text-indigo-100 mb-6">Join hundreds of creators building the future of AI conversation.</p>
                <Button 
                  size="lg" 
                  className="bg-white text-indigo-600 hover:bg-indigo-50 font-semibold"
                  onClick={() => navigate("/dashboard")}
                >
                  Start Building Now
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-slate-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4 text-white">
            Ready to Build Your First AI?
          </h2>
          <p className="text-xl text-slate-300 mb-8">
            Join hundreds of creators building amazing AI chatbots with Phronesis
          </p>
          <Button 
            size="lg" 
            className="bg-white text-slate-900 hover:bg-slate-100 px-8 py-4 text-lg font-semibold"
            onClick={() => navigate("/dashboard")}
          >
            <Brain className="w-5 h-5 mr-2" />
            Start Building Today
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center justify-between">
            <div className="flex items-center space-x-3 mb-4 lg:mb-0">
              <Logo size="sm" />
              <span className="text-lg font-semibold text-white">Phronesis</span>
            </div>
            <p className="text-slate-400 text-center lg:text-right">
              Built with sweat for AI creators everywhere
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}