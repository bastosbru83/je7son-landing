import { Zap, Leaf, Lightbulb } from 'lucide-react';

/**
 * Features Section Component
 * Design: Minimalismo Geométrico Futurista
 * - Grid assimétrico com 3 cartões
 * - Ícones minimalistas com stroke fino
 * - Sombra elevada e hover effects
 * - Animações: fade-in staggered, slide-up com bounce
 */

interface Feature {
  id: number;
  title: string;
  description: string;
  icon: React.ReactNode;
  color: string;
  delay: string;
}

const features: Feature[] = [
  {
    id: 1,
    title: 'Eficiência Máxima',
    description: 'Reduz o tempo de limpeza em até 70% com nossa tecnologia avançada de otimização',
    icon: <Zap className="w-8 h-8" />,
    color: 'from-[#a78bdb] to-[#d4b5e8]',
    delay: '0s'
  },
  {
    id: 2,
    title: 'Sustentabilidade',
    description: 'Fórmulas 100% eco-friendly que protegem o meio ambiente e a saúde dos colaboradores',
    icon: <Leaf className="w-8 h-8" />,
    color: 'from-[#8b6ec7] to-[#a78bdb]',
    delay: '0.1s'
  },
  {
    id: 3,
    title: 'Inovação Tech',
    description: 'Integração com IA para análise inteligente e otimização contínua de processos',
    icon: <Lightbulb className="w-8 h-8" />,
    color: 'from-[#6a47aa] to-[#8b6ec7]',
    delay: '0.2s'
  }
];

export default function Features() {
  return (
    <section className="py-20 bg-[#f5f3f0] relative overflow-hidden">
      {/* Elemento decorativo de fundo */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#e6d5f5] rounded-full blur-3xl opacity-30 -z-10" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#e6d5f5] rounded-full blur-3xl opacity-20 -z-10" />

      <div className="container relative z-10">
        {/* Header */}
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold text-[#1a1f3a] animate-slide-up">
            Benefícios Principais
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto animate-slide-up" style={{ animationDelay: '0.1s' }}>
            Descubra como Je7son revoluciona a limpeza corporativa com tecnologia de ponta
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-8 lg:gap-10">
          {features.map((feature, index) => (
            <div
              key={feature.id}
              className="group animate-slide-up"
              style={{ animationDelay: feature.delay }}
            >
              <div className="je7son-card h-full hover:border-[#a78bdb] hover:shadow-2xl">
                {/* Icon Container */}
                <div className={`inline-flex items-center justify-center w-16 h-16 rounded-xl bg-gradient-to-br ${feature.color} text-white mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  {feature.icon}
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold text-[#1a1f3a] mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>

                {/* Decorative line */}
                <div className="mt-6 h-1 w-12 bg-gradient-to-r from-[#a78bdb] to-transparent rounded-full group-hover:w-full transition-all duration-300" />
              </div>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="je7son-section-divider" />
      </div>
    </section>
  );
}
