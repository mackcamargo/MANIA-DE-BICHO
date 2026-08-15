import React from 'react';
import { ShieldCheck, Stethoscope, Scissors, HeartPulse, Activity, Syringe, ArrowRight } from 'lucide-react';
import { ServiceItem } from '../types';
import { PhotoPlaceholder } from './PhotoPlaceholder';

interface ServicesSectionProps {
  onSelectService: (service: ServiceItem) => void;
  onViewAll: () => void;
  isAdmin: boolean;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onSelectService, onViewAll, isAdmin }) => {
  const services: ServiceItem[] = [
    {
      id: 'consulta',
      title: 'Consulta Clínica',
      description: 'Atendimento clínico geral para cães, gatos e animais exóticos com avaliação completa de saúde.',
      iconName: 'Stethoscope',
      duration: '40 mins',
      details: 'Avaliação física minuciosa, aferição de parâmetros vitais, orientação nutricional e prescrição segura.'
    },
    {
      id: 'cirurgias',
      title: 'Cirurgias',
      description: 'Centro cirúrgico esterilizado com monitoramento anestésico avançado e equipe especializada.',
      iconName: 'Scissors',
      duration: '1 - 3 horas',
      details: 'Procedimentos eletivos e de urgência com suporte anestésico inalatório e pós-operatório rigoroso.'
    },
    {
      id: 'exames',
      title: 'Exames e Lab.',
      description: 'Hemogramas, bioquímicos, ultrassonografia e triagens laboratoriais rápidas no local.',
      iconName: 'Activity',
      duration: '30 mins',
      details: 'Resultados ágeis para diagnósticos precisos em patologias complexas.'
    },
    {
      id: 'internacao',
      title: 'Internação',
      description: 'Baia de internação confortável com monitoramento 24h por veterinários dedicados.',
      iconName: 'HeartPulse',
      duration: 'Contínuo',
      details: 'Suporte de oxigênio, fluidoterapia e conforto térmico para recuperação segura.'
    },
    {
      id: 'vacinacao',
      title: 'Vacinação',
      description: 'Vacinas importadas (V8, V10, Raiva, Gripe Canina, Felv) com carteirinha atualizada.',
      iconName: 'Syringe',
      duration: '20 mins',
      details: 'Imunização preventiva rigorosa seguindo protocolos internacionais.'
    },
    {
      id: 'tartaro',
      title: 'Limpeza de Tártaro',
      description: 'Profilaxia dentária por ultrassom para prevenir doenças periodontais e mau hálito.',
      iconName: 'ShieldCheck',
      duration: '1 hora',
      details: 'Remoção completa de placa bacteriana, polimento dental e proteção gengival.'
    },
  ];

  const defaultServiceImages = [
    '', // Index 0: no photo
    '', // Index 1: no photo
    '', // Index 2: no photo
    'https://images.unsplash.com/photo-1537151625747-768eb6cf92b2?w=600&auto=format&fit=crop&q=80', // Index 3: Internação
    'https://images.unsplash.com/photo-1608409384813-0e9e4f71587d?w=600&auto=format&fit=crop&q=80', // Index 4: Vacinação
    'https://images.unsplash.com/photo-1548767797-d8c844163c4c?w=600&auto=format&fit=crop&q=80'  // Index 5: Tártaro
  ];

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Stethoscope': return <Stethoscope className="w-6 h-6 text-[#1B3B2A]" />;
      case 'Scissors': return <Scissors className="w-6 h-6 text-[#1B3B2A]" />;
      case 'Activity': return <Activity className="w-6 h-6 text-[#1B3B2A]" />;
      case 'HeartPulse': return <HeartPulse className="w-6 h-6 text-[#1B3B2A]" />;
      case 'Syringe': return <Syringe className="w-6 h-6 text-[#1B3B2A]" />;
      default: return <ShieldCheck className="w-6 h-6 text-[#1B3B2A]" />;
    }
  };

  return (
    <section id="servicos" className="py-24 bg-[#EAE4D7]/50">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        
        {/* Header Row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6 reveal-on-scroll">
          <div>
            <span className="text-[11px] font-semibold uppercase tracking-[0.25em] text-[#B8883A] mb-2 block">
              NOSSOS SERVIÇOS
            </span>
            <h2 className="font-serif-display text-3xl sm:text-4xl lg:text-5xl font-normal text-[#1B3B2A]">
              Atendimento Completo para <span className="text-[#B8883A] italic">Cães, Gatos e Exóticos</span>
            </h2>
          </div>
          <button
            onClick={onViewAll}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#1B3B2A] hover:text-[#B8883A] transition-colors group shrink-0 cursor-pointer active:scale-95"
          >
            <span>Ver todos os serviços</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </button>
        </div>

        {/* 6 Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const hasPhoto = index >= 3; // First 3 (0, 1, 2) without photo; remaining 3 (3, 4, 5) with photo at top
            return (
              <div
                key={service.id}
                onClick={() => onSelectService(service)}
                style={{ transitionDelay: `${index * 80}ms` }}
                className="reveal-scale bg-white rounded-[12px] overflow-hidden border border-[#E8E2D8] shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between group cursor-pointer"
              >
                {/* Photo Placeholder at top only for the last 3 cards */}
                {hasPhoto && (
                  <div className="h-44 w-full overflow-hidden bg-[#EDE8DF]">
                    <PhotoPlaceholder
                      storageKey={`foto_servico_${index + 1}`}
                      defaultImage={defaultServiceImages[index]}
                      alt={service.title}
                      className="w-full h-full transition-transform duration-500 group-hover:scale-104 object-cover"
                      isAdmin={isAdmin}
                    />
                  </div>
                )}

                <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="w-11 h-11 rounded-lg bg-[#F3EFE6] border border-[#E8E2D8] flex items-center justify-center mb-5 group-hover:border-[#B8883A] transition-colors">
                      {getIcon(service.iconName)}
                    </div>
                    <h3 className="font-serif-display text-xl font-medium text-[#1B3B2A] mb-2.5">
                      {service.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#3A3530] font-sans-body leading-relaxed mb-6">
                      {service.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#E8E2D8] flex items-center justify-end text-xs font-semibold text-[#1B3B2A]">
                    <div className="w-8 h-8 rounded-full bg-[#F3EFE6] border border-[#E8E2D8] flex items-center justify-center group-hover:bg-[#1B3B2A] group-hover:text-white group-hover:border-[#1B3B2A] transition-all">
                      <ArrowRight className="w-3.5 h-3.5" />
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
