import React, { useState } from 'react';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { Curriculum } from './components/Curriculum';
import { ProfessionalDev } from './components/ProfessionalDev';
import { Testimonials } from './components/Testimonials';
import { StructureSection } from './components/StructureSection';
import { FAQ } from './components/FAQ';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { Logo } from './components/Logo';
import { Assistant } from './components/Assistant';
import { CategoriesSection } from './components/CategoriesSection';
import { CorporateLectures } from './components/CorporateLectures';
import { ResumeSection } from './components/ResumeSection';
import { FileText } from 'lucide-react';

function App() {
  const [showResumes, setShowResumes] = useState(false);

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    if (showResumes) {
      setShowResumes(false);
      // Wait for re-render then scroll
      setTimeout(() => {
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 100);
      return;
    }
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-black text-white selection:bg-red-600 selection:text-white">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 w-full z-50 bg-black/80 backdrop-blur-md border-b border-white/10">
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          <div onClick={() => setShowResumes(false)} className="cursor-pointer">
            <Logo className="origin-left" />
          </div>

          <div className="hidden md:flex items-center gap-8">
            {!showResumes && (
              <>
                <a
                  href="#escola"
                  onClick={(e) => scrollToSection(e, 'escola')}
                  className="text-sm font-bold uppercase tracking-widest hover:text-red-600 transition-colors cursor-pointer"
                >
                  Escola
                </a>
                <a
                  href="#treinamento"
                  onClick={(e) => scrollToSection(e, 'treinamento')}
                  className="text-sm font-bold uppercase tracking-widest hover:text-red-600 transition-colors cursor-pointer"
                >
                  Treinamento
                </a>
                <a
                  href="#palestras"
                  onClick={(e) => scrollToSection(e, 'palestras')}
                  className="text-sm font-bold uppercase tracking-widest hover:text-blue-500 transition-colors cursor-pointer"
                >
                  Palestras
                </a>
                <a
                  href="#depoimentos"
                  onClick={(e) => scrollToSection(e, 'depoimentos')}
                  className="text-sm font-bold uppercase tracking-widest hover:text-white transition-colors cursor-pointer"
                >
                  Depoimentos
                </a>
                <a
                  href="#estrutura"
                  onClick={(e) => scrollToSection(e, 'estrutura')}
                  className="text-sm font-bold uppercase tracking-widest hover:text-red-600 transition-colors cursor-pointer"
                >
                  Estrutura
                </a>
                <a
                  href="#matricula"
                  onClick={(e) => scrollToSection(e, 'matricula')}
                  className="text-sm font-bold uppercase tracking-widest text-red-600 hover:text-white transition-colors cursor-pointer"
                >
                  Matrícula
                </a>
              </>
            )}

            <button
              onClick={() => setShowResumes(!showResumes)}
              className={`flex items-center gap-2 px-4 py-2 rounded border transition-all text-sm font-bold uppercase tracking-widest ${showResumes
                ? 'bg-red-600 border-red-600 text-white'
                : 'border-white/20 hover:border-red-600 hover:text-red-600'
                }`}
            >
              <FileText size={16} />
              Currículos
            </button>
          </div>
        </div>
      </nav>

      {showResumes ? (
        <ResumeSection onBack={() => setShowResumes(false)} />
      ) : (
        <main>
          {/* Section 1 */}
          <Hero />

          {/* Section 2 */}
          <AboutSection />

          {/* Section 3 */}
          <Curriculum />

          {/* Logos Carousel */}
          <CategoriesSection />

          {/* Section 4 */}
          <ProfessionalDev />

          {/* New Corporate Section */}
          <CorporateLectures />

          {/* Section 5 */}
          <Testimonials />

          {/* Section 6 & 9 (CTA) */}
          <ContactSection />

          {/* Section 7 */}
          <StructureSection />

          {/* Section 8 */}
          <FAQ />
        </main>
      )}

      <Footer />
      <Assistant />
    </div>
  );
}

export default App;