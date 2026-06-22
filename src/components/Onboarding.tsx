import React from 'react';
import { motion } from 'framer-motion';

interface OnboardingProps {
  onStart: () => void;
}

export const Onboarding: React.FC<OnboardingProps> = ({ onStart }) => {
  return (
    <div className="relative min-h-[640px] h-full flex flex-col justify-between p-6 select-none bg-[#faf9fe]">
      {/* Background Mesh Network Pattern */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none opacity-20">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <line x1="10%" y1="20%" x2="30%" y2="40%" stroke="#0058bc" strokeWidth="1" strokeDasharray="3 3" />
          <line x1="30%" y1="40%" x2="20%" y2="70%" stroke="#0058bc" strokeWidth="1" strokeDasharray="3 3" />
          <line x1="30%" y1="40%" x2="60%" y2="30%" stroke="#0058bc" strokeWidth="1" strokeDasharray="3 3" />
          <line x1="60%" y1="30%" x2="85%" y2="50%" stroke="#0058bc" strokeWidth="1" strokeDasharray="3 3" />
          <line x1="20%" y1="70%" x2="85%" y2="50%" stroke="#0058bc" strokeWidth="0.5" />
          <circle cx="10%" cy="20%" r="4" fill="#0058bc" className="animate-pulse" />
          <circle cx="30%" cy="40%" r="5" fill="#0058bc" />
          <circle cx="20%" cy="70%" r="4" fill="#0058bc" />
          <circle cx="60%" cy="30%" r="6" fill="#0058bc" className="animate-pulse" />
          <circle cx="85%" cy="50%" r="4" fill="#0058bc" />
        </svg>
      </div>

      {/* Top Header: Brand Identity */}
      <header className="relative z-10 w-full flex flex-col items-center gap-4 mt-6">
        <div className="w-20 h-20 bg-blue-50 border border-blue-100 rounded-2xl flex items-center justify-center p-3 shadow-sm">
          <span className="material-symbols-outlined text-4xl text-[#0058bc]" style={{ fontVariationSettings: "'FILL' 1" }}>
            wifi_tethering
          </span>
        </div>
        <div className="flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-50 border border-[#006e28]/10">
          <span className="material-symbols-outlined text-[#006e28] text-[16px]" style={{ fontVariationSettings: "'FILL' 1" }}>
            signal_cellular_alt
          </span>
          <span className="font-semibold text-[11px] text-[#006e28] uppercase tracking-wider">
            Mesh Network Ready
          </span>
        </div>
      </header>

      {/* Center Narrative */}
      <section className="relative z-10 w-full max-w-sm mx-auto text-center flex flex-col gap-4 my-auto">
        <h1 className="font-extrabold text-[28px] md:text-[34px] leading-tight text-[#1a1b1f] tracking-tight">
          Conectividade sem limites.
        </h1>
        <p className="text-[15px] leading-relaxed text-[#414755] px-2 font-normal">
          Comunique-se, envie arquivos e faça chamadas mesmo sem internet. Usando apenas a força da rede mesh ao seu redor.
        </p>
      </section>

      {/* Bottom Section Action & Features */}
      <footer className="relative z-10 w-full max-w-sm mx-auto flex flex-col gap-6 items-center mb-6">
        {/* Features tiles */}
        <div className="grid grid-cols-3 gap-2.5 w-full">
          <div className="bg-white/40 backdrop-blur-md rounded-xl p-3 flex flex-col items-center gap-1.5 border border-white/60 shadow-sm">
            <span className="material-symbols-outlined text-[#0058bc]-500 text-xl text-[#0058bc]">chat_bubble</span>
            <span className="text-[10px] font-semibold text-[#414755] uppercase tracking-wider">Mensagens</span>
          </div>
          <div className="bg-white/40 backdrop-blur-md rounded-xl p-3 flex flex-col items-center gap-1.5 border border-white/60 shadow-sm">
            <span className="material-symbols-outlined text-[#0058bc]-500 text-xl text-[#0058bc]">cloud_off</span>
            <span className="text-[10px] font-semibold text-[#414755] uppercase tracking-wider">Total Offline</span>
          </div>
          <div className="bg-white/40 backdrop-blur-md rounded-xl p-3 flex flex-col items-center gap-1.5 border border-white/60 shadow-sm">
            <span className="material-symbols-outlined text-[#0058bc]-500 text-xl text-[#0058bc]">encrypted</span>
            <span className="text-[10px] font-semibold text-[#414755] uppercase tracking-wider">P2P Encrypt</span>
          </div>
        </div>

        {/* Primary Action Button */}
        <button
          onClick={onStart}
          className="w-full h-13 bg-[#0058bc] text-white font-semibold text-[16px] rounded-xl shadow-lg shadow-[#0058bc]/25 hover:bg-[#0070eb] active:scale-[0.98] transition-all flex items-center justify-center gap-2 group cursor-pointer"
        >
          <span>Começar</span>
          <span className="material-symbols-outlined text-xl transition-transform group-hover:translate-x-1">
            arrow_forward
          </span>
        </button>

        <p className="text-[10px] font-semibold text-[#414755] opacity-60 tracking-wider uppercase">
          Criado para comunicações resilientes
        </p>
      </footer>
    </div>
  );
};
