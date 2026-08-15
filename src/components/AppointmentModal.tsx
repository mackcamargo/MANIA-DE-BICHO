import React, { useState } from 'react';
import { X, Calendar, Clock, CheckCircle2, Shield, User, Mail, Phone, Heart } from 'lucide-react';
import { AppointmentData, ServiceItem } from '../types';

interface AppointmentModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedService?: ServiceItem | null;
}

export const AppointmentModal: React.FC<AppointmentModalProps> = ({ isOpen, onClose, selectedService }) => {
  const [formData, setFormData] = useState<AppointmentData>({
    petName: '',
    petType: 'dog',
    breed: '',
    ownerName: '',
    email: '',
    phone: '',
    service: selectedService ? selectedService.title : 'Consulta Clínica',
    date: '',
    time: '09:00',
    notes: ''
  });

  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const existing = JSON.parse(localStorage.getItem('mania_bicho_appointments') || '[]');
    const newAppointment = { ...formData, id: Date.now(), createdAt: new Date().toISOString() };
    localStorage.setItem('mania_bicho_appointments', JSON.stringify([...existing, newAppointment]));
    setSubmitted(true);
  };

  const resetAndClose = () => {
    setSubmitted(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
      <div className="bg-[#F3EFE6] border border-[#E8E2D8] rounded-2xl w-full max-w-xl overflow-hidden shadow-2xl relative">
        
        <div className="bg-[#1B3B2A] text-white p-6 relative">
          <button
            onClick={resetAndClose}
            className="absolute top-6 right-6 text-white/80 hover:text-white bg-white/10 hover:bg-white/20 p-2 rounded-full transition-colors"
            aria-label="Fechar"
          >
            <X className="w-5 h-5" />
          </button>
          
          <div className="flex items-center gap-2 mb-2 text-[#B8883A]">
            <Shield className="w-5 h-5" />
            <span className="text-xs uppercase tracking-widest font-semibold">MANIA DE BICHO VETERINÁRIA</span>
          </div>
          <h3 className="font-serif-display text-2xl font-normal">
            {submitted ? 'Consulta Agendada com Sucesso!' : 'Agendar Consulta Veterinária'}
          </h3>
          <p className="text-xs text-[#E8E2D8] mt-1">
            {submitted ? 'Entraremos em contato via WhatsApp para confirmação.' : 'Atendimento todos os dias das 8h às 20h em Cosmos, RJ.'}
          </p>
        </div>

        {submitted ? (
          <div className="p-8 text-center flex flex-col items-center">
            <div className="w-16 h-16 rounded-full bg-[#1B3B2A]/10 text-[#1B3B2A] flex items-center justify-center mb-6">
              <CheckCircle2 className="w-10 h-10 text-[#B8883A]" />
            </div>
            <h4 className="font-serif-display text-2xl font-medium text-[#1B3B2A] mb-2">Obrigado, {formData.ownerName}!</h4>
            <p className="text-sm text-[#3A3530] max-w-md mb-6 leading-relaxed">
              Recebemos o pedido de agendamento para <span className="font-semibold text-[#1B3B2A]">{formData.petName}</span> ({formData.petType}) em <span className="font-semibold text-[#1B3B2A]">{formData.date} às {formData.time}</span> ({formData.service}). Nossa equipe entrará em contato em instantes.
            </p>
            <button
              onClick={resetAndClose}
              className="bg-[#1B3B2A] hover:bg-[#254E38] text-white px-8 py-3 rounded-lg text-sm font-semibold transition-colors shadow"
            >
              Voltar ao Início
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 sm:p-8 max-h-[75vh] overflow-y-auto space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#1B3B2A] mb-1">Nome do Pet *</label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-[#7A7570]">
                    <Heart className="w-4 h-4 text-[#B8883A]" />
                  </span>
                  <input
                    type="text"
                    required
                    value={formData.petName}
                    onChange={(e) => setFormData({ ...formData, petName: e.target.value })}
                    placeholder="Ex: Mel"
                    className="w-full pl-10 pr-4 py-2.5 bg-white border border-[#E8E2D8] rounded-lg text-sm text-[#3A3530] focus:outline-none focus:border-[#1B3B2A]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#1B3B2A] mb-1">Espécie *</label>
                <select
                  value={formData.petType}
                  onChange={(e) => setFormData({ ...formData, petType: e.target.value as any })}
                  className="w-full px-4 py-2.5 bg-white border border-[#E8E2D8] rounded-lg text-sm text-[#3A3530] focus:outline-none focus:border-[#1B3B2A]"
                >
                  <option value="dog">Cão</option>
                  <option value="cat">Gato</option>
                  <option value="bird">Ave</option>
                  <option value="exotic">Pet Exótico</option>
                  <option value="other">Outro</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#1B3B2A] mb-1">Raça / Espécie (Opcional)</label>
                <input
                  type="text"
                  value={formData.breed}
                  onChange={(e) => setFormData({ ...formData, breed: e.target.value })}
                  placeholder="Ex: Poodle, Persa..."
                  className="w-full px-4 py-2.5 bg-white border border-[#E8E2D8] rounded-lg text-sm text-[#3A3530] focus:outline-none focus:border-[#1B3B2A]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#1B3B2A] mb-1">Serviço Desejado *</label>
                <select
                  value={formData.service}
                  onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                  className="w-full px-4 py-2.5 bg-white border border-[#E8E2D8] rounded-lg text-sm text-[#3A3530] focus:outline-none focus:border-[#1B3B2A]"
                >
                  <option value="Consulta Clínica">Consulta Clínica</option>
                  <option value="Cirurgias">Cirurgias</option>
                  <option value="Exames e Lab.">Exames e Lab.</option>
                  <option value="Internação">Internação</option>
                  <option value="Vacinação">Vacinação</option>
                  <option value="Limpeza de Tártaro">Limpeza de Tártaro</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#1B3B2A] mb-1">Nome do Tutor *</label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-[#7A7570]">
                    <User className="w-4 h-4 text-[#B8883A]" />
                  </span>
                  <input
                    type="text"
                    required
                    value={formData.ownerName}
                    onChange={(e) => setFormData({ ...formData, ownerName: e.target.value })}
                    placeholder="Seu Nome Completo"
                    className="w-full pl-10 pr-4 py-2.5 bg-white border border-[#E8E2D8] rounded-lg text-sm text-[#3A3530] focus:outline-none focus:border-[#1B3B2A]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#1B3B2A] mb-1">E-mail *</label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-[#7A7570]">
                    <Mail className="w-4 h-4 text-[#B8883A]" />
                  </span>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="voce@exemplo.com"
                    className="w-full pl-10 pr-4 py-2.5 bg-white border border-[#E8E2D8] rounded-lg text-sm text-[#3A3530] focus:outline-none focus:border-[#1B3B2A]"
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#1B3B2A] mb-1">Telefone / WhatsApp *</label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-[#7A7570]">
                    <Phone className="w-4 h-4 text-[#B8883A]" />
                  </span>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="(21) 99999-9999"
                    className="w-full pl-10 pr-4 py-2.5 bg-white border border-[#E8E2D8] rounded-lg text-sm text-[#3A3530] focus:outline-none focus:border-[#1B3B2A]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#1B3B2A] mb-1">Data Preferida *</label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-[#7A7570]">
                    <Calendar className="w-4 h-4 text-[#B8883A]" />
                  </span>
                  <input
                    type="date"
                    required
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    className="w-full pl-10 pr-4 py-2.5 bg-white border border-[#E8E2D8] rounded-lg text-sm text-[#3A3530] focus:outline-none focus:border-[#1B3B2A]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#1B3B2A] mb-1">Horário *</label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-[#7A7570]">
                    <Clock className="w-4 h-4 text-[#B8883A]" />
                  </span>
                  <select
                    value={formData.time}
                    onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                    className="w-full pl-10 pr-4 py-2.5 bg-white border border-[#E8E2D8] rounded-lg text-sm text-[#3A3530] focus:outline-none focus:border-[#1B3B2A]"
                  >
                    <option value="09:00">09:00</option>
                    <option value="11:00">11:00</option>
                    <option value="14:00">14:00</option>
                    <option value="16:30">16:30</option>
                    <option value="18:30">18:30</option>
                  </select>
                </div>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#1B3B2A] mb-1">Observações ou Sintomas</label>
              <textarea
                rows={3}
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                placeholder="Conte-nos brevemente o motivo da consulta..."
                className="w-full px-4 py-2.5 bg-white border border-[#E8E2D8] rounded-lg text-sm text-[#3A3530] focus:outline-none focus:border-[#1B3B2A]"
              ></textarea>
            </div>

            <div className="pt-2">
              <button
                type="submit"
                className="w-full bg-[#1B3B2A] hover:bg-[#254E38] text-white py-3.5 rounded-lg text-sm font-semibold transition-colors shadow-md flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Confirmar Agendamento</span>
              </button>
            </div>
          </form>
        )}

      </div>
    </div>
  );
};
