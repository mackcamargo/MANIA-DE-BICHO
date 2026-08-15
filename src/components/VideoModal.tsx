import React from 'react';
import { X, Play, Shield, Award } from 'lucide-react';

interface VideoModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const VideoModal: React.FC<VideoModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div className="bg-[#142D20] border border-[#B8883A]/40 rounded-2xl w-full max-w-4xl overflow-hidden shadow-2xl relative text-white">
        
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 text-white/80 hover:text-white bg-black/40 hover:bg-black/60 p-2 rounded-full transition-colors"
          aria-label="Fechar"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="p-6 border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-[#1B3B2A] border border-[#B8883A]/40 flex items-center justify-center text-[#B8883A]">
              <Shield className="w-4 h-4" />
            </div>
            <div>
              <h4 className="font-serif-display text-lg font-medium">Mania de Bicho Veterinária — Tour Virtual</h4>
              <p className="text-xs text-[#B8883A]">Cosmos, Rio de Janeiro — Aberto todos os dias das 8h às 20h</p>
            </div>
          </div>
        </div>

        <div className="relative aspect-video bg-black flex items-center justify-center overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1584132967334-10e028bd69f7?w=1200&auto=format&fit=crop&q=80"
            alt="Tour Virtual"
            className="w-full h-full object-cover opacity-80"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>

          <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6">
            <div className="w-20 h-20 rounded-full bg-[#B8883A] text-[#1B3B2A] flex items-center justify-center mb-4 shadow-2xl animate-pulse">
              <Play className="w-8 h-8 fill-current ml-1" />
            </div>
            <h3 className="font-serif-display text-2xl font-normal mb-2 text-white">Medicina Veterinária com Alma</h3>
            <p className="text-sm text-[#E8E2D8] max-w-md">
              Conheça nossa recepção, centro cirúrgico, laboratório e área de internação em Cosmos/RJ.
            </p>
          </div>
        </div>

        <div className="p-6 bg-[#0f2218] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#B0ABA4]">
          <div className="flex items-center gap-2">
            <Award className="w-4 h-4 text-[#B8883A]" />
            <span>Nota 4.7 no Google com mais de 339 avaliações reais</span>
          </div>
          <button
            onClick={onClose}
            className="bg-[#B8883A] hover:bg-[#A07530] text-[#1B3B2A] px-5 py-2 rounded-lg font-semibold transition-colors"
          >
            Fechar Vídeo
          </button>
        </div>

      </div>
    </div>
  );
};
