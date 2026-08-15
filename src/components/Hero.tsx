import React, { useEffect, useState } from 'react';
import { Calendar, Play, Star, Shield } from 'lucide-react';
import { PhotoPlaceholder } from './PhotoPlaceholder';

interface HeroProps {
  onOpenBooking: () => void;
  onOpenVideo: () => void;
  isAdmin: boolean;
}

export const Hero: React.FC<HeroProps> = ({ onOpenBooking, onOpenVideo, isAdmin }) => {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Parallax offset for hero photo (moves slightly slower)
  const photoParallax = Math.min(scrollY * 0.08, 60);

  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-32 overflow-hidden bg-gradient-to-b from-[#F3EFE6] to-[#EAE4D7]/50">
      {/* Ambient warm light breathing effect */}
      <div className="hero-ambient-glow"></div>

      <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Coluna Esquerda */}
          <div className="lg:col-span-7 flex flex-col items-start z-10">
            
            {/* Eyebrow */}
            <div className="inline-flex items-center gap-2 mb-4 animate-[fadeIn_0.6s_ease-out]">
              <span className="text-[11px] font-semibold uppercase tracking-[0.25em] text-[#B8883A]">
                MEDICINA VETERINÁRIA MODERNA. CUIDADO COM ALMA.
              </span>
            </div>

            {/* Headline bicolor with stagger effect */}
            <h1 className="font-serif-display text-4xl sm:text-6xl lg:text-7xl font-normal text-[#1B3B2A] leading-[1.1] mb-6 animate-[fadeInUp_0.7s_cubic-bezier(0.16,1,0.3,1)_0.1s_both]">
              Cuidado que vai,<br />
              <span className="text-[#B8883A] italic font-normal">além do óbvio.</span>
            </h1>

            {/* Parágrafo descritivo */}
            <p className="text-base sm:text-lg text-[#3A3530] font-sans-body leading-[1.7] max-w-xl mb-8 animate-[fadeInUp_0.7s_cubic-bezier(0.16,1,0.3,1)_0.25s_both]">
              Na <strong className="text-[#1B3B2A] font-semibold">Mania de Bicho Veterinária</strong>, localizada em Cosmos (Rio de Janeiro), unimos tecnologia de ponta e carinho infinito para cães, gatos e animais exóticos todos os dias das 8h às 20h.
            </p>

            {/* Dois botões */}
            <div className="flex flex-wrap items-center gap-4 mb-12 animate-[fadeInUp_0.7s_cubic-bezier(0.16,1,0.3,1)_0.4s_both]">
              <button
                onClick={onOpenBooking}
                className="bg-[#1B3B2A] hover:bg-[#254E38] text-white px-7 py-4 rounded-lg text-sm font-medium transition-all duration-300 flex items-center gap-2.5 shadow-md hover:shadow-lg group cursor-pointer hover:-translate-y-0.5 active:scale-95"
              >
                <Calendar className="w-4 h-4 text-[#B8883A] transition-transform group-hover:scale-110" />
                <span>Agendar Consulta</span>
              </button>
              
              <button
                onClick={onOpenVideo}
                className="bg-transparent hover:bg-[#1B3B2A]/5 border border-[#1B3B2A]/20 text-[#1B3B2A] px-6 py-4 rounded-lg text-sm font-medium transition-all duration-300 flex items-center gap-3 group cursor-pointer hover:-translate-y-0.5 active:scale-95"
              >
                <div className="w-7 h-7 rounded-full bg-[#1B3B2A] text-white flex items-center justify-center transition-transform group-hover:scale-105">
                  <Play className="w-3 h-3 fill-current ml-0.5" />
                </div>
                <span>Conheça a Clínica</span>
              </button>
            </div>

            {/* Trust bar */}
            <div className="pt-8 border-t border-[#E8E2D8] w-full flex flex-col sm:flex-row items-start sm:items-center gap-4 animate-[fadeInUp_0.7s_cubic-bezier(0.16,1,0.3,1)_0.55s_both]">
              <div className="flex -space-x-3 overflow-hidden">
                <img
                  className="inline-block h-10 w-10 rounded-full ring-2 ring-[#F3EFE6] object-cover"
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80"
                  alt="Tutor"
                  referrerPolicy="no-referrer"
                />
                <img
                  className="inline-block h-10 w-10 rounded-full ring-2 ring-[#F3EFE6] object-cover"
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80"
                  alt="Tutor"
                  referrerPolicy="no-referrer"
                />
                <img
                  className="inline-block h-10 w-10 rounded-full ring-2 ring-[#F3EFE6] object-cover"
                  src="https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80"
                  alt="Tutor"
                  referrerPolicy="no-referrer"
                />
                <img
                  className="inline-block h-10 w-10 rounded-full ring-2 ring-[#F3EFE6] object-cover"
                  src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80"
                  alt="Tutor"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div className="flex flex-col">
                <div className="flex items-center gap-1 text-[#B8883A] mb-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                  <span className="text-xs font-bold text-[#1B3B2A] ml-1.5">4.7/5 (339 avaliações)</span>
                </div>
                <span className="text-xs text-[#7A7570] font-medium">Confiado por +1.200 tutores no Rio de Janeiro</span>
              </div>
            </div>

          </div>

          {/* Coluna Direita (Photo Placeholder + Floating Card with Parallax) */}
          <div className="lg:col-span-5 relative">
            <div
              style={{ transform: `translateY(${photoParallax}px)` }}
              className="relative rounded-2xl overflow-hidden shadow-2xl bg-[#E8E2D8] aspect-[4/5] lg:aspect-[3/4] transition-transform duration-100 ease-out"
            >
              <PhotoPlaceholder
                storageKey="foto_hero"
                defaultImage="https://images.unsplash.com/photo-1584132967334-10e028bd69f7?w=1000&auto=format&fit=crop&q=80"
                alt="Mania de Bicho Instalações"
                className="w-full h-full"
                isAdmin={isAdmin}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1B3B2A]/30 via-transparent to-transparent pointer-events-none"></div>

              {/* Card flutuante com entrada fade-in + slide-up de 0.6s com delay de 0.8s */}
              <div className="absolute bottom-6 right-6 bg-[#1B3B2A]/95 backdrop-blur-md border border-[#B8883A]/30 rounded-xl p-5 text-white max-w-[240px] shadow-xl pointer-events-auto animate-[fadeInUp_0.6s_cubic-bezier(0.16,1,0.3,1)_0.8s_both]">
                <div className="w-8 h-8 rounded-full bg-[#B8883A]/20 flex items-center justify-center text-[#B8883A] mb-3">
                  <Shield className="w-4 h-4" />
                </div>
                <h4 className="font-serif-display text-base font-medium mb-1">Excelência em cada detalhe.</h4>
                <p className="text-[11px] text-[#E8E2D8]/80 leading-relaxed">Seu pet seguro, acolhido e tratado com amor.</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
