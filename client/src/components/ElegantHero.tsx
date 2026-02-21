import { useState } from "react";
import { Mail, Check, Zap, Droplet, Sparkles } from "lucide-react";

export default function ElegantHero() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email) {
      setError("Por favor, insira seu email");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Email inválido");
      return;
    }

    setSubmitted(true);
    setEmail("");
    setError("");

    setTimeout(() => {
      setSubmitted(false);
    }, 5000);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-white px-4 py-12 relative overflow-hidden">
      {/* Decorative Tech Elements - Top Right */}
      <div className="absolute top-10 right-10 opacity-10 pointer-events-none">
        <div className="w-40 h-40 border border-gray-400 rounded-full" />
        <div className="w-32 h-32 border border-gray-400 rounded-full absolute top-5 right-5" />
      </div>

      {/* Decorative Tech Elements - Bottom Left */}
      <div className="absolute bottom-10 left-10 opacity-10 pointer-events-none">
        <div className="w-32 h-32 border-2 border-gray-400" style={{ transform: 'rotate(45deg)' }} />
        <div className="w-24 h-24 border-2 border-gray-400 absolute bottom-5 left-5" style={{ transform: 'rotate(45deg)' }} />
      </div>

      {/* Background Image */}
      <div 
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage: 'url(https://private-us-east-1.manuscdn.com/sessionFile/YdpIky3lX7tF5ZnPfBmiXt/sandbox/sGuiYBWeBJgOwAKujhDQO4-img-1_1771678630000_na1fn_ZWxsZ2FudC1oZXJvLWJn.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvWWRwSWt5M2xYN3RGNVpuUGZCbWlYdC9zYW5kYm94L3NHdWlZQldlQkpnT3dBS3VqaERRTzQtaW1nLTFfMTc3MTY3ODYzMDAwMF9uYTFmbl9aV3hsWjJGdWRDMW9aWEp2TFdKbi5wbmc~eC1vc3MtcHJvY2Vzcz1pbWFnZS9yZXNpemUsd18xOTIwLGhfMTkyMC9mb3JtYXQsd2VicC9xdWFsaXR5LHFfODAiLCJDb25kaXRpb24iOnsiRGF0ZUxlc3NUaGFuIjp7IkFXUzpFcG9jaFRpbWUiOjE3OTg3NjE2MDB9fX1dfQ__&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=vQDy8ANHzVQvLp7DRqrTfyB8TBjbHRK3yaCrxJ8IfWUVeHCuMq375AuHImcKO-TBqMZLIHtPYPcN1jQqwLxDhqGmNl7SsN4bBXNF~VFlQcBwb2vRXjV9dmAYVCHJZqWrlrN34gFv6llWQuSnLw9GsZbYqMF2BpCPCD2OwVU4h6uzRKEhS84JkwEhQ~Vsi-G2LmGjeaqjecHljK3EiHWB2s9dAWKuy5V0OMKLrzXt8HFq14RUnn7nAfABoTjE6~8G~53EExYvqqXAUdPPBYHGDjMkflXGtM0aZNG10Z0zeShPn6hNg~He6B6C34nim2XzCOTLpwCMsF~4U38fQkl6eg__)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-2xl w-full text-center">
        {/* Tech Icons Row - Representing Cleaning & Technology */}
        <div className="flex justify-center gap-8 mb-8 fade-in">
          <div className="flex flex-col items-center gap-2">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-100 to-blue-50 flex items-center justify-center">
              <Zap className="w-6 h-6 text-blue-600" />
            </div>
            <span className="text-xs text-gray-600 font-medium">Inteligência</span>
          </div>
          <div className="flex flex-col items-center gap-2">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-emerald-100 to-emerald-50 flex items-center justify-center">
              <Droplet className="w-6 h-6 text-emerald-600" />
            </div>
            <span className="text-xs text-gray-600 font-medium">Limpeza</span>
          </div>
          <div className="flex flex-col items-center gap-2">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-100 to-purple-50 flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-purple-600" />
            </div>
            <span className="text-xs text-gray-600 font-medium">Inovação</span>
          </div>
        </div>

        {/* Headline */}
        <h1 className="elegant-serif text-5xl md:text-6xl lg:text-7xl text-gray-900 mb-6 fade-in-delay-1 leading-tight">
          Algo Novo Está Chegando
        </h1>

        {/* Subheadline */}
        <p className="elegant-sans text-lg md:text-xl text-gray-600 mb-12 fade-in-delay-2 max-w-lg mx-auto leading-relaxed">
          Prepare-se para descobrir uma solução que vai transformar tudo o que você conhece.
        </p>

        {/* Form */}
        <form onSubmit={handleSubmit} className="fade-in-delay-3 mb-8">
          <div className="flex flex-col sm:flex-row gap-3 mb-4">
            <div className="flex-1 relative">
              <input
                type="email"
                placeholder="seu@email.com"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setError("");
                }}
                className="elegant-input w-full"
              />
              <Mail className="absolute right-3 top-3 text-gray-400 w-5 h-5 pointer-events-none" />
            </div>
            <button
              type="submit"
              className="elegant-button whitespace-nowrap"
            >
              Inscrever-se
            </button>
          </div>
          
          {error && (
            <p className="text-red-500 text-sm">{error}</p>
          )}

          {submitted && (
            <div className="bg-green-50 border border-green-200 rounded text-green-700 px-4 py-3 flex items-center gap-2">
              <Check className="w-5 h-5" />
              <span>Obrigado! Você receberá novidades em breve.</span>
            </div>
          )}
        </form>

        {/* Divider */}
        <div className="flex items-center gap-4 mb-8 fade-in-delay-4">
          <div className="flex-1 h-px bg-gray-300" />
          <span className="text-gray-500 text-sm elegant-sans">Sem spam, apenas novidades</span>
          <div className="flex-1 h-px bg-gray-300" />
        </div>

        {/* Accent Visual */}
        <div className="fade-in-delay-4 flex justify-center">
          <img 
            src="https://private-us-east-1.manuscdn.com/sessionFile/YdpIky3lX7tF5ZnPfBmiXt/sandbox/sGuiYBWeBJgOwAKujhDQO4-img-2_1771678623000_na1fn_ZWxlZ2FudC1hY2NlbnQtdmlzdWFs.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvWWRwSWt5M2xYN3RGNVpuUGZCbWlYdC9zYW5kYm94L3NHdWlZQldlQkpnT3dBS3VqaERRTzQtaW1nLTJfMTc3MTY3ODYyMzAwMF9uYTFmbl9aV3hsWjJGdWRDMWhZMk5sYm5RdGRtbHpkV0ZzLnBuZz94LW9zcy1wcm9jZXNzPWltYWdlL3Jlc2l6ZSx3XzE5MjAsaF8xOTIwL2Zvcm1hdCx3ZWJwL3F1YWxpdHkscV84MCIsIkNvbmRpdGlvbiI6eyJEYXRlTGVzc1RoYW4iOnsiQVdTOkVwb2NoVGltZSI6MTc5ODc2MTYwMH19fV19&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=OixAaVldMoHMGdGWC6Ov3KsQ~WrXlT30Hmpic1eCLXakOV2wk5mzYpirjdJsx3mE1zCXSW3g6uR~LQsVonYw7qrNn6CiiHPpyjnTMf~ylzyOFTh2vC5t5FseBuXIcQuRo3VqAPIP9UFWMSLz2GmzSvjaFIN-zntUEr1iu2u8uXLogL5KAEc6EtH~1in1uV704hk7sqxonj5vfyHSTRTOkINzpIKArQv8fztYJnCfDrp67wnOOEzEIhbPhkPkZyDhYax1CpBhactjoMLBsm0MncR6CdJ1-KbS2nGAdsQt0DuLcvx-h9xBxAkZ1cPZph-8TnK60krWzLtKkwecSKyA5Q__"
            alt="Elegant accent"
            className="w-32 h-32 object-contain opacity-80"
          />
        </div>
      </div>

      {/* Footer */}
      <div className="absolute bottom-6 left-0 right-0 text-center">
        <p className="text-gray-500 text-sm elegant-sans">
          © 2026 Je7son. Todos os direitos reservados.
        </p>
      </div>
    </div>
  );
}
