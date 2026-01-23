import { Facebook, Twitter, Linkedin, Instagram, Mail } from 'lucide-react';

/**
 * Footer Component
 * Design: Minimalismo Geométrico Futurista
 * - Background gradiente
 * - Links sociais com ícones
 * - Informações de contato
 * - Copyright e links legais
 */

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    {
      name: 'Facebook',
      icon: Facebook,
      url: '#',
      color: 'hover:text-[#1877F2]'
    },
    {
      name: 'Twitter',
      icon: Twitter,
      url: '#',
      color: 'hover:text-[#1DA1F2]'
    },
    {
      name: 'LinkedIn',
      icon: Linkedin,
      url: '#',
      color: 'hover:text-[#0A66C2]'
    },
    {
      name: 'Instagram',
      icon: Instagram,
      url: '#',
      color: 'hover:text-[#E4405F]'
    }
  ];

  const footerLinks = [
    { label: 'Sobre', url: '#' },
    { label: 'Contato', url: '#' },
    { label: 'Privacidade', url: '#' },
    { label: 'Termos', url: '#' }
  ];

  return (
    <footer className="relative bg-gradient-to-b from-[#1a1f3a] to-[#0f1419] text-white overflow-hidden">
      {/* Elementos decorativos */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#a78bdb]/10 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#a78bdb]/5 rounded-full blur-3xl -z-10" />

      {/* Linhas geométricas */}
      <div className="absolute top-0 left-1/4 w-1 h-32 bg-gradient-to-b from-[#a78bdb]/30 to-transparent" />
      <div className="absolute bottom-0 right-1/4 w-1 h-32 bg-gradient-to-t from-[#a78bdb]/30 to-transparent" />

      <div className="container relative z-10 py-16">
        {/* Main Footer Content */}
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          {/* Brand Section */}
          <div className="space-y-4 animate-slide-up">
            <h3 className="text-2xl font-bold text-white">Je7son</h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              Transformando a limpeza corporativa através de inovação, eficiência e sustentabilidade.
            </p>
            <div className="flex gap-4 pt-4">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.name}
                    href={social.url}
                    aria-label={social.name}
                    className={`p-2 rounded-lg bg-white/10 text-gray-300 transition-all duration-300 hover:bg-white/20 ${social.color}`}
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4 animate-slide-up" style={{ animationDelay: '0.1s' }}>
            <h4 className="font-semibold text-white text-lg">Navegação</h4>
            <ul className="space-y-2">
              {footerLinks.slice(0, 2).map((link) => (
                <li key={link.label}>
                  <a
                    href={link.url}
                    className="text-gray-400 hover:text-[#a78bdb] transition-colors duration-300"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal Links */}
          <div className="space-y-4 animate-slide-up" style={{ animationDelay: '0.2s' }}>
            <h4 className="font-semibold text-white text-lg">Legal</h4>
            <ul className="space-y-2">
              {footerLinks.slice(2).map((link) => (
                <li key={link.label}>
                  <a
                    href={link.url}
                    className="text-gray-400 hover:text-[#a78bdb] transition-colors duration-300"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Section */}
          <div className="space-y-4 animate-slide-up" style={{ animationDelay: '0.3s' }}>
            <h4 className="font-semibold text-white text-lg">Contato</h4>
            <a
              href="mailto:contato@je7son.com"
              className="flex items-center gap-2 text-gray-400 hover:text-[#a78bdb] transition-colors duration-300"
            >
              <Mail className="w-5 h-5" />
              <span>contato@je7son.com</span>
            </a>
            <p className="text-gray-400 text-sm">
              Disponível de segunda a sexta, 9h às 18h
            </p>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-[#a78bdb]/30 to-transparent my-8" />

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 text-gray-400 text-sm animate-slide-up" style={{ animationDelay: '0.4s' }}>
          <p>
            © {currentYear} Je7son. Todos os direitos reservados.
          </p>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-[#a78bdb]" />
              Feito com inovação
            </span>
            <span className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-[#a78bdb]" />
              Sustentável
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
