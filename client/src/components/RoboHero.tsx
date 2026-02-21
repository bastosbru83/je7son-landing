import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { CheckCircle2 } from 'lucide-react';

/**
 * RoboHero Section Component
 * Design: Minimalismo Futurista Misterioso
 * - Fundo preto com linhas geométricas
 * - Tipografia oversized em branco
 * - Comunicação misteriosa que gera curiosidade
 * - Formulário minimalista para capturar emails
 */

export default function RoboHero() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    setTimeout(() => {
      setSubmitted(true);
      setLoading(false);
      setEmail('');
      
      setTimeout(() => {
        setSubmitted(false);
      }, 5000);
    }, 800);
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 pb-20 bg-black">
      {/* Linhas geométricas animadas */}
      <div className="absolute top-0 left-1/4 w-1 h-full bg-gradient-to-b from-cyan-500/30 via-transparent to-transparent opacity-50" />
      <div className="absolute top-0 right-1/3 w-1 h-full bg-gradient-to-b from-cyan-500/20 via-transparent to-transparent opacity-30" />
      
      {/* Elementos circulares flutuantes */}
      <div className="absolute top-20 right-10 w-64 h-64 bg-cyan-500/5 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-40 left-10 w-80 h-80 bg-cyan-500/3 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }} />

      <div className="container relative z-10 max-w-5xl mx-auto px-4">
        <div className="text-center space-y-12 animate-fade-in">
          {/* Subtítulo pequeno */}
          <div className="inline-block mb-4">
            <div className="px-4 py-2 rounded-sm border border-cyan-500/40 text-cyan-400 text-xs font-semibold uppercase tracking-widest animate-slide-up" style={{ animationDelay: '0.1s' }}>
              ⚡ Em Breve
            </div>
          </div>

          {/* Título Principal Oversized */}
          <h1 className="text-6xl md:text-8xl font-bold text-white leading-tight animate-slide-up tracking-tighter" style={{ animationDelay: '0.2s' }}>
            O Futuro<br />da Limpeza
          </h1>

          {/* Perguntas provocadoras */}
          <div className="space-y-6 max-w-3xl mx-auto animate-slide-up" style={{ animationDelay: '0.3s' }}>
            <p className="text-xl md:text-2xl text-gray-300 leading-relaxed">
              Cansado de limpar manualmente?
            </p>
            <p className="text-lg md:text-xl text-gray-400">
              E se você nunca mais tivesse que se preocupar com limpeza?
            </p>
            <p className="text-base md:text-lg text-gray-500">
              Imagine um espaço sempre limpo. Sem esforço. Sem interrupções. 24/7.
            </p>
          </div>

          {/* Formulário de Inscrição */}
          <div className="mt-16 animate-slide-up" style={{ animationDelay: '0.4s' }}>
            {submitted ? (
              <div className="flex items-center justify-center gap-3 p-6 bg-cyan-500/10 rounded-sm border border-cyan-500/30">
                <CheckCircle2 className="w-6 h-6 text-cyan-400" />
                <div className="text-white">
                  <p className="font-semibold">Você está na lista!</p>
                  <p className="text-sm text-gray-400">Você receberá um email assim que lançarmos</p>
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
                  className="flex-1 px-6 py-3 rounded-sm bg-white/5 text-white placeholder-gray-600 border border-gray-700 focus:ring-2 focus:ring-cyan-500 focus:ring-offset-0 focus:border-transparent"
                />
                <Button
                  type="submit"
                  disabled={loading}
                  className="whitespace-nowrap px-8 py-3 rounded-sm font-semibold bg-cyan-500 text-black hover:bg-cyan-400 transition-all duration-300 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-cyan-500/20"
                >
                  {loading ? 'Enviando...' : 'Notifique-me'}
                </Button>
              </form>
            )}
          </div>

          {/* Benefícios velados */}
          <div className="grid grid-cols-3 gap-4 mt-20 text-center animate-slide-up" style={{ animationDelay: '0.5s' }}>
            <div>
              <div className="text-2xl font-bold text-cyan-400">24/7</div>
              <p className="text-xs text-gray-500 mt-2">Funciona sempre</p>
            </div>
            <div>
              <div className="text-2xl font-bold text-cyan-400">AI</div>
              <p className="text-xs text-gray-500 mt-2">Inteligência Artificial</p>
            </div>
            <div>
              <div className="text-2xl font-bold text-cyan-400">∞</div>
              <p className="text-xs text-gray-500 mt-2">Autônomo</p>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border border-gray-700 rounded-full flex items-center justify-center">
          <div className="w-1 h-2 bg-cyan-500/60 rounded-full animate-pulse" />
        </div>
      </div>
    </section>
  );
}
