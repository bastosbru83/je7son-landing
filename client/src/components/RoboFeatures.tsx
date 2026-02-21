import { Zap, Brain, Infinity } from 'lucide-react';

/**
 * RoboFeatures Section Component
 * Design: Minimalismo Futurista Misterioso
 * - Apresenta benefícios de forma velada
 * - Sem mencionar explicitamente "robô"
 * - Foco em capacidades e autonomia
 */

export default function RoboFeatures() {
  const features = [
    {
      icon: Zap,
      title: 'Eficiência Máxima',
      description: 'Funciona continuamente sem parar. Sem fadiga. Sem limites de tempo.',
      accent: 'text-cyan-400',
    },
    {
      icon: Brain,
      title: 'Inteligência Adaptativa',
      description: 'Aprende com cada limpeza. Otimiza rotas. Melhora constantemente.',
      accent: 'text-cyan-400',
    },
    {
      icon: Infinity,
      title: 'Totalmente Autônomo',
      description: 'Não precisa de supervisão. Funciona independentemente. Sem intervenção.',
      accent: 'text-cyan-400',
    },
  ];

  return (
    <section className="relative py-32 bg-black border-t border-gray-800">
      <div className="container max-w-6xl mx-auto px-4">
        {/* Seção de perguntas provocadoras */}
        <div className="mb-20 text-center space-y-6 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-white">
            Você Já Imaginou?
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            Uma solução que trabalha enquanto você descansa. Que nunca cansa. Que sempre melhora.
          </p>
        </div>

        {/* Grid de features */}
        <div className="grid md:grid-cols-3 gap-8 mb-20">
          {features.map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <div
                key={idx}
                className="group relative p-8 bg-gradient-to-br from-gray-900 to-black border border-gray-800 hover:border-cyan-500/50 transition-all duration-300 rounded-sm animate-slide-up"
                style={{ animationDelay: `${0.1 * (idx + 1)}s` }}
              >
                {/* Glow effect on hover */}
                <div className="absolute inset-0 bg-cyan-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-sm" />

                {/* Icon */}
                <div className={`mb-6 inline-block p-3 bg-gray-900 rounded-sm border border-gray-800 group-hover:border-cyan-500/50 transition-all duration-300 ${feature.accent}`}>
                  <Icon className="w-6 h-6" />
                </div>

                {/* Content */}
                <div className="relative z-10">
                  <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{feature.description}</p>
                </div>

                {/* Divider */}
                <div className="mt-6 h-px bg-gradient-to-r from-cyan-500/0 via-cyan-500/30 to-cyan-500/0" />
              </div>
            );
          })}
        </div>

        {/* Seção de curiosidade */}
        <div className="text-center py-16 border-t border-gray-800 animate-fade-in">
          <p className="text-gray-500 text-sm uppercase tracking-widest mb-4">Pronto para descobrir?</p>
          <h3 className="text-2xl md:text-3xl font-bold text-white">
            O Lançamento está próximo
          </h3>
        </div>
      </div>
    </section>
  );
}
