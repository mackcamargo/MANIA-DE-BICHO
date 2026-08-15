import React from 'react';
import { PhotoPlaceholder } from './PhotoPlaceholder';

interface GallerySectionProps {
  isAdmin: boolean;
}

export const GallerySection: React.FC<GallerySectionProps> = ({ isAdmin }) => {
  const galleryItems = [
    { key: 'foto_galeria_1', defaultImg: 'https://images.unsplash.com/photo-1584132967334-10e028bd69f7?w=800&auto=format&fit=crop&q=80', title: 'Recepção Acolhedora' },
    { key: 'foto_galeria_2', defaultImg: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=800&auto=format&fit=crop&q=80', title: 'Sala de Atendimento' },
    { key: 'foto_galeria_3', defaultImg: 'https://images.unsplash.com/photo-1576201836106-db1758fd1c97?w=800&auto=format&fit=crop&q=80', title: 'Laboratório e Exames' },
    { key: 'foto_galeria_4', defaultImg: 'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=800&auto=format&fit=crop&q=80', title: 'Centro Cirúrgico' },
    { key: 'foto_galeria_5', defaultImg: 'https://images.unsplash.com/photo-1537151625747-768eb6cf92b2?w=800&auto=format&fit=crop&q=80', title: 'Área de Internação' },
    { key: 'foto_galeria_6', defaultImg: 'https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?w=800&auto=format&fit=crop&q=80', title: 'Farmácia Veterinária' },
  ];

  return (
    <section id="galeria" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-[11px] font-semibold uppercase tracking-[0.25em] text-[#B8883A] mb-3 block">
            NOSSA ESTRUTURA
          </span>
          <h2 className="font-serif-display text-3xl sm:text-4xl lg:text-5xl font-normal text-[#1B3B2A] mb-4">
            Conheça a Mania <span className="text-[#B8883A] italic">de Bicho</span>
          </h2>
          <p className="text-sm sm:text-base text-[#7A7570]">
            Instalações modernas no Caminho de Tutóia (Cosmos, RJ), planejadas para o bem-estar absoluto do seu pet.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {galleryItems.map((item) => (
            <div key={item.key} className="group relative rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 aspect-[4/3] bg-[#E8E2D8]">
              <PhotoPlaceholder
                storageKey={item.key}
                defaultImage={item.defaultImg}
                alt={item.title}
                className="w-full h-full"
                isAdmin={isAdmin}
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent p-4 opacity-90 group-hover:opacity-100 transition-opacity pointer-events-none">
                <span className="text-white text-sm font-serif-display font-medium">{item.title}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
