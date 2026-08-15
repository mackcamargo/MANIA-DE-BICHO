import React from 'react';
import { Calendar, Phone } from 'lucide-react';

interface CtaBannerProps {
  onOpenBooking: () => void;
}

export const CtaBanner: React.FC<CtaBannerProps> = ({ onOpenBooking }) => {
  return (
    <section className="bg-[#1B3B2A] py-20 text-white relative overflow-hidden">
      <div className="absolute right-0 bottom-0 opacity-10 pointer-events-none translate-x-10 translate-y-10">
        <svg width="400" height="400" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M100 0C44.7715 0 0 44.7715 0 100C0 155.228 44.7715 200 100 200C155.228 200 200 155.228 200 100C200 44.7715 155.228 0 100 0ZM100 180C55.8172 180 20 144.183 20 100C20 55.8172 55.8172 20 100 20C144.183 20 180 55.8172 180 100C180 144.183 144.183 180 100 180Z" fill="#B8883A"/>
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-10">
          
          <div className="max-w-2xl">
            <h2 className="font-serif-display text-3xl sm:text-5xl font-normal text-white leading-tight mb-3">
              Seu pet merece <br />
              <span className="text-[#B8883A] italic">o melhor.</span>
            </h2>
            <p className="text-sm sm:text-base text-[#E8E2D8] font-sans-body">
              Agende sua consulta e venha experimentar a excelência da Mania de Bicho Veterinária em Cosmos, Rio de Janeiro.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6">
            <button
              onClick={onOpenBooking}
              className="bg-[#B8883A] hover:bg-[#A07530] text-[#1B3B2A] px-7 py-4 rounded-lg text-sm font-semibold transition-all duration-300 flex items-center gap-2.5 shadow-lg cursor-pointer"
            >
              <Calendar className="w-4 h-4" />
              <span>AGENDAR CONSULTA</span>
            </button>

            <a
              href="tel:21990188482"
              className="flex items-center gap-3 text-white hover:text-[#B8883A] transition-colors text-base font-medium"
            >
              <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-[#B8883A]">
                <Phone className="w-4 h-4" />
              </div>
              <span>(21) 99018-8482 (WhatsApp)</span>
            </a>
          </div>

        </div>
      </div>
    </section>
  );
};
