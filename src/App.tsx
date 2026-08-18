import React from 'react';
import { useApp } from './context/AppContext';
import { Navbar } from './components/Navbar';
import { StudentSidebar } from './components/StudentSidebar';
import { MobileBottomNav } from './components/MobileBottomNav';
import { Footer } from './components/Footer';
import { GlobalSearchModal } from './components/GlobalSearchModal';
import { AIStudentBuddyModal } from './components/AIStudentBuddyModal';

// Views
import { LandingPage } from './views/LandingPage';
import { OnboardingWizard } from './views/OnboardingWizard';
import { StudentDashboard } from './views/StudentDashboard';
import { JourneyTimelineView } from './views/JourneyTimelineView';
import { UniversitiesView } from './views/UniversitiesView';
import { CoursesView } from './views/CoursesView';
import { CourseCompareView } from './views/CourseCompareView';
import { CourseQuizView } from './views/CourseQuizView';
import { CityQuizView } from './views/CityQuizView';
import { ApplicationsView } from './views/ApplicationsView';
import { VisaHubView } from './views/VisaHubView';
import { DocumentVaultView } from './views/DocumentVaultView';
import { BudgetCalculatorView } from './views/BudgetCalculatorView';
import { ScholarshipsView } from './views/ScholarshipsView';
import { AccommodationView } from './views/AccommodationView';
import { PackingChecklistView } from './views/PackingChecklistView';
import { UkSetupGuideView } from './views/UkSetupGuideView';
import { CareerPswGuideView } from './views/CareerPswGuideView';
import { CommunityView } from './views/CommunityView';
import { AdvisorDeskView } from './views/AdvisorDeskView';
import { SavedItemsView } from './views/SavedItemsView';
import { CitiesDirectoryView } from './views/CitiesDirectoryView';

export function App() {
  const { activeView, activeRole } = useApp();

  const renderCurrentView = () => {
    switch (activeView) {
      case 'landing':
        return <LandingPage />;
      case 'onboarding':
        return <OnboardingWizard />;
      case 'dashboard':
        return <StudentDashboard />;
      case 'journey':
        return <JourneyTimelineView />;
      case 'universities':
        return <UniversitiesView />;
      case 'courses':
        return <CoursesView />;
      case 'compare':
        return <CourseCompareView />;
      case 'quiz_course':
        return <CourseQuizView />;
      case 'quiz_city':
        return <CityQuizView />;
      case 'applications':
        return <ApplicationsView />;
      case 'visa_hub':
        return <VisaHubView />;
      case 'document_vault':
        return <DocumentVaultView />;
      case 'budget_calculator':
        return <BudgetCalculatorView />;
      case 'scholarships':
        return <ScholarshipsView />;
      case 'accommodation':
        return <AccommodationView />;
      case 'packing':
        return <PackingChecklistView />;
      case 'uk_setup':
        return <UkSetupGuideView />;
      case 'career_psw':
        return <CareerPswGuideView />;
      case 'community':
        return <CommunityView />;
      case 'advisor_desk':
        return <AdvisorDeskView />;
      case 'saved_items':
        return <SavedItemsView />;
      case 'cities':
        return <CitiesDirectoryView />;
      default:
        return <StudentDashboard />;
    }
  };

  const isFullBleedView = activeView === 'landing' || activeView === 'onboarding';

  return (
    <div className="min-h-screen flex flex-col bg-[#F9F8F4] text-[#2D2926] font-sans antialiased selection:bg-[#4A6741] selection:text-white">
      {/* Global Modals */}
      <GlobalSearchModal />
      <AIStudentBuddyModal />

      {/* Main Top Navigation */}
      <Navbar />

      {/* Main Layout Container */}
      <div className="flex-1 flex w-full">
        {/* Persistent Student Sidebar for Dashboard & Functional Views */}
        {!isFullBleedView && (
          <div className="hidden lg:block">
            <StudentSidebar />
          </div>
        )}

        {/* Dynamic Content View Area */}
        <main className="flex-1 min-w-0 pb-16 lg:pb-0 bg-[#F9F8F4]">
          {renderCurrentView()}
        </main>
      </div>

      {/* Mobile Bottom Navigation Bar */}
      {!isFullBleedView && <MobileBottomNav />}

      {/* Global Footer */}
      <Footer />
    </div>
  );
}

export default App;
