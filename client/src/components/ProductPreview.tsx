import { Play } from 'lucide-react';
import { useState } from 'react';

/**
 * Product Preview Section Component
 * Design: Minimalismo Geométrico Futurista
 * - Imagem do produto com marcador de play para vídeo
 * - Layout assimétrico com texto à esquerda
 * - Elementos geométricos decorativos
 * - Animações: fade-in, scale suave em hover
 */

export default function ProductPreview() {
  const [isHovering, setIsHovering] = useState(false);

  return (
    <section className="py-20 bg-white relative overflow-hidden">
      {/* Elementos decorativos */}
      <div className="absolute top-20 left-0 w-72 h-72 bg-[#e6d5f5] rounded-full blur-3xl opacity-20 -z-10" />
      <div className="absolute bottom-0 right-10 w-96 h-96 bg-[#a78bdb] rounded-full blur-3xl opacity-10 -z-10" />

      {/* Linhas geométricas */}
      <div className="absolute top-1/4 left-0 w-1 h-64 bg-gradient-to-b from-[#a78bdb]/30 to-transparent" />
      <div className="absolute bottom-1/4 right-0 w-1 h-64 bg-gradient-to-t from-[#a78bdb]/30 to-transparent" />

      <div className="container relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Conteúdo à esquerda */}
          <div className="space-y-8 animate-slide-up">
            <div className="space-y-4">
              <h2 className="text-4xl md:text-5xl font-bold text-[#1a1f3a] leading-tight">
                Conheça o Produto
              </h2>
              <p className="text-lg text-gray-600">
                Uma solução completa e integrada que combina eficiência, sustentabilidade e inovação em um único produto
              </p>
            </div>

            {/* Features list */}
            <div className="space-y-4">
              {[
                'Fórmula proprietária desenvolvida por especialistas',
                'Compatível com todos os equipamentos de limpeza',
                'Resultados visíveis em minutos',
                'Seguro para todas as superfícies corporativas'
              ].map((feature, index) => (
                <div key={index} className="flex items-start gap-4 animate-slide-up" style={{ animationDelay: `${0.1 * (index + 1)}s` }}>
                  <div className="flex-shrink-0 mt-1">
                    <div className="flex items-center justify-center h-6 w-6 rounded-full bg-[#a78bdb] text-white">
                      <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                  </div>
                  <p className="text-gray-700">{feature}</p>
                </div>
              ))}
            </div>

            {/* CTA Button */}
            <div className="pt-4 animate-slide-up" style={{ animationDelay: '0.5s' }}>
              <button className="inline-block px-8 py-3 rounded-xl font-semibold bg-[#a78bdb] text-white hover:bg-[#9b7ed4] transition-all duration-300 active:scale-95">
                Solicitar Demonstração
              </button>
            </div>
          </div>

          {/* Imagem do produto à direita */}
          <div
            className="relative animate-slide-up"
            style={{ animationDelay: '0.2s' }}
            onMouseEnter={() => setIsHovering(true)}
            onMouseLeave={() => setIsHovering(false)}
          >
            {/* Elemento decorativo de fundo */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#e6d5f5] to-[#a78bdb] rounded-3xl opacity-20 blur-xl" />

            {/* Container da imagem */}
            <div className="relative bg-gradient-to-br from-[#e6d5f5] via-[#d4b5e8] to-[#a78bdb] rounded-3xl p-8 shadow-2xl overflow-hidden group">
              {/* Imagem */}
              <img
                src="https://files.manuscdn.com/user_upload_by_module/session_file/310419663028532049/WjYzPeFUdmcRxDGK.png"
                alt="Je7son Product"
                className="w-full h-auto rounded-2xl object-cover transition-transform duration-500 group-hover:scale-105"
              />

              {/* Play Button Overlay */}
              <div className={`absolute inset-0 flex items-center justify-center bg-black/0 group-hover:bg-black/20 transition-all duration-300 rounded-2xl cursor-pointer ${isHovering ? 'bg-black/20' : ''}`}>
                <div className={`flex items-center justify-center w-20 h-20 rounded-full bg-white/90 shadow-lg transform transition-all duration-300 ${isHovering ? 'scale-110' : 'scale-100'}`}>
                  <Play className="w-8 h-8 text-[#a78bdb] fill-current ml-1" />
                </div>
              </div>

              {/* Elementos geométricos decorativos */}
              <div className="absolute top-4 right-4 w-12 h-12 border-2 border-white/30 rounded-lg" />
              <div className="absolute bottom-4 left-4 w-16 h-16 border-2 border-white/20 rounded-full" />
            </div>

            {/* Sombra decorativa */}
            <div className="absolute -bottom-6 -right-6 w-40 h-40 bg-[#a78bdb]/10 rounded-full blur-2xl" />
          </div>
        </div>
      </div>
    </section>
  );
}
