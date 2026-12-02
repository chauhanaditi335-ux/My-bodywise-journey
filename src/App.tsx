import React from 'react';
import { JourneyProvider, useJourney } from './context/JourneyContext';
import { WelcomePage } from './components/WelcomePage';
import { AppShell } from './components/AppShell';
import { DashboardView } from './components/DashboardView';
import { MyProductsView } from './components/MyProductsView';
import { ProgressTrackerView } from './components/ProgressTrackerView';
import { MyRoutineView } from './components/MyRoutineView';
import { ProductGuideView } from './components/ProductGuideView';
import { ProgressHistoryView } from './components/ProgressHistoryView';
import { ProfileView } from './components/ProfileView';
import { ProductDetailModal } from './components/ProductDetailModal';
import { OnboardingModal } from './components/OnboardingModal';
import { ImportProductModal } from './components/ImportProductModal';
import { SupportWidget } from './components/SupportWidget';
import { ToastContainer } from './components/ToastContainer';

const JourneyRouter: React.FC = () => {
  const { currentView } = useJourney();

  const renderWorkspaceContent = () => {
    switch (currentView) {
      case 'dashboard':
        return <DashboardView />;
      case 'products':
        return <MyProductsView />;
      case 'tracker':
        return <ProgressTrackerView />;
      case 'routine':
        return <MyRoutineView />;
      case 'guide':
        return <ProductGuideView />;
      case 'history':
        return <ProgressHistoryView />;
      case 'profile':
        return <ProfileView />;
      default:
        return <DashboardView />;
    }
  };

  return (
    <>
      {currentView === 'welcome' ? (
        <WelcomePage />
      ) : (
        <AppShell>{renderWorkspaceContent()}</AppShell>
      )}
      <ProductDetailModal />
      <OnboardingModal />
      <ImportProductModal />
      <SupportWidget />
      <ToastContainer />
    </>
  );
};

export default function App() {
  return (
    <JourneyProvider>
      <JourneyRouter />
    </JourneyProvider>
  );
}
