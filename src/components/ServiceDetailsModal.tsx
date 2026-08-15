import React from 'react';
import { X, Shield, Clock, DollarSign, CheckCircle, Calendar } from 'lucide-react';
import { ServiceItem } from '../types';

interface ServiceDetailsModalProps {
  service: ServiceItem | null;
  onClose: () => void;
  onBookService: (service: ServiceItem) => void;
}

export const ServiceDetailsModal: React.FC<ServiceDetailsModalProps> = ({ service, onClose, onBookService }) => {
  if (!service) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
      <div className="bg-[#F3EFE6] border border-[#E8E2D8] rounded-2xl w-full max-w-lg overflow-hidden shadow-2xl relative">
        
        <div className="bg-[#1B3B2A] text-white p-6 relative">
          <button
            onClick={onClose}
            className="absolute top-6 right-6 text-white/80 hover:text-white bg-white/10 hover:bg-white/20 p-2 rounded-full transition-colors"
            aria-label="Fechar"
          >
            <X className="w-5 h-5" />
          </button>
          
          <div className="flex items-center gap-2 mb-2 text-[#B8883A]">
            <Shield className="w-5 h-5" />
            <span className="text-xs uppercase tracking-widest font-semibold">MANIA DE BICHO VETERINÁRIA</span>
          </div>
          <h3 className="font-serif-display text-2xl font-normal">{service.title}</h3>
          <p className="text-xs text-[#E8E2D8] mt-1">{service.description}</p>
        </div>

        <div className="p-6 sm:p-8 space-y-6">
          <div className="grid grid-cols-2 gap-4 bg-white p-4 rounded-xl border border-[#E8E2D8]">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-[#1B3B2A]/5 flex items-center justify-center text-[#B8883A]">
                <DollarSign className="w-4 h-4" />
              </div>
              <div>
                <span className="text-[10px] uppercase tracking-wider text-[#7A7570] block">Valor Estimado</span>
                <span className="text-sm font-semibold text-[#1B3B2A]">{service.priceRange || 'Sob consulta'}</span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-[#1B3B2A]/5 flex items-center justify-center text-[#B8883A]">
                <Clock className="w-4 h-4" />
              </div>
              <div>
                <span className="text-[10px] uppercase tracking-wider text-[#7A7570] block">Duração Média</span>
                <span className="text-sm font-semibold text-[#1B3B2A]">{service.duration || 'Varia'}</span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-serif-display text-lg text-[#1B3B2A] mb-2 font-medium">O que está incluído</h4>
            <p className="text-sm text-[#3A3530] leading-relaxed bg-[#EAE4D7]/50 p-4 rounded-xl border border-[#E8E2D8]">
              {service.details || service.description}
            </p>
          </div>

          <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs text-[#3A3530]">
              <CheckCircle className="w-4 h-4 text-[#B8883A]" />
              <span>Realizado por veterinários experientes em Cosmos/RJ</span>
            </div>
            <div className="flex items-center gap-2 text-xs text-[#3A3530]">
              <CheckCircle className="w-4 h-4 text-[#B8883A]" />
              <span>Atendimento todos os dias das 8h às 20h</span>
            </div>
          </div>

          <div className="pt-4 flex gap-3">
            <button
              onClick={() => {
                onClose();
                onBookService(service);
              }}
              className="flex-1 bg-[#1B3B2A] hover:bg-[#254E38] text-white py-3.5 rounded-lg text-sm font-semibold transition-colors shadow flex items-center justify-center gap-2 cursor-pointer"
            >
              <Calendar className="w-4 h-4 text-[#B8883A]" />
              <span>Agendar Este Serviço</span>
            </button>
            <button
              onClick={onClose}
              className="px-5 py-3.5 border border-[#E8E2D8] hover:bg-gray-100 rounded-lg text-sm font-semibold text-[#1B3B2A] transition-colors"
            >
              Fechar
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
