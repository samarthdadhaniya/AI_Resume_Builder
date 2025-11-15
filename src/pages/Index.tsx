import { useState } from "react";
import { UploadSection } from "@/components/resume/UploadSection";
import { EditSection } from "@/components/resume/EditSection";
import { JobDescriptionSection } from "@/components/resume/JobDescriptionSection";
import { TemplateSelectionSection } from "@/components/resume/TemplateSelectionSection";
import { FinalPreviewSection } from "@/components/resume/FinalPreviewSection";

export type ResumeData = {
  name: string;
  email: string;
  phone: string;
  location: string;
  summary: string;
  experience: Array<{
    title: string;
    company: string;
    duration: string;
    description: string;
  }>;
  education: Array<{
    degree: string;
    institution: string;
    year: string;
  }>;
  skills: string[];
};

type Step = 'upload' | 'edit' | 'job-description' | 'template' | 'preview';

const Index = () => {
  const [step, setStep] = useState<Step>('upload');
  const [resumeData, setResumeData] = useState<ResumeData | null>(null);
  const [jobDescription, setJobDescription] = useState<string>("");
  const [selectedTemplate, setSelectedTemplate] = useState<string>("");

  const handleUploadComplete = (data: ResumeData) => {
    setResumeData(data);
    setStep('edit');
  };

  const handleEditComplete = (data: ResumeData) => {
    setResumeData(data);
    setStep('job-description');
  };

  const handleJobDescriptionSubmit = (jd: string) => {
    setJobDescription(jd);
    setStep('template');
  };

  const handleTemplateSelect = (templateId: string) => {
    setSelectedTemplate(templateId);
    setStep('preview');
  };

  const handleReset = () => {
    setStep('upload');
    setResumeData(null);
    setJobDescription("");
    setSelectedTemplate("");
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8 max-w-5xl">
        <header className="mb-12 text-center">
          <h1 className="text-4xl font-bold mb-2">Resume Builder</h1>
          <p className="text-muted-foreground">Upload, extract, and edit your resume</p>
        </header>

        {step === 'upload' && (
          <UploadSection onUploadComplete={handleUploadComplete} />
        )}

        {step === 'edit' && resumeData && (
          <EditSection 
            data={resumeData} 
            onReset={handleReset}
            onNext={handleEditComplete}
          />
        )}

        {step === 'job-description' && (
          <JobDescriptionSection 
            onSubmit={handleJobDescriptionSubmit}
            onBack={() => setStep('edit')}
          />
        )}

        {step === 'template' && (
          <TemplateSelectionSection 
            onSelect={handleTemplateSelect}
            onBack={() => setStep('job-description')}
          />
        )}

        {step === 'preview' && resumeData && (
          <FinalPreviewSection 
            resumeData={resumeData}
            jobDescription={jobDescription}
            template={selectedTemplate}
            onReset={handleReset}
            onBack={() => setStep('template')}
          />
        )}
      </div>
    </div>
  );
};

export default Index;
