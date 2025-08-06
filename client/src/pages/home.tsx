import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useUserPlan } from "@/hooks/use-user-plan";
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

  const testimonials = [
    {
      name: "Sarah Chen",
      role: "Product Manager",
      content: "Phronesis made it incredibly easy to create a customer support AI for our team.",
      rating: 5
    },
    {
      name: "Marcus Rodriguez",
      role: "Developer",
      content: "Love that it works offline! Perfect for prototyping AI chatbots without API costs.",
      rating: 5
    },
    {
      name: "Emma Thompson",
      role: "Educator",
      content: "My students are creating amazing AI tutors with this platform. Highly recommended!",
      rating: 5
    }
  ];

  const stats = [
    { icon: Users, value: "10,000+", label: "Active Users" },
    { icon: MessageCircle, value: "500K+", label: "Conversations" },
    { icon: Cpu, value: "25,000+", label: "AIs Created" },
    { icon: Star, value: "4.9/5", label: "User Rating" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
      {/* Header */}
      <header className="relative bg-white/80 backdrop-blur-sm border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 gradient-primary rounded-lg flex items-center justify-center">
                <Brain className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-slate-900">Phronesis</h1>
                <p className="text-sm text-slate-500">AI Creator</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              {user ? (
                <div className="flex items-center space-x-3">
                  <Badge variant={isPremium ? "default" : "secondary"}>
                    {isPremium ? "Premium" : "Free"}
                  </Badge>
                  <Button onClick={() => navigate("/dashboard")}>
                    Go to Dashboard
                  </Button>
                </div>
              ) : (
                <Button onClick={() => navigate("/")}>
                  Get Started
                </Button>
              )}
            </div>
          </div>
        </div>
      </header>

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

      {/* Testimonials */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">
              Loved by Creators Worldwide
            </h2>
            <p className="text-xl text-slate-600">
              See what people are saying about Phronesis
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="bg-white border-2 border-slate-100">
                <CardContent className="p-6">
                  <div className="flex items-center space-x-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-slate-600 mb-4 italic">"{testimonial.content}"</p>
                  <div>
                    <p className="font-semibold text-slate-900">{testimonial.name}</p>
                    <p className="text-sm text-slate-500">{testimonial.role}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 gradient-primary text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">
            Ready to Build Your First AI?
          </h2>
          <p className="text-xl text-indigo-100 mb-8">
            Join thousands of creators building amazing AI chatbots with Phronesis
          </p>
          <Button 
            size="lg" 
            className="bg-white text-primary hover:bg-slate-100 px-8 py-4 text-lg font-semibold"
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
              <div className="w-8 h-8 gradient-primary rounded-lg flex items-center justify-center">
                <Brain className="w-4 h-4 text-white" />
              </div>
              <span className="text-lg font-semibold">Phronesis</span>
            </div>
            <p className="text-slate-400 text-center lg:text-right">
              Built with ❤️ for AI creators everywhere
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}