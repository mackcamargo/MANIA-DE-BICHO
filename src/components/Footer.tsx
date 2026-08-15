import React from 'react';
import { MapPin, Phone, Instagram, Clock, Shield } from 'lucide-react';

interface FooterProps {
  onToggleAdmin: () => void;
  isAdmin: boolean;
}

export const Footer: React.FC<FooterProps> = ({ onToggleAdmin, isAdmin }) => {
  return (
    <footer id="contato" className="bg-[#142D20] text-[#E8E2D8] pt-16 pb-12 border-t border-[#1B3B2A]">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          <div className="flex flex-col items-start">
            <div className="flex items-center gap-2.5 mb-6">
              <div className="w-9 h-9 rounded-full bg-[#1B3B2A] border border-[#B8883A]/40 flex items-center justify-center text-[#B8883A]">
                <Shield className="w-5 h-5" />
              </div>
              <div className="flex flex-col">
                <span className="font-serif-display text-xl tracking-wider text-white font-bold">Mania de Bicho</span>
                <span className="text-[10px] tracking-widest text-[#B8883A] uppercase font-semibold -mt-1">VETERINÁRIA</span>
              </div>
            </div>
            
            <p className="text-sm text-[#B0ABA4] leading-relaxed mb-6">
              Clínica veterinária em Cosmos, Rio de Janeiro. Fundada em outubro de 2018 com dedicação total a cães, gatos e animais exóticos.
            </p>

            <a
              href="https://instagram.com/maniadebichovetrj"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs font-semibold text-[#B8883A] hover:text-white transition-colors bg-white/5 px-3 py-2 rounded-lg border border-white/10"
            >
              <Instagram className="w-4 h-4" />
              <span>@maniadebichovetrj</span>
            </a>
          </div>

          <div>
            <h4 className="font-serif-display text-white text-base mb-6 font-medium">Links Rápidos</h4>
            <ul className="space-y-3 text-sm">
              <li><a href="#" className="hover:text-[#B8883A] transition-colors">Home</a></li>
              <li><a href="#sobre" className="hover:text-[#B8883A] transition-colors">Sobre Nós</a></li>
              <li><a href="#servicos" className="hover:text-[#B8883A] transition-colors">Serviços</a></li>
              <li><a href="#galeria" className="hover:text-[#B8883A] transition-colors">Galeria</a></li>
              <li><a href="#contato" className="hover:text-[#B8883A] transition-colors">Contato</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif-display text-white text-base mb-6 font-medium">Especialidades</h4>
            <ul className="space-y-3 text-sm">
              <li><a href="#servicos" className="hover:text-[#B8883A] transition-colors">Consulta Clínica</a></li>
              <li><a href="#servicos" className="hover:text-[#B8883A] transition-colors">Cirurgias</a></li>
              <li><a href="#servicos" className="hover:text-[#B8883A] transition-colors">Exames e Laboratório</a></li>
              <li><a href="#servicos" className="hover:text-[#B8883A] transition-colors">Internação 24h</a></li>
              <li><a href="#servicos" className="hover:text-[#B8883A] transition-colors">Vacinação Preventiva</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif-display text-white text-base mb-6 font-medium">Onde Estamos</h4>
            <ul className="space-y-3.5 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#B8883A] shrink-0 mt-1" />
                <span>Caminho de Tutóia, 1980 — Inhoaíba/Cosmos, Rio de Janeiro - RJ</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#B8883A] shrink-0" />
                <a href="tel:21990188482" className="hover:text-[#B8883A] transition-colors">(21) 99018-8482 (WhatsApp)</a>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-[#B8883A] shrink-0 mt-1" />
                <span>Todos os dias: 8h às 20h</span>
              </li>
            </ul>
          </div>

        </div>

        <div className="pt-8 border-t border-[#1B3B2A] flex flex-col sm:flex-row items-center justify-between text-xs text-[#8A8580] gap-4">
          <div>
            <span>© {new Date().getFullYear()} Mania de Bicho Veterinária. Todos os direitos reservados.</span>
          </div>
          
          {/* Discreet admin link */}
          <button
            onClick={onToggleAdmin}
            className="hover:text-[#B8883A] transition-colors underline cursor-pointer text-xs"
          >
            {isAdmin ? 'Desativar Administrador' : 'Administrador'}
          </button>
        </div>
      </div>
    </footer>
  );
};
