# 🚀 AI Resume Builder

A modern, intelligent resume builder application that helps you create professional resumes with ease. Upload your existing resume, extract information, customize it, and generate a polished resume tailored to job descriptions.

Here is an improved, more attractive and complete Tech Stack section with additional modern tools and clean badge styling.
I kept your existing ones and added complementary technologies that make the stack look professional and powerful.


## ✨ Features

- **📄 PDF Resume Upload** - Upload your existing resume in PDF format
- **🤖 AI-Powered Extraction** - Automatically extract information from your resume
- **✏️ Easy Editing** - Edit and customize your resume data with an intuitive interface
- **🎯 Job Description Matching** - Input job descriptions to tailor your resume
- **🎨 Multiple Templates** - Choose from various professional resume templates
- **👁️ Live Preview** - Preview your resume before finalizing
- **📱 Responsive Design** - Works seamlessly on desktop and mobile devices
- **🎨 Modern UI** - Beautiful interface built with shadcn/ui components

## 🛠️ Tech Stack

### Core Technologies
- **React 18.3.1** - UI library
- **TypeScript 5.8.3** - Type safety
- **Vite 5.4.19** - Build tool and dev server
- **React Router 6.30.1** - Client-side routing

### UI & Styling
- **Tailwind CSS 3.4.17** - Utility-first CSS framework
- **shadcn/ui** - High-quality React components
- **Radix UI** - Accessible component primitives
- **Lucide React** - Icon library

### State Management & Forms
- **TanStack Query 5.83.0** - Data fetching and caching
- **React Hook Form 7.61.1** - Form state management
- **Zod 3.25.76** - Schema validation

### Additional Libraries
- **React Dropzone** - File upload handling
- **Sonner** - Toast notifications
- **date-fns** - Date utilities

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v18 or higher) - [Download](https://nodejs.org/)
- **npm** or **bun** - Package manager

> 💡 **Tip**: We recommend using [nvm](https://github.com/nvm-sh/nvm) to manage Node.js versions

## 🚀 Getting Started

### Installation

1. **Clone the repository**
   ```bash
   git clone <YOUR_GIT_URL>
   cd AI_Resume_Builder
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   bun install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   # or
   bun run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:8080` to see the application

### Build for Production

```bash
# Create production build
npm run build

# Preview production build locally
npm run preview
```

## 📁 Project Structure

```
AI_Resume_Builder/
├── public/                 # Static assets
│   ├── favicon.ico
│   └── placeholder.svg
├── src/
│   ├── components/         # React components
│   │   ├── resume/        # Resume-specific components
│   │   │   ├── UploadSection.tsx
│   │   │   ├── EditSection.tsx
│   │   │   ├── JobDescriptionSection.tsx
│   │   │   ├── TemplateSelectionSection.tsx
│   │   │   └── FinalPreviewSection.tsx
│   │   └── ui/            # shadcn/ui components
│   ├── hooks/             # Custom React hooks
│   ├── lib/               # Utility functions
│   ├── pages/             # Page components
│   │   ├── Index.tsx      # Main application page
│   │   └── NotFound.tsx   # 404 page
│   ├── App.tsx            # Root component
│   └── main.tsx           # Application entry point
├── package.json           # Dependencies and scripts
├── vite.config.ts         # Vite configuration
├── tailwind.config.ts     # Tailwind CSS configuration
└── tsconfig.json          # TypeScript configuration
```

## 🎯 Usage Guide

### Step 1: Upload Resume
- Click or drag and drop your PDF resume
- The system will automatically extract information from your resume

### Step 2: Edit Information
- Review and edit the extracted information
- Update personal details, experience, education, and skills
- Click "Next" when you're satisfied

### Step 3: Add Job Description
- Paste the job description you're applying for
- This helps tailor your resume to the position

### Step 4: Select Template
- Browse through available resume templates
- Choose the one that best fits your style

### Step 5: Preview & Download
- Review your final resume
- Make any last-minute adjustments
- Download or print your resume

## 🧪 Development

### Available Scripts

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Build in development mode
npm run build:dev

# Run linter
npm run lint

# Preview production build
npm run preview
```

### Code Quality

The project uses ESLint for code quality. Run the linter with:

```bash
npm run lint
```

## 🎨 Customization

### Adding New Templates

Templates are managed in the `TemplateSelectionSection` component. To add a new template:

1. Create a new template component in `src/components/resume/templates/`
2. Add it to the template selection in `TemplateSelectionSection.tsx`
3. Update the preview logic in `FinalPreviewSection.tsx`

### Styling

The project uses Tailwind CSS for styling. Customize the design by:

- Modifying `tailwind.config.ts` for theme customization
- Updating component styles in individual component files
- Using shadcn/ui component variants

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is private and proprietary.

## 🙏 Acknowledgments

- [shadcn/ui](https://ui.shadcn.com/) for the beautiful component library
- [Radix UI](https://www.radix-ui.com/) for accessible primitives
- [Vite](https://vitejs.dev/) for the amazing build tool
- [Lovable](https://lovable.dev/) for the development platform

---

Made with ❤️ using React, TypeScript, and Vite
