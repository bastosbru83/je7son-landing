import { useState, useEffect } from 'react';

/**
 * RoboFooter Component
 * Design: Minimalismo Futurista Misterioso
 * - Contagem regressiva para lançamento
 * - Sem links de navegação
 * - Simples e focado
 */

export default function RoboFooter() {
  const [countdown, setCountdown] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const launchDate = new Date('2026-03-21').getTime();

    const timer = setInterval(() => {
      const now = new Date().getTime();
      const distance = launchDate - now;

      if (distance > 0) {
        setCountdown({
          days: Math.floor(distance / (1000 * 60 * 60 * 24)),
          hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((distance % (1000 * 60)) / 1000),
        });
      }
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <footer className="relative bg-black border-t border-gray-800 py-16">
      <div className="container max-w-6xl mx-auto px-4">
        {/* Contagem regressiva */}
        <div className="text-center">
          <p className="text-gray-500 text-sm uppercase tracking-widest mb-8">Lançamento em</p>
          <div className="grid grid-cols-4 gap-4 max-w-md mx-auto">
            {[
              { value: countdown.days, label: 'Dias' },
              { value: countdown.hours, label: 'Horas' },
              { value: countdown.minutes, label: 'Minutos' },
              { value: countdown.seconds, label: 'Segundos' },
            ].map((item, idx) => (
              <div key={idx} className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-cyan-400 font-mono">
                  {String(item.value).padStart(2, '0')}
                </div>
                <p className="text-xs text-gray-500 mt-2 uppercase tracking-wider">{item.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Copyright */}
        <div className="text-center mt-12 pt-8 border-t border-gray-800">
          <p className="text-gray-600 text-xs">
            © 2026 Je7son. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
