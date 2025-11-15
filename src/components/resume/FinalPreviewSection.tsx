import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { ArrowLeft, Download, FileText, RotateCcw } from "lucide-react";
import { toast } from "sonner";
import { ResumeData } from "@/pages/Index";

interface FinalPreviewSectionProps {
  resumeData: ResumeData;
  jobDescription: string;
  template: string;
  onReset: () => void;
  onBack: () => void;
}

export const FinalPreviewSection = ({ 
  resumeData, 
  template, 
  onReset, 
  onBack 
}: FinalPreviewSectionProps) => {
  const handleDownloadPDF = () => {
    toast.success("Downloading PDF...");
    // Implement actual PDF download
  };

  const handleDownloadDOCX = () => {
    toast.success("Downloading DOCX...");
    // Implement actual DOCX download
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-semibold">Final Preview</h2>
        <div className="flex gap-2">
          <Button variant="outline" onClick={onBack} size="sm">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Change Template
          </Button>
          <Button variant="outline" onClick={onReset} size="sm">
            <RotateCcw className="w-4 h-4 mr-2" />
            Start Over
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Resume Preview */}
        <div className="lg:col-span-2">
          <Card className="overflow-hidden">
            <CardHeader className="bg-muted/50">
              <CardTitle className="text-lg">
                Optimized Resume - {template.charAt(0).toUpperCase() + template.slice(1)} Template
              </CardTitle>
            </CardHeader>
            <CardContent className="p-8 bg-white">
              {/* Resume Preview Content */}
              <div className="space-y-6 text-foreground">
                {/* Header */}
                <div className="text-center pb-4 border-b-2 border-primary">
                  <h1 className="text-3xl font-bold mb-2">{resumeData.name}</h1>
                  <div className="flex justify-center gap-4 text-sm text-muted-foreground">
                    <span>{resumeData.email}</span>
                    <span>•</span>
                    <span>{resumeData.phone}</span>
                    <span>•</span>
                    <span>{resumeData.location}</span>
                  </div>
                </div>

                {/* Summary */}
                <div>
                  <h2 className="text-xl font-semibold mb-2 text-primary">Professional Summary</h2>
                  <p className="text-sm leading-relaxed">{resumeData.summary}</p>
                </div>

                {/* Experience */}
                <div>
                  <h2 className="text-xl font-semibold mb-3 text-primary">Work Experience</h2>
                  <div className="space-y-4">
                    {resumeData.experience.map((exp, index) => (
                      <div key={index}>
                        <div className="flex justify-between items-start mb-1">
                          <h3 className="font-semibold">{exp.title}</h3>
                          <span className="text-sm text-muted-foreground">{exp.duration}</span>
                        </div>
                        <p className="text-sm font-medium text-muted-foreground mb-2">{exp.company}</p>
                        <p className="text-sm leading-relaxed">{exp.description}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Education */}
                <div>
                  <h2 className="text-xl font-semibold mb-3 text-primary">Education</h2>
                  <div className="space-y-3">
                    {resumeData.education.map((edu, index) => (
                      <div key={index}>
                        <div className="flex justify-between items-start">
                          <div>
                            <h3 className="font-semibold">{edu.degree}</h3>
                            <p className="text-sm text-muted-foreground">{edu.institution}</p>
                          </div>
                          <span className="text-sm text-muted-foreground">{edu.year}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Skills */}
                <div>
                  <h2 className="text-xl font-semibold mb-3 text-primary">Skills</h2>
                  <div className="flex flex-wrap gap-2">
                    {resumeData.skills.map((skill, index) => (
                      <span
                        key={index}
                        className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Download Options */}
        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Download Options</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button onClick={handleDownloadPDF} className="w-full" size="lg">
                <Download className="w-4 h-4 mr-2" />
                Download as PDF
              </Button>
              <Button onClick={handleDownloadDOCX} variant="outline" className="w-full" size="lg">
                <FileText className="w-4 h-4 mr-2" />
                Download as DOCX
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Template Applied</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground capitalize">
                {template} template with optimized content based on your job description
              </p>
            </CardContent>
          </Card>

          <Card className="bg-muted/50">
            <CardHeader>
              <CardTitle className="text-base">AI Optimization</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Your resume has been optimized to match the job requirements, highlighting relevant skills and experience.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};
