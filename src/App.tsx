import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { FeaturesStrip } from './components/FeaturesStrip';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { GallerySection } from './components/GallerySection';
import { CtaBanner } from './components/CtaBanner';
import { Footer } from './components/Footer';
import { AppointmentModal } from './components/AppointmentModal';
import { VideoModal } from './components/VideoModal';
import { ServiceDetailsModal } from './components/ServiceDetailsModal';
import { AdminPanel } from './components/AdminPanel';
import { ServiceItem } from './types';
import { Shield, Sparkles, Heart, Star, Quote } from 'lucide-react';
import { useIntersectionReveal } from './hooks/useIntersectionReveal';

export default function App() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [isVideoOpen, setIsVideoOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);

  useIntersectionReveal();

  useEffect(() => {
    // Check if ?admin=true is in URL
    const params = new URLSearchParams(window.location.search);
    if (params.get('admin') === 'true') {
      setIsAdmin(true);
    }
  }, []);

  const handleBookService = (service: ServiceItem) => {
    setSelectedService(service);
    setIsBookingOpen(true);
  };

  const toggleAdmin = () => {
    const nextState = !isAdmin;
    setIsAdmin(nextState);
    const url = new URL(window.location.href);
    if (nextState) {
      url.searchParams.set('admin', 'true');
    } else {
      url.searchParams.delete('admin');
    }
    window.history.replaceState({}, '', url.toString());
  };

  return (
    <div className="min-h-screen bg-[#F3EFE6] text-[#3A3530] font-sans-body selection:bg-[#B8883A]/20 selection:text-[#1B3B2A]">
      {/* Admin Panel Overlay */}
      {isAdmin && (
        <AdminPanel onClose={() => toggleAdmin()} />
      )}

      {/* Navbar */}
      <Navbar
        onOpenBooking={() => setIsBookingOpen(true)}
        isAdmin={isAdmin}
        onToggleAdmin={toggleAdmin}
      />

      {/* Hero Section */}
      <Hero
        onOpenBooking={() => setIsBookingOpen(true)}
        onOpenVideo={() => setIsVideoOpen(true)}
        isAdmin={isAdmin}
      />

      {/* Features Strip */}
      <FeaturesStrip />

      {/* About Section */}
      <AboutSection
        onOpenVideo={() => setIsVideoOpen(true)}
        isAdmin={isAdmin}
      />

      {/* Services Section */}
      <ServicesSection
        onSelectService={(service) => setSelectedService(service)}
        onViewAll={() => setIsBookingOpen(true)}
        isAdmin={isAdmin}
      />

      {/* Gallery Section */}
      <GallerySection isAdmin={isAdmin} />

      {/* Testimonials / Avaliações Google Section */}
      <section className="py-24 bg-[#F3EFE6] border-t border-[#E8E2D8]">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16 reveal-on-scroll">
            <span className="text-[11px] font-semibold uppercase tracking-[0.25em] text-[#B8883A] mb-3 block">
              AVALIAÇÕES REAIS NO GOOGLE
            </span>
            <h2 className="font-serif-display text-3xl sm:text-4xl lg:text-5xl font-normal text-[#1B3B2A] mb-4">
              Nota 4.7 <span className="text-[#B8883A] italic">com 339 Avaliações</span>
            </h2>
            <p className="text-sm sm:text-base text-[#7A7570]">
              Veja o que os tutores de Cosmos e Zona Oeste dizem sobre a Mania de Bicho Veterinária.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            <div className="reveal-scale bg-white p-8 rounded-2xl border border-[#E8E2D8] shadow-sm relative flex flex-col justify-between" style={{ transitionDelay: '0ms' }}>
              <div className="absolute top-6 right-6 text-[#B8883A]/20">
                <Quote className="w-10 h-10" />
              </div>
              <div>
                <div className="flex items-center gap-1 text-[#B8883A] mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <p className="text-sm text-[#3A3530] leading-relaxed italic mb-6">
                  "Melhor clínica veterinária de Cosmos! Levei minha gatinha para cirurgia e fui tratada com uma empatia e profissionalismo sem igual. Super recomendo."
                </p>
              </div>

              <div className="flex items-center gap-3 pt-4 border-t border-[#E8E2D8]">
                <img
                  src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80"
                  alt="Juliana M."
                  className="w-10 h-10 rounded-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h4 className="font-serif-display text-sm font-semibold text-[#1B3B2A]">Juliana Martins</h4>
                  <p className="text-xs text-[#7A7570]">Tutora da Nina (Gata)</p>
                </div>
              </div>
            </div>

            <div className="reveal-scale bg-white p-8 rounded-2xl border border-[#E8E2D8] shadow-sm relative flex flex-col justify-between" style={{ transitionDelay: '100ms' }}>
              <div className="absolute top-6 right-6 text-[#B8883A]/20">
                <Quote className="w-10 h-10" />
              </div>
              <div>
                <div className="flex items-center gap-1 text-[#B8883A] mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <p className="text-sm text-[#3A3530] leading-relaxed italic mb-6">
                  "Atendimento impecável todos os dias até às 20h. Salvaram meu cachorro em um momento de urgência no final de semana. Equipe nota 10!"
                </p>
              </div>

              <div className="flex items-center gap-3 pt-4 border-t border-[#E8E2D8]">
                <img
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80"
                  alt="Carlos R."
                  className="w-10 h-10 rounded-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h4 className="font-serif-display text-sm font-semibold text-[#1B3B2A]">Carlos Roberto</h4>
                  <p className="text-xs text-[#7A7570]">Tutor do Thor (Cão)</p>
                </div>
              </div>
            </div>

            <div className="reveal-scale bg-white p-8 rounded-2xl border border-[#E8E2D8] shadow-sm relative flex flex-col justify-between" style={{ transitionDelay: '200ms' }}>
              <div className="absolute top-6 right-6 text-[#B8883A]/20">
                <Quote className="w-10 h-10" />
              </div>
              <div>
                <div className="flex items-center gap-1 text-[#B8883A] mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <p className="text-sm text-[#3A3530] leading-relaxed italic mb-6">
                  "Estrutura fantástica em Inhoaíba/Cosmos. Preço justo, carinho imenso com os animais e explicações detalhadas em todas as consultas."
                </p>
              </div>

              <div className="flex items-center gap-3 pt-4 border-t border-[#E8E2D8]">
                <img
                  src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80"
                  alt="Patrícia S."
                  className="w-10 h-10 rounded-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h4 className="font-serif-display text-sm font-semibold text-[#1B3B2A]">Patrícia Souza</h4>
                  <p className="text-xs text-[#7A7570]">Tutora do Bob (Cão)</p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <CtaBanner onOpenBooking={() => setIsBookingOpen(true)} />

      {/* Footer */}
      <Footer
        onToggleAdmin={toggleAdmin}
        isAdmin={isAdmin}
      />

      {/* Modals */}
      <AppointmentModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        selectedService={selectedService}
      />

      <VideoModal
        isOpen={isVideoOpen}
        onClose={() => setIsVideoOpen(false)}
      />

      <ServiceDetailsModal
        service={selectedService}
        onClose={() => setSelectedService(null)}
        onBookService={(service) => {
          setSelectedService(service);
          setIsBookingOpen(true);
        }}
      />
    </div>
  );
}
