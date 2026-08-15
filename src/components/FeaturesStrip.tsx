import React from 'react';
import { Cpu, Smile, Award, HeartHandshake } from 'lucide-react';

export const FeaturesStrip: React.FC = () => {
  const features = [
    {
      icon: Cpu,
      title: 'Tecnologia Avançada',
      description: 'Equipamentos modernos para diagnósticos precisos e resultados rápidos.',
    },
    {
      icon: Smile,
      title: 'Focado no Conforto',
      description: 'Ambiente tranquilo em Cosmos/RJ projetado para zerar o estresse do pet.',
    },
    {
      icon: Award,
      title: 'Equipe Especializada',
      description: 'Veterinários dedicados a cães, gatos e pets exóticos com amor e rigor.',
    },
    {
      icon: HeartHandshake,
      title: 'Tratamento Personalizado',
      description: 'Planos de cuidado individuais para a fase de vida de cada animal.',
    },
  ];

  return (
    <section className="bg-white border-y border-[#E8E2D8] py-16">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {features.map((feature, index) => {
            const IconComponent = feature.icon;
            return (
              <div key={index} className="flex flex-col items-start">
                <div className="w-12 h-12 rounded-full border border-[#C8C0B0] flex items-center justify-center text-[#1B3B2A] mb-5 bg-[#F3EFE6]">
                  <IconComponent className="w-5 h-5 text-[#B8883A]" />
                </div>
                <h3 className="font-serif-display text-base font-semibold text-[#1B3B2A] mb-2 tracking-wide">
                  {feature.title}
                </h3>
                <p className="text-xs text-[#7A7570] leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
