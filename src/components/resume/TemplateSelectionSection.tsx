import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Check } from "lucide-react";
import { cn } from "@/lib/utils";

interface TemplateSelectionSectionProps {
  onSelect: (templateId: string) => void;
  onBack: () => void;
}

const templates = [
  {
    id: "modern",
    name: "Modern",
    description: "Clean and contemporary design with bold headers",
    preview: "bg-gradient-to-br from-primary/10 to-primary/5",
  },
  {
    id: "classic",
    name: "Classic",
    description: "Traditional professional layout with serif fonts",
    preview: "bg-gradient-to-br from-secondary/10 to-secondary/5",
  },
  {
    id: "minimal",
    name: "Minimal",
    description: "Minimalist design focused on content clarity",
    preview: "bg-gradient-to-br from-accent/10 to-accent/5",
  },
  {
    id: "creative",
    name: "Creative",
    description: "Bold and expressive design for creative roles",
    preview: "bg-gradient-to-br from-primary/20 to-secondary/10",
  },
];

export const TemplateSelectionSection = ({ onSelect, onBack }: TemplateSelectionSectionProps) => {
  const [selected, setSelected] = useState<string>("");

  const handleSelect = (templateId: string) => {
    setSelected(templateId);
  };

  const handleContinue = () => {
    if (!selected) return;
    onSelect(selected);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-semibold">Select Resume Template</h2>
        <Button variant="outline" onClick={onBack} size="sm">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {templates.map((template) => (
          <Card
            key={template.id}
            className={cn(
              "cursor-pointer transition-all hover:shadow-lg",
              selected === template.id && "ring-2 ring-primary"
            )}
            onClick={() => handleSelect(template.id)}
          >
            <CardHeader>
              <div className="flex justify-between items-start">
                <div>
                  <CardTitle className="text-xl">{template.name}</CardTitle>
                  <p className="text-sm text-muted-foreground mt-1">
                    {template.description}
                  </p>
                </div>
                {selected === template.id && (
                  <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center">
                    <Check className="w-4 h-4 text-primary-foreground" />
                  </div>
                )}
              </div>
            </CardHeader>
            <CardContent>
              <div className={cn("w-full h-48 rounded-lg", template.preview)} />
            </CardContent>
          </Card>
        ))}
      </div>

      <Button 
        onClick={handleContinue} 
        className="w-full" 
        size="lg"
        disabled={!selected}
      >
        Continue to Preview
      </Button>
    </div>
  );
};
