import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { CheckCircle2 } from 'lucide-react';

/**
 * Hero Section Component
 * Design: Minimalismo Geométrico Futurista
 * - Gradient background com lavanda→azul meia-noite
 * - Título em Poppins Bold, subtítulo em Inter Regular
 * - Formulário de inscrição para acesso antecipado
 * - Animações: fade-in staggered, pulse em CTA
 */

export default function Hero() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    // Simular envio do formulário
    setTimeout(() => {
      setSubmitted(true);
      setLoading(false);
      setEmail('');
      
      // Reset após 5 segundos
      setTimeout(() => {
        setSubmitted(false);
      }, 5000);
    }, 800);
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 pb-20">
      {/* Background com gradiente e elementos geométricos */}
      <div className="absolute inset-0 je7son-gradient -z-10" />
      <div className="absolute inset-0 bg-black/20 -z-10" />
      
      {/* Elementos geométricos flutuantes */}
      <div className="absolute top-10 right-10 w-32 h-32 bg-white/10 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-20 left-10 w-40 h-40 bg-white/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
      
      {/* Linhas geométricas diagonais */}
      <div className="absolute top-0 left-1/4 w-1 h-96 bg-gradient-to-b from-white/20 to-transparent rotate-45" />
      <div className="absolute bottom-0 right-1/4 w-1 h-96 bg-gradient-to-t from-white/20 to-transparent rotate-45" />

      <div className="container relative z-10 max-w-4xl mx-auto px-4">
        <div className="text-center space-y-8 animate-fade-in">
          {/* Logo/Marca */}
          <div className="inline-block mb-4">
            <div className="px-4 py-2 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 text-slate-900 text-sm font-semibold animate-slide-up" style={{ animationDelay: '0.1s' }}>
              🚀 Lançamento em Breve
            </div>
          </div>

          {/* Título Principal */}
          <h1 className="text-5xl md:text-7xl font-bold text-slate-900 leading-tight animate-slide-up" style={{ animationDelay: '0.2s' }}>
            Je7son
          </h1>

          {/* Subtítulo */}
          <p className="text-xl md:text-2xl text-slate-900 max-w-2xl mx-auto leading-relaxed animate-slide-up" style={{ animationDelay: '0.3s' }}>
            A solução inovadora de limpeza corporativa que transforma a forma como você cuida do seu espaço de trabalho
          </p>

          {/* Descrição */}
          <p className="text-lg text-slate-800 max-w-xl mx-auto animate-slide-up" style={{ animationDelay: '0.4s' }}>
            Tecnologia avançada, eficiência máxima e sustentabilidade garantida para empresas modernas
          </p>

          {/* Formulário de Inscrição */}
          <div className="mt-12 animate-slide-up" style={{ animationDelay: '0.5s' }}>
            {submitted ? (
              <div className="flex items-center justify-center gap-3 p-6 bg-white/20 backdrop-blur-sm rounded-xl border border-white/30">
                <CheckCircle2 className="w-6 h-6 text-white" />
                <div className="text-white">
                  <p className="font-semibold">Obrigado!</p>
                  <p className="text-sm text-white/80">Você receberá um email em breve com mais informações</p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                <Input
                  type="email"
                  placeholder="seu@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="flex-1 px-6 py-3 rounded-xl bg-white/95 text-[#1a1f3a] placeholder-gray-400 border-0 focus:ring-2 focus:ring-[#a78bdb] focus:ring-offset-0"
                />
                <Button
                  type="submit"
                  disabled={loading}
                  className="whitespace-nowrap px-8 py-3 rounded-xl font-semibold bg-[#a78bdb] text-white hover:bg-[#9b7ed4] transition-all duration-300 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? 'Enviando...' : 'Acessar Antecipado'}
                </Button>
              </form>
            )}
          </div>

          {/* Badges de confiança */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mt-16 text-slate-800 text-sm animate-slide-up" style={{ animationDelay: '0.6s' }}>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-white/60" />
              <span>Tecnologia Patenteada</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-white/60" />
              <span>Certificado ISO</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-white/60" />
              <span>100% Eco-Friendly</span>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/40 rounded-full flex items-center justify-center">
          <div className="w-1 h-2 bg-white/60 rounded-full animate-pulse" />
        </div>
      </div>
    </section>
  );
}
