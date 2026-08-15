import React, { useState, useEffect } from 'react';
import { Calendar, Phone, Menu, X, Shield } from 'lucide-react';

interface NavbarProps {
  onOpenBooking: () => void;
  isAdmin: boolean;
  onToggleAdmin: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenBooking, isAdmin, onToggleAdmin }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#' },
    { name: 'Sobre nós', href: '#sobre' },
    { name: 'Serviços', href: '#servicos' },
    { name: 'Galeria', href: '#galeria' },
    { name: 'Contato', href: '#contato' },
  ];

  return (
    <header className={`fixed ${isAdmin ? 'top-14' : 'top-0'} left-0 right-0 z-40 transition-all duration-300 ${
      isScrolled ? 'bg-[#F3EFE6]/95 backdrop-blur-md shadow-sm py-4' : 'bg-[#F3EFE6] py-5'
    }`}>
      <div className="max-w-7xl mx-auto px-6 sm:px-8 flex items-center justify-between">
        
        {/* Logo left */}
        <a href="#" className="flex items-center gap-2.5 group">
          <div className="w-10 h-10 rounded-full bg-[#1B3B2A] flex items-center justify-center text-[#B8883A] transition-transform duration-300 group-hover:scale-105 shadow-sm">
            <span className="text-lg font-bold">🐾</span>
          </div>
          <div className="flex flex-col">
            <span className="font-serif-display text-lg sm:text-xl tracking-tight text-[#1B3B2A] font-bold">Mania de Bicho</span>
            <span className="text-[10px] tracking-[0.2em] text-[#B8883A] uppercase font-semibold -mt-1">VETERINÁRIA</span>
          </div>
        </a>

        {/* Links centrais */}
        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-[#3A3530] hover:text-[#1B3B2A] tracking-wide transition-colors"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Right CTA */}
        <div className="hidden sm:flex items-center gap-5">
          <a
            href="tel:21990188482"
            className="hidden xl:flex items-center gap-2 text-xs font-semibold text-[#1B3B2A] hover:text-[#B8883A] transition-colors"
          >
            <Phone className="w-3.5 h-3.5 text-[#B8883A]" />
            <span>(21) 99018-8482 (WhatsApp)</span>
          </a>
          <button
            onClick={onOpenBooking}
            className="bg-[#1B3B2A] hover:bg-[#254E38] text-white px-5 py-2.5 rounded-lg text-sm font-medium transition-all duration-300 flex items-center gap-2 shadow-sm hover:shadow group cursor-pointer"
          >
            <Calendar className="w-4 h-4 text-[#B8883A] transition-transform group-hover:scale-110" />
            <span>Agendar Consulta</span>
          </button>
        </div>

        {/* Mobile Hamburger */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden text-[#1B3B2A] p-2 rounded-lg hover:bg-[#E8E2D8] transition-colors"
          aria-label="Menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 right-0 bg-[#F3EFE6] border-b border-[#E8E2D8] shadow-lg py-6 px-6 animate-fadeIn">
          <nav className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-base font-medium text-[#3A3530] hover:text-[#1B3B2A] py-1 transition-colors"
              >
                {link.name}
              </a>
            ))}
            <div className="pt-4 border-t border-[#E8E2D8] flex flex-col gap-3">
              <a
                href="tel:21990188482"
                className="flex items-center gap-2 text-sm font-semibold text-[#1B3B2A]"
              >
                <Phone className="w-4 h-4 text-[#B8883A]" />
                <span>(21) 99018-8482 (WhatsApp)</span>
              </a>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenBooking();
                }}
                className="bg-[#1B3B2A] text-white py-3 rounded-lg text-sm font-medium flex items-center justify-center gap-2"
              >
                <Calendar className="w-4 h-4 text-[#B8883A]" />
                <span>Agendar Consulta</span>
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
