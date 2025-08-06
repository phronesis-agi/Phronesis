import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Crown, Check } from "lucide-react";
import { useUserPlan } from "@/hooks/use-user-plan";
import { useToast } from "@/hooks/use-toast";

interface UpgradeModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function UpgradeModal({ open, onOpenChange }: UpgradeModalProps) {
  const { upgradeToPremium } = useUserPlan();
  const { toast } = useToast();

  const handleUpgrade = () => {
    const success = upgradeToPremium();
    if (success) {
      toast({
        title: "Welcome to Premium!",
        description: "You can now create up to 25 AI chatbots.",
      });
      onOpenChange(false);
    } else {
      toast({
        title: "Upgrade Failed",
        description: "Please try again later.",
        variant: "destructive",
      });
    }
  };

  const features = [
    "Create up to 25 AI chatbots",
    "Advanced training algorithms",
    "Priority support",
    "Export/Import AI models",
    "Advanced analytics",
    "Custom personality options",
  ];

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <div className="text-center mb-6">
          <div className="w-16 h-16 gradient-primary rounded-full flex items-center justify-center mx-auto mb-4">
            <Crown className="w-8 h-8 text-white" />
          </div>
          <h3 className="text-2xl font-bold text-slate-900 mb-2">Upgrade to Premium</h3>
          <p className="text-slate-600">Unlock the full potential of Phronesis</p>
        </div>
        
        <div className="space-y-4 mb-6">
          {features.map((feature, index) => (
            <div key={index} className="flex items-center space-x-3">
              <Check className="w-5 h-5 text-green-500 flex-shrink-0" />
              <span className="text-slate-700">{feature}</span>
            </div>
          ))}
        </div>
        
        <div className="flex space-x-3">
          <Button 
            variant="outline" 
            className="flex-1"
            onClick={() => onOpenChange(false)}
          >
            Maybe Later
          </Button>
          <Button 
            className="flex-1 gradient-primary text-white"
            onClick={handleUpgrade}
          >
            Upgrade Now
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
