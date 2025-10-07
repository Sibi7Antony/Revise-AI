import React, { useState } from 'react';
import { Sidebar } from './components/sidebar';
import { StudyInterface } from './components/study-interface';
import { QuizInterface } from './components/quiz-interface';
import { ProgressDashboard } from './components/progress-dashboard';
import { SettingsPanel } from './components/settings-panel';
import { Book, Brain, BarChart3, Settings, FileText } from 'lucide-react';
import backgroundImage from 'figma:asset/3ec3424d74b7da068a7da14ded74ccb536ff4fe7.png';

type View = 'study' | 'quiz' | 'progress' | 'settings';

export default function App() {
  const [currentView, setCurrentView] = useState<View>('study');
  const [selectedPdf, setSelectedPdf] = useState<string | null>(null);

  const sidebarItems = [
    {
      id: 'study' as const,
      label: 'Study & Chat',
      icon: Book,
      description: 'Read PDFs and chat with AI'
    },
    {
      id: 'quiz' as const,
      label: 'Practice Quiz',
      icon: Brain,
      description: 'Generate and take quizzes'
    },
    {
      id: 'progress' as const,
      label: 'Progress',
      icon: BarChart3,
      description: 'Track your learning'
    },
    {
      id: 'settings' as const,
      label: 'Settings',
      icon: Settings,
      description: 'Manage PDFs and preferences'
    }
  ];

  const renderContent = () => {
    switch (currentView) {
      case 'study':
        return <StudyInterface selectedPdf={selectedPdf} />;
      case 'quiz':
        return <QuizInterface selectedPdf={selectedPdf} />;
      case 'progress':
        return <ProgressDashboard />;
      case 'settings':
        return <SettingsPanel onPdfSelect={setSelectedPdf} selectedPdf={selectedPdf} />;
      default:
        return <StudyInterface selectedPdf={selectedPdf} />;
    }
  };

  return (
    <div className="dark h-screen flex relative">
      {/* Color Stripe Background */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url(${backgroundImage})`
        }}
      />
      
      {/* Dark overlay for better contrast */}
      <div className="absolute inset-0 bg-black/60" />
      
      {/* Content */}
      <div className="relative z-10 h-full w-full flex">
        <Sidebar
          items={sidebarItems}
          currentView={currentView}
          onViewChange={setCurrentView}
        />
        <main className="flex-1 overflow-hidden bg-background">
          {renderContent()}
        </main>
      </div>
    </div>
  );
}