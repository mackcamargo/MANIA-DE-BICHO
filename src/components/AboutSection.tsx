import React from 'react';
import { Play, ArrowRight, Award, Users } from 'lucide-react';
import { PhotoPlaceholder } from './PhotoPlaceholder';
import { CountUp } from './CountUp';

interface AboutSectionProps {
  onOpenVideo: () => void;
  isAdmin: boolean;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ onOpenVideo, isAdmin }) => {
  return (
    <section id="sobre" className="py-24 bg-[#F3EFE6] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Coluna Esquerda (reveal-left) */}
          <div className="lg:col-span-5 flex flex-col items-start reveal-left">
            <span className="text-[11px] font-semibold uppercase tracking-[0.25em] text-[#B8883A] mb-3">
              SOBRE A MANIA DE BICHO
            </span>

            <h2 className="font-serif-display text-3xl sm:text-5xl font-normal text-[#1B3B2A] leading-[1.2] mb-6">
              Onde a Ciência <br />
              <span className="text-[#B8883A] italic">Encontra o Carinho</span>
            </h2>

            <p className="text-base text-[#3A3530] font-sans-body leading-[1.7] mb-4">
              Fundada em outubro de 2018 no Caminho de Tutóia (Inhoaíba/Cosmos, RJ), a <strong className="text-[#1B3B2A]">Mania de Bicho Veterinária</strong> nasceu com um propósito claro: oferecer atendimento de excelência com portas abertas todos os dias das 8h às 20h.
            </p>

            <p className="text-base text-[#3A3530] font-sans-body leading-[1.7] mb-8">
              Atendemos cães, gatos e pets exóticos com estrutura completa de exames, internação e cirurgias. Nossos 339 tutores avaliadores no Google nos premiam com nota 4.7 por nossa dedicação inabalável.
            </p>

            <a
              href="#servicos"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#1B3B2A] hover:text-[#B8883A] transition-colors group cursor-pointer active:scale-95"
            >
              <span>Saiba mais sobre nossa história</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </a>
          </div>

          {/* Coluna Direita (reveal-right) */}
          <div className="lg:col-span-7 relative reveal-right">
            <div className="relative rounded-2xl overflow-hidden shadow-xl aspect-[16/10] bg-[#E8E2D8]">
              <PhotoPlaceholder
                storageKey="foto_sobre"
                defaultImage="https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=1200&auto=format&fit=crop&q=80"
                alt="Mania de Bicho Recepção e Atendimento"
                className="w-full h-full"
                isAdmin={isAdmin}
              />
              <div className="absolute inset-0 bg-black/20 pointer-events-none"></div>

              {/* Play button overlay */}
              <button
                onClick={onOpenVideo}
                className="absolute inset-0 m-auto w-16 h-16 rounded-full bg-black/40 backdrop-blur-sm border-2 border-white/80 flex items-center justify-center text-white transition-transform hover:scale-110 shadow-lg cursor-pointer z-10 active:scale-95"
                aria-label="Assistir tour pela clínica"
              >
                <Play className="w-6 h-6 fill-current ml-0.5" />
              </button>
            </div>

            {/* 2 Cards flutuantes à direita com contagem animada */}
            <div className="mt-8 lg:mt-0 lg:absolute lg:-right-6 lg:-bottom-6 flex flex-col sm:flex-row lg:flex-col gap-3 w-full lg:w-72">
              
              <div className="bg-white border border-[#E8E2D8] rounded-xl p-4 shadow-lg flex items-center gap-4 flex-1">
                <div className="w-10 h-10 rounded-full bg-[#1B3B2A]/5 flex items-center justify-center text-[#1B3B2A] shrink-0">
                  <Award className="w-5 h-5 text-[#B8883A]" />
                </div>
                <div>
                  <div className="font-serif-display text-2xl font-bold text-[#1B3B2A]">
                    <CountUp end={6} suffix="+ Anos" />
                  </div>
                  <div className="text-xs text-[#7A7570] font-medium">De Experiência no RJ</div>
                </div>
              </div>

              <div className="bg-white border border-[#E8E2D8] rounded-xl p-4 shadow-lg flex items-center gap-4 flex-1">
                <div className="w-10 h-10 rounded-full bg-[#1B3B2A]/5 flex items-center justify-center text-[#1B3B2A] shrink-0">
                  <Users className="w-5 h-5 text-[#B8883A]" />
                </div>
                <div>
                  <div className="font-serif-display text-2xl font-bold text-[#1B3B2A]">
                    <CountUp end={1200} prefix="+" suffix=" Tutores" />
                  </div>
                  <div className="text-xs text-[#7A7570] font-medium">Tutores Felizes no Rio</div>
                </div>
              </div>

            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
