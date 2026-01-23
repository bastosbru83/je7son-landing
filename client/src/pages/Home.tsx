import Hero from '@/components/Hero';
import Features from '@/components/Features';
import ProductPreview from '@/components/ProductPreview';
import Testimonials from '@/components/Testimonials';
import Footer from '@/components/Footer';

/**
 * Home Page - Je7son Landing Page
 * Design: Minimalismo Geométrico Futurista
 * 
 * Estrutura:
 * 1. Hero Section - Apresentação principal com CTA
 * 2. Features - Grid de 3 benefícios principais
 * 3. Product Preview - Prévia do produto com marcador de vídeo
 * 4. Testimonials - Carrossel com 3 depoimentos
 * 5. Footer - Links sociais e informações de contato
 */

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-[#f5f3f0]">
      {/* Navigation Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-[#e8e6e3] shadow-sm">
        <div className="container flex items-center justify-between py-4">
          <div className="text-2xl font-bold je7son-text-gradient">
            Je7son
          </div>
          <nav className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-gray-600 hover:text-[#a78bdb] transition-colors">
              Benefícios
            </a>
            <a href="#product" className="text-gray-600 hover:text-[#a78bdb] transition-colors">
              Produto
            </a>
            <a href="#testimonials" className="text-gray-600 hover:text-[#a78bdb] transition-colors">
              Depoimentos
            </a>
            <button className="je7son-button-primary text-sm">
              Contato
            </button>
          </nav>
          <button className="md:hidden p-2 rounded-lg hover:bg-gray-100">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        <Hero />
        <Features />
        <ProductPreview />
        <Testimonials />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
