import React, { useState } from 'react';
import { Shield, X, Database, Check, ExternalLink } from 'lucide-react';
import { SUPABASE_CONFIG } from '../utils/supabaseStorage';

interface AdminPanelProps {
  onClose: () => void;
}

export const AdminPanel: React.FC<AdminPanelProps> = ({ onClose }) => {
  const [url, setUrl] = useState(SUPABASE_CONFIG.SUPABASE_URL);
  const [key, setKey] = useState(SUPABASE_CONFIG.SERVICE_KEY);
  const [bucket, setBucket] = useState(SUPABASE_CONFIG.BUCKET_NAME);
  const [saved, setSaved] = useState(false);

  const handleSaveConfig = (e: React.FormEvent) => {
    e.preventDefault();
    SUPABASE_CONFIG.SUPABASE_URL = url;
    SUPABASE_CONFIG.SERVICE_KEY = key;
    SUPABASE_CONFIG.BUCKET_NAME = bucket;
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <aside aria-label="Painel Administrativo" className="fixed top-0 left-0 right-0 z-[100] bg-[#1B3B2A] text-white border-b-2 border-[#B8883A] shadow-2xl py-3 px-4 sm:px-8 animate-slideDown">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-4">
        
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-[#B8883A] text-white flex items-center justify-center font-bold">
            🐾
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-serif-display text-base font-bold text-white">Painel Admin — Mania de Bicho</span>
              <span className="bg-[#B8883A] text-[#1B3B2A] text-[10px] font-bold px-2 py-0.5 rounded-full uppercase">Ativo</span>
            </div>
            <p className="text-xs text-[#E8E2D8]">
              Modo de edição ativado. Clique em qualquer placeholder de foto na página para fazer upload direto.
            </p>
          </div>
        </div>

        {/* Supabase config quick form */}
        <form onSubmit={handleSaveConfig} className="flex flex-wrap items-center gap-2 text-xs">
          <div className="flex items-center gap-1 bg-[#142D20] px-3 py-1.5 rounded border border-white/10">
            <Database className="w-3.5 h-3.5 text-[#B8883A]" />
            <input
              type="text"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="Supabase URL"
              className="bg-transparent text-white placeholder-white/40 focus:outline-none w-36 sm:w-44"
            />
          </div>
          <div className="flex items-center gap-1 bg-[#142D20] px-3 py-1.5 rounded border border-white/10">
            <input
              type="password"
              value={key}
              onChange={(e) => setKey(e.target.value)}
              placeholder="Service Key"
              className="bg-transparent text-white placeholder-white/40 focus:outline-none w-28 sm:w-36"
            />
          </div>
          <button
            type="submit"
            className="bg-[#B8883A] hover:bg-[#A07530] text-[#1B3B2A] font-bold px-3 py-1.5 rounded transition-colors flex items-center gap-1"
          >
            {saved ? <Check className="w-3.5 h-3.5" /> : null}
            <span>{saved ? 'Salvo!' : 'Configurar'}</span>
          </button>
        </form>

        {/* Exit button */}
        <button
          onClick={onClose}
          className="bg-white/10 hover:bg-white/20 text-white px-4 py-1.5 rounded text-xs font-semibold transition-colors flex items-center gap-1.5"
        >
          <X className="w-4 h-4" />
          <span>Sair do Admin</span>
        </button>

      </div>
    </aside>
  );
};
