import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';

/**
 * Testimonials Carousel Component
 * Design: Minimalismo Geométrico Futurista
 * - Carrossel com 3 depoimentos
 * - Navegação com botões e indicadores
 * - Animações: fade-in, slide suave
 */

interface Testimonial {
  id: number;
  name: string;
  role: string;
  company: string;
  quote: string;
  rating: number;
  delay: string;
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: 'Maria Silva',
    role: 'Gerente de Facilities',
    company: 'TechCorp Brasil',
    quote: 'Je7son revolucionou a forma como gerenciamos a limpeza dos nossos escritórios. A eficiência aumentou 70% e nossos colaboradores adoram a sustentabilidade da solução.',
    rating: 5,
    delay: '0s'
  },
  {
    id: 2,
    name: 'Carlos Mendes',
    role: 'Diretor Operacional',
    company: 'Global Services',
    quote: 'Implementamos Je7son em todas as nossas unidades. Os resultados foram imediatos: redução de custos, satisfação dos clientes aumentada e conformidade total com normas ambientais.',
    rating: 5,
    delay: '0.1s'
  },
  {
    id: 3,
    name: 'Ana Costa',
    role: 'Coordenadora de Sustentabilidade',
    company: 'EcoBuilding Ltda',
    quote: 'Finalmente encontramos uma solução que alinha eficiência operacional com responsabilidade ambiental. Je7son é o futuro da limpeza corporativa.',
    rating: 5,
    delay: '0.2s'
  }
];

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);

  useEffect(() => {
    if (!autoPlay) return;

    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [autoPlay]);

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
    setAutoPlay(false);
  };

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
    setAutoPlay(false);
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    setAutoPlay(false);
  };

  return (
    <section className="py-20 bg-[#f5f3f0] relative overflow-hidden">
      {/* Elementos decorativos */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#e6d5f5] rounded-full blur-3xl opacity-20 -z-10" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#a78bdb] rounded-full blur-3xl opacity-10 -z-10" />

      <div className="container relative z-10">
        {/* Header */}
        <div className="text-center mb-16 space-y-4 animate-slide-up">
          <h2 className="text-4xl md:text-5xl font-bold text-[#1a1f3a]">
            Depoimentos de Clientes
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Veja o que empresas líderes estão dizendo sobre Je7son
          </p>
        </div>

        {/* Carousel Container */}
        <div className="relative max-w-4xl mx-auto">
          {/* Slides */}
          <div className="relative h-96 md:h-80 overflow-hidden rounded-3xl">
            {testimonials.map((testimonial, index) => (
              <div
                key={testimonial.id}
                className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
                  index === currentIndex ? 'opacity-100' : 'opacity-0'
                }`}
              >
                <div className="je7son-card h-full flex flex-col justify-between">
                  {/* Stars */}
                  <div className="flex gap-1 mb-4">
                    {Array.from({ length: testimonial.rating }).map((_, i) => (
                      <Star
                        key={i}
                        className="w-5 h-5 fill-[#a78bdb] text-[#a78bdb]"
                      />
                    ))}
                  </div>

                  {/* Quote */}
                  <p className="text-lg text-gray-700 leading-relaxed mb-8 italic">
                    "{testimonial.quote}"
                  </p>

                  {/* Author */}
                  <div className="border-t border-[#e8e6e3] pt-6">
                    <p className="font-semibold text-[#1a1f3a] text-lg">
                      {testimonial.name}
                    </p>
                    <p className="text-gray-600 text-sm">
                      {testimonial.role} • {testimonial.company}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Navigation Buttons */}
          <div className="flex items-center justify-between mt-8 px-4">
            <button
              onClick={goToPrevious}
              className="p-3 rounded-full bg-white border-2 border-[#a78bdb] text-[#a78bdb] hover:bg-[#a78bdb] hover:text-white transition-all duration-300 shadow-lg hover:shadow-xl"
              aria-label="Depoimento anterior"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            {/* Indicators */}
            <div className="flex gap-3">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToSlide(index)}
                  className={`h-3 rounded-full transition-all duration-300 ${
                    index === currentIndex
                      ? 'bg-[#a78bdb] w-8'
                      : 'bg-[#d4b5e8] w-3 hover:bg-[#a78bdb]'
                  }`}
                  aria-label={`Ir para depoimento ${index + 1}`}
                />
              ))}
            </div>

            <button
              onClick={goToNext}
              className="p-3 rounded-full bg-white border-2 border-[#a78bdb] text-[#a78bdb] hover:bg-[#a78bdb] hover:text-white transition-all duration-300 shadow-lg hover:shadow-xl"
              aria-label="Próximo depoimento"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>

          {/* Auto-play indicator */}
          <div className="text-center mt-6 text-sm text-gray-500">
            {autoPlay && 'Passando automaticamente...'}
          </div>
        </div>

        {/* Divider */}
        <div className="je7son-section-divider" />
      </div>
    </section>
  );
}
