import { useState, useCallback } from "react";
import { useDropzone } from "react-dropzone";
import { Card, CardContent } from "@/components/ui/card";
import { FileUp, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { ResumeData } from "@/pages/Index";

interface UploadSectionProps {
  onUploadComplete: (data: ResumeData) => void;
}

export const UploadSection = ({ onUploadComplete }: UploadSectionProps) => {
  const [isProcessing, setIsProcessing] = useState(false);

  const onDrop = useCallback(async (acceptedFiles: File[]) => {
    const file = acceptedFiles[0];
    if (!file) return;

    if (file.type !== "application/pdf") {
      toast.error("Please upload a PDF file");
      return;
    }

    setIsProcessing(true);
    
    // Simulate PDF processing
    setTimeout(() => {
      const mockData: ResumeData = {
        name: "John Doe",
        email: "john.doe@example.com",
        phone: "+1 (555) 123-4567",
        location: "San Francisco, CA",
        summary: "Experienced software developer with 5+ years in full-stack development, specializing in React, TypeScript, and Node.js. Proven track record of delivering scalable applications and leading development teams.",
        experience: [
          {
            title: "Senior Software Developer",
            company: "Tech Corp",
            duration: "Jan 2020 - Present",
            description: "Led development of core product features, mentored junior developers, and implemented CI/CD pipelines that reduced deployment time by 60%.",
          },
          {
            title: "Software Developer",
            company: "StartupXYZ",
            duration: "Jun 2018 - Dec 2019",
            description: "Developed and maintained web applications using React and Node.js. Collaborated with design team to implement responsive UI components.",
          },
        ],
        education: [
          {
            degree: "Bachelor of Computer Science",
            institution: "University of Technology",
            year: "2018",
          },
        ],
        skills: ["React", "TypeScript", "Node.js", "Python", "AWS", "Docker", "PostgreSQL", "Git"],
      };
      
      onUploadComplete(mockData);
      setIsProcessing(false);
      toast.success("Resume extracted successfully!");
    }, 2000);
  }, [onUploadComplete]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      "application/pdf": [".pdf"],
    },
    maxFiles: 1,
    disabled: isProcessing,
  });

  return (
    <Card className="border-2 border-dashed hover:border-primary/50 transition-colors">
      <CardContent className="p-12">
        <div
          {...getRootProps()}
          className={`cursor-pointer text-center space-y-6 p-8 rounded-lg transition-colors ${
            isDragActive ? "bg-accent" : "hover:bg-accent/50"
          }`}
        >
          <input {...getInputProps()} />
          
          <div className="flex justify-center">
            {isProcessing ? (
              <Loader2 className="w-16 h-16 text-primary animate-spin" />
            ) : (
              <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center">
                <FileUp className="w-8 h-8 text-primary-foreground" />
              </div>
            )}
          </div>

          <div className="space-y-2">
            <h3 className="text-xl font-semibold">
              {isProcessing
                ? "Processing your resume..."
                : isDragActive
                ? "Drop your resume here"
                : "Upload your resume"}
            </h3>
            <p className="text-sm text-muted-foreground">
              {isProcessing ? "This will take just a moment" : "Drag and drop or click to browse (PDF only)"}
            </p>
          </div>

          {!isProcessing && (
            <Button size="lg" className="mt-4">
              Choose File
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
};
