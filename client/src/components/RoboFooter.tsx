import { Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';
import { useState, useEffect } from 'react';

/**
 * RoboFooter Component
 * Design: Minimalismo Futurista Misterioso
 * - Contagem regressiva para lançamento
 * - Links sociais
 * - Informações de contato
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

  const socialLinks = [
    { icon: Facebook, label: 'Facebook', href: '#' },
    { icon: Twitter, label: 'Twitter', href: '#' },
    { icon: Linkedin, label: 'LinkedIn', href: '#' },
    { icon: Instagram, label: 'Instagram', href: '#' },
  ];

  return (
    <footer className="relative bg-black border-t border-gray-800 py-16">
      <div className="container max-w-6xl mx-auto px-4">
        {/* Contagem regressiva */}
        <div className="mb-16 text-center">
          <p className="text-gray-500 text-sm uppercase tracking-widest mb-6">Lançamento em</p>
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

        {/* Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-gray-700 to-transparent mb-12" />

        {/* Main footer content */}
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <h3 className="text-xl font-bold text-white mb-4">Je7son</h3>
            <p className="text-gray-500 text-sm">
              O futuro da limpeza corporativa. Autônomo. Inteligente. Sempre ativo.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-widest">Links</h4>
            <ul className="space-y-2">
              {['Sobre', 'Contato', 'Privacidade', 'Termos'].map((link) => (
                <li key={link}>
                  <a href="#" className="text-gray-500 hover:text-cyan-400 transition-colors text-sm">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contato */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-widest">Contato</h4>
            <a href="mailto:contato@je7son.com" className="text-gray-500 hover:text-cyan-400 transition-colors text-sm">
              contato@je7son.com
            </a>
            <p className="text-gray-600 text-xs mt-4">Disponível de segunda a sexta, 9h às 18h</p>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-gray-700 to-transparent mb-8" />

        {/* Social links and copyright */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Social */}
          <div className="flex gap-4">
            {socialLinks.map((social) => {
              const Icon = social.icon;
              return (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="p-2 border border-gray-700 hover:border-cyan-500 text-gray-500 hover:text-cyan-400 transition-all duration-300 rounded-sm"
                >
                  <Icon className="w-5 h-5" />
                </a>
              );
            })}
          </div>

          {/* Copyright */}
          <div className="text-center md:text-right">
            <p className="text-gray-600 text-xs">
              © 2026 Je7son. Todos os direitos reservados.
            </p>
            <p className="text-gray-700 text-xs mt-1">Feito com inovação e sustentabilidade</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
