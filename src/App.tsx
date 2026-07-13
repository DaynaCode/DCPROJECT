/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { AnimatePresence } from 'motion/react';
import { PageId } from './types';

// Components
import Navigation from './components/Navigation';
import Footer from './components/Footer';
import PageWrapper from './components/PageWrapper';

// Pages
import Home from './pages/Home';
import About from './pages/About';
import ServicesPage from './pages/ServicesPage';
import Portfolio from './pages/Portfolio';
import CaseStudyView from './pages/CaseStudyView';
import Contact from './pages/Contact';

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId>('home');
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);

  // Parse URL hash parameters to support sharing/routing directly if needed
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#/', '');
      if (hash) {
        const parts = hash.split('/');
        const page = parts[0] as PageId;
        const projectId = parts[1] || null;

        if (['home', 'about', 'services', 'works', 'contact', 'casestudy'].includes(page)) {
          setCurrentPage(page);
          setSelectedProjectId(projectId);
        }
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    // Initial check on mount
    handleHashChange();

    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleNavigate = (page: PageId, projectId?: string) => {
    setCurrentPage(page);
    if (projectId) {
      setSelectedProjectId(projectId);
      window.location.hash = `#/${page}/${projectId}`;
    } else {
      setSelectedProjectId(null);
      window.location.hash = `#/${page}`;
    }
  };

  const renderActivePage = () => {
    switch (currentPage) {
      case 'home':
        return <Home onNavigate={handleNavigate} />;
      case 'about':
        return <About onNavigate={handleNavigate} />;
      case 'services':
        return <ServicesPage onNavigate={handleNavigate} />;
      case 'works':
        return <Portfolio onNavigate={handleNavigate} />;
      case 'casestudy':
        return (
          <CaseStudyView
            projectId={selectedProjectId || ''}
            onNavigate={handleNavigate}
          />
        );
      case 'contact':
        return <Contact />;
      default:
        return <Home onNavigate={handleNavigate} />;
    }
  };

  return (
    <div className="w-full min-h-screen bg-brand-bg text-brand-primary flex flex-col justify-between selection:bg-brand-primary selection:text-brand-bg font-sans overflow-x-hidden antialiased">
      {/* Premium SATIN Floating Header */}
      <Navigation currentPage={currentPage} onNavigate={handleNavigate} />

      {/* Main Multi-Page Screen View Switcher with Slide Transitions */}
      <main className="flex-1 w-full">
        <AnimatePresence mode="wait">
          <PageWrapper
            key={currentPage + (selectedProjectId || '')}
            id={currentPage}
          >
            {renderActivePage()}
          </PageWrapper>
        </AnimatePresence>
      </main>

      {/* Architectural Swiss Footer */}
      <Footer onNavigate={handleNavigate} />
    </div>
  );
}
