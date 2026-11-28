import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { AuthorSection } from './components/AuthorSection';
import { AILabSection } from './components/AILabSection';
import { SphereEcosystemSection } from './components/SphereEcosystemSection';
import { BooksSection } from './components/BooksSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ProjectDetailModal } from './components/ProjectDetailModal';
import { AIProject, SphereProduct } from './types';

export default function App() {
  const [selectedAIProject, setSelectedAIProject] = useState<AIProject | null>(null);
  const [selectedSphereProduct, setSelectedSphereProduct] = useState<SphereProduct | null>(null);

  return (
    <div className="min-h-screen bg-[#070709] text-zinc-100 font-sans selection:bg-violet-600 selection:text-white">
      <Navbar />

      <main>
        <HeroSection />
        <AboutSection />
        <AuthorSection />
        <AILabSection
          onSelectProject={(project) => {
            setSelectedSphereProduct(null);
            setSelectedAIProject(project);
          }}
        />
        <SphereEcosystemSection
          onSelectProduct={(product) => {
            setSelectedAIProject(null);
            setSelectedSphereProduct(product);
          }}
        />
        <BooksSection />
        <ContactSection />
      </main>

      <Footer />

      <ProjectDetailModal
        aiProject={selectedAIProject}
        sphereProduct={selectedSphereProduct}
        onClose={() => {
          setSelectedAIProject(null);
          setSelectedSphereProduct(null);
        }}
      />
    </div>
  );
}
