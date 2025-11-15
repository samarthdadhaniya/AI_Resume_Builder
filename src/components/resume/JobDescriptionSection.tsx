import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { toast } from "sonner";

interface JobDescriptionSectionProps {
  onSubmit: (jobDescription: string) => void;
  onBack: () => void;
}

export const JobDescriptionSection = ({ onSubmit, onBack }: JobDescriptionSectionProps) => {
  const [jobDescription, setJobDescription] = useState("");

  const handleSubmit = () => {
    if (!jobDescription.trim()) {
      toast.error("Please enter a job description");
      return;
    }
    onSubmit(jobDescription);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-semibold">Add Job Description</h2>
        <Button variant="outline" onClick={onBack} size="sm">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Edit
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Paste the Job Description</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="job-description">
              Job Description
            </Label>
            <Textarea
              id="job-description"
              value={jobDescription}
              onChange={(e) => setJobDescription(e.target.value)}
              placeholder="Paste the full job description here. This will be used to optimize your resume for this specific role..."
              rows={15}
              className="font-mono text-sm"
            />
            <p className="text-sm text-muted-foreground">
              Include job title, responsibilities, required skills, and qualifications for best results.
            </p>
          </div>

          <Button onClick={handleSubmit} className="w-full" size="lg">
            <ArrowRight className="w-4 h-4 mr-2" />
            Continue to Template Selection
          </Button>
        </CardContent>
      </Card>
    </div>
  );
};
