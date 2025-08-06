import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ClientAIChatbot, TrainingDataEntry } from "@shared/schema";
import { Bot, Save, Plus, Trash2, FileDown, FileUp } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { localStorage_instance } from "@/lib/storage";

interface CreateAIFormProps {
  initialData?: ClientAIChatbot;
  onSave: (data: {
    name: string;
    description: string;
    personality: string;
    trainingData: TrainingDataEntry[];
  }) => void;
  onCancel: () => void;
  isEditing?: boolean;
  showImportExport?: boolean;
}

export default function CreateAIForm({ 
  initialData, 
  onSave, 
  onCancel, 
  isEditing = false,
  showImportExport = false 
}: CreateAIFormProps) {
  const { toast } = useToast();

  const [formData, setFormData] = useState({
    name: initialData?.name || "",
    description: initialData?.description || "",
    personality: initialData?.personality || "helpful",
  });

  const [trainingData, setTrainingData] = useState<TrainingDataEntry[]>(
    initialData?.trainingData?.length ? initialData.trainingData : [{ input: "", output: "", keywords: [] }]
  );

  const handleFormChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleTrainingDataChange = (index: number, field: keyof TrainingDataEntry, value: string) => {
    setTrainingData(prev => prev.map((item, i) => 
      i === index 
        ? { 
            ...item, 
            [field]: field === "keywords" ? value.split(",").map(k => k.trim()).filter(k => k) : value 
          }
        : item
    ));
  };

  const addTrainingEntry = () => {
    setTrainingData(prev => [...prev, { input: "", output: "", keywords: [] }]);
  };

  const removeTrainingEntry = (index: number) => {
    if (trainingData.length > 1) {
      setTrainingData(prev => prev.filter((_, i) => i !== index));
    }
  };

  const handleSubmit = () => {
    if (!formData.name.trim() || !formData.description.trim()) {
      toast({
        title: "Validation Error",
        description: "Please fill in all required fields.",
        variant: "destructive",
      });
      return;
    }

    const validTrainingData = trainingData.filter(item => 
      item.input.trim() && item.output.trim()
    );

    onSave({
      name: formData.name.trim(),
      description: formData.description.trim(),
      personality: formData.personality,
      trainingData: validTrainingData,
    });
  };

  const handleExport = () => {
    if (!initialData) return;
    
    const exportData = localStorage_instance.exportAIChatbot(initialData.id);
    if (exportData) {
      const blob = new Blob([exportData], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `${formData.name || "ai-chatbot"}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      
      toast({
        title: "Export Complete",
        description: "Your AI configuration has been downloaded.",
      });
    }
  };

  const handleImport = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = e.target?.result as string;
        const parsed = JSON.parse(data);
        
        if (parsed.name && parsed.description && parsed.trainingData) {
          setFormData({
            name: parsed.name,
            description: parsed.description,
            personality: parsed.personality || "helpful",
          });
          setTrainingData(parsed.trainingData.length ? parsed.trainingData : [{ input: "", output: "", keywords: [] }]);
          
          toast({
            title: "Import Successful",
            description: "AI configuration has been loaded.",
          });
        } else {
          throw new Error("Invalid file format");
        }
      } catch (error) {
        toast({
          title: "Import Failed",
          description: "Invalid file format or corrupted data.",
          variant: "destructive",
        });
      }
    };
    reader.readAsText(file);
  };

  const personalities = [
    { value: "helpful", label: "Helpful" },
    { value: "friendly", label: "Friendly" },
    { value: "professional", label: "Professional" },
    { value: "casual", label: "Casual" },
    { value: "enthusiastic", label: "Enthusiastic" },
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Basic Information */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Bot className="w-5 h-5" />
            <span>Basic Information</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="name">AI Name *</Label>
              <Input
                id="name"
                placeholder="e.g., Customer Support Bot"
                value={formData.name}
                onChange={(e) => handleFormChange("name", e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="personality">Personality</Label>
              <Select value={formData.personality} onValueChange={(value) => handleFormChange("personality", value)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {personalities.map((personality) => (
                    <SelectItem key={personality.value} value={personality.value}>
                      {personality.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          
          <div>
            <Label htmlFor="description">Description *</Label>
            <Textarea
              id="description"
              placeholder="Describe what your AI does and how it should behave..."
              value={formData.description}
              onChange={(e) => handleFormChange("description", e.target.value)}
              rows={3}
            />
          </div>
        </CardContent>
      </Card>

      {/* Training Data */}
      <Card>
        <CardHeader>
          <CardTitle>Training Data</CardTitle>
          <p className="text-sm text-slate-600">
            Add conversation examples to train your AI. The more examples you provide, the better it will respond.
          </p>
        </CardHeader>
        <CardContent className="space-y-4">
          {trainingData.map((entry, index) => (
            <div key={index} className="p-4 border border-slate-200 rounded-lg space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-medium text-sm text-slate-700">Training Example {index + 1}</span>
                {trainingData.length > 1 && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => removeTrainingEntry(index)}
                    className="text-red-500 hover:text-red-700"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                )}
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div>
                  <Label>User Input</Label>
                  <Input
                    placeholder="What the user might say..."
                    value={entry.input}
                    onChange={(e) => handleTrainingDataChange(index, "input", e.target.value)}
                  />
                </div>
                <div>
                  <Label>AI Response</Label>
                  <Input
                    placeholder="How the AI should respond..."
                    value={entry.output}
                    onChange={(e) => handleTrainingDataChange(index, "output", e.target.value)}
                  />
                </div>
              </div>
              
              <div>
                <Label>Keywords (optional)</Label>
                <Input
                  placeholder="comma, separated, keywords"
                  value={entry.keywords?.join(", ") || ""}
                  onChange={(e) => handleTrainingDataChange(index, "keywords", e.target.value)}
                />
              </div>
            </div>
          ))}
          
          <Button
            variant="outline"
            onClick={addTrainingEntry}
            className="w-full"
          >
            <Plus className="w-4 h-4 mr-2" />
            Add Training Example
          </Button>
        </CardContent>
      </Card>

      {/* Actions */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          {showImportExport && (
            <>
              <div>
                <input
                  type="file"
                  id="import-file"
                  accept=".json"
                  onChange={handleImport}
                  className="hidden"
                />
                <Button
                  variant="outline"
                  onClick={() => document.getElementById("import-file")?.click()}
                >
                  <FileUp className="w-4 h-4 mr-2" />
                  Import Configuration
                </Button>
              </div>
              
              {isEditing && initialData && (
                <Button
                  variant="outline"
                  onClick={handleExport}
                >
                  <FileDown className="w-4 h-4 mr-2" />
                  Export Configuration
                </Button>
              )}
            </>
          )}
        </div>
        
        <div className="flex items-center space-x-3">
          <Button
            variant="outline"
            onClick={onCancel}
          >
            Cancel
          </Button>
          <Button onClick={handleSubmit}>
            <Save className="w-4 h-4 mr-2" />
            {isEditing ? "Update AI" : "Create AI"}
          </Button>
        </div>
      </div>
    </div>
  );
}
