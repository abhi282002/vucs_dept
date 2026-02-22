'use client';

import { useState } from 'react';

import Header from '@/components/header';

import Sidebar from '@/components/sidebar';

import Hero from '@/components/hero';
import FeaturesSection from '@/components/features-section';
import TeachersSection from '@/components/teacher-section';

//import Footer from '@/components/footer';

import MemoriesSection from '@/components/memories-section';

export default function Page() {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className="flex h-screen bg-background">
      {/* Sidebar */}
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Navigation */}
        <Header
          sidebarOpen={sidebarOpen}
          onToggleSidebar={() => setSidebarOpen(!sidebarOpen)}
        />

        {/* Scrollable Content */}
        <main className="flex-1 overflow-y-auto">
          <Hero />
          <FeaturesSection />
          <TeachersSection />
          {/* Memories/Events Section */}
          <MemoriesSection />
        </main>

        {/* Footer */}
      </div>
    </div>
  );
}
