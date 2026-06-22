import React, { useState } from 'react';

interface SettingsViewProps {
  currentUsername: string;
  onUpdateUsername: (name: string) => void;
  meshMode: string;
  onChangeMeshMode: (mode: string) => void;
  antennaRange: number;
  onUpdateRange: (range: number) => void;
  onResetSimulation: () => void;
  isNightMode: boolean;
  onToggleNightMode: () => void;
}

export const SettingsView: React.FC<SettingsViewProps> = ({
  currentUsername,
  onUpdateUsername,
  meshMode,
  onChangeMeshMode,
  antennaRange,
  onUpdateRange,
  onResetSimulation,
  isNightMode,
  onToggleNightMode
}) => {
  const [usernameInput, setUsernameInput] = useState(currentUsername);
  const [isSaved, setIsSaved] = useState(false);
  const [cryptoKey, setCryptoKey] = useState('p2p_sec_key_77bc991a_local');

  const handleSaveUsername = (e: React.FormEvent) => {
    e.preventDefault();
    if (usernameInput.trim()) {
      onUpdateUsername(usernameInput.trim());
      setIsSaved(true);
      setTimeout(() => setIsSaved(false), 2000);
    }
  };

  const generateNewKey = () => {
    const randomHex = Math.random().toString(16).substr(2, 8);
    setCryptoKey(`p2p_sec_key_${randomHex}_local`);
  };

  return (
    <div className="flex flex-col h-full bg-[#faf9fe] overflow-y-auto px-5 pb-24 pt-4">
      <h2 className="font-semibold text-[11px] text-[#414755] uppercase tracking-widest pl-1 mb-4">
        Configurações do Nó Mesh
      </h2>

      <div className="space-y-6">
        {/* Profile Card component */}
        <section className="bg-white/40 backdrop-blur-md border border-white/60 p-4 rounded-xl shadow-sm">
          <h3 className="font-bold text-sm text-[#1a1b1f] mb-3 flex items-center gap-1.5">
            <span className="material-symbols-outlined text-lg text-[#0058bc]">account_circle</span>
            Identidade do Dispositivo
          </h3>
          <form onSubmit={handleSaveUsername} className="space-y-3">
            <div>
              <label className="block text-[11px] font-semibold text-gray-500 uppercase tracking-wider mb-1">
                Nome do Nó / Apelido Visível
              </label>
              <input
                type="text"
                value={usernameInput}
                onChange={(e) => setUsernameInput(e.target.value)}
                className="w-full h-11 px-4 bg-gray-50 border border-gray-200 rounded-lg text-sm text-gray-900 outline-none focus:ring-2 focus:ring-[#0058bc]/20 focus:border-[#0058bc] transition-all"
                placeholder="Ex: iPhone de Gabriel"
              />
            </div>
            <button
              type="submit"
              className="w-full h-10 bg-[#0058bc] hover:bg-[#0070eb] text-white text-xs font-semibold rounded-lg shadow-md hover:scale-[1.01] active:scale-95 transition-all flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <span className="material-symbols-outlined text-sm">save</span>
              {isSaved ? 'Apelido Atualizado!' : 'Salvar Alterações'}
            </button>
          </form>
        </section>

        {/* Night Mode Toggle */}
        <section className="bg-white/40 backdrop-blur-md border border-white/60 p-4 rounded-xl shadow-sm">
          <h3 className="font-bold text-sm text-[#1a1b1f] mb-3 flex items-center gap-1.5">
            <span className="material-symbols-outlined text-lg text-[#0058bc]">dark_mode</span>
            Visibilidade e Tema
          </h3>
          <div className="flex items-center justify-between p-3 rounded-lg border border-gray-150 bg-white/20">
            <div className="pr-2">
              <span className="text-xs font-bold text-gray-900 block">Tema Noturno / Alto Contraste</span>
              <p className="text-[10px] text-gray-400 mt-0.5 font-medium leading-relaxed">
                Ajusta as paletas para tons pretos de alta visibilidade. Perfeito para noites ou ambientes de alta radiação solar externa.
              </p>
            </div>
            <button
              onClick={onToggleNightMode}
              type="button"
              className={`w-12 h-6 rounded-full p-0.5 transition-colors duration-200 shrink-0 cursor-pointer focus:outline-none ${
                isNightMode ? 'bg-emerald-500' : 'bg-gray-300'
              }`}
            >
              <div
                className={`bg-white w-5 h-5 rounded-full shadow-sm transform transition-transform duration-200 ${
                  isNightMode ? 'translate-x-6' : 'translate-x-0'
                }`}
              />
            </button>
          </div>
        </section>

        {/* Transmission Protocol Options */}
        <section className="bg-white/40 backdrop-blur-md border border-white/60 p-4 rounded-xl shadow-sm">
          <h3 className="font-bold text-sm text-[#1a1b1f] mb-3 flex items-center gap-1.5">
            <span className="material-symbols-outlined text-lg text-[#0058bc]">router</span>
            Protocolos Ativos de Malha (Mesh)
          </h3>
          <div className="space-y-2">
            {[
              { id: 'bluetooth', label: 'Bluetooth Low Energy (BLE) Mesh', desc: 'Conexão ultra-baixa energia para redes locais de curto alcance.' },
              { id: 'wifi', label: 'Wi-Fi Direct Peer-to-Peer', desc: 'Permite transferências de arquivos em alta velocidade sem roteadores.' },
              { id: 'hybrid', label: 'Híbrido Resiliente (BLE + Wi-Fi)', desc: 'Combinação inteligente para máxima cobertura e retransmissões automáticas.' }
            ].map((mode) => (
              <label
                key={mode.id}
                onClick={() => onChangeMeshMode(mode.id)}
                className={`block p-3 rounded-lg border-2 cursor-pointer transition-all ${
                  meshMode === mode.id
                    ? 'border-[#0058bc] bg-[#0058bc]/5'
                    : 'border-gray-100 hover:border-gray-200 bg-white/20'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-gray-900">{mode.label}</span>
                  <div
                    className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                      meshMode === mode.id ? 'border-[#0058bc]' : 'border-gray-300'
                    }`}
                  >
                    {meshMode === mode.id && <div className="w-2 h-2 rounded-full bg-[#0058bc]"></div>}
                  </div>
                </div>
                <p className="text-[11px] text-gray-500 mt-1 leading-normal">{mode.desc}</p>
              </label>
            ))}
          </div>
        </section>

        {/* Range Power Simulation */}
        <section className="bg-white/40 backdrop-blur-md border border-white/60 p-4 rounded-xl shadow-sm">
          <div className="flex justify-between items-center mb-3">
            <h3 className="font-bold text-sm text-[#1a1b1f] flex items-center gap-1.5">
              <span className="material-symbols-outlined text-lg text-[#0058bc]">sensors</span>
              Potência da Antena do Dispositivo
            </h3>
            <span className="text-xs font-bold text-[#0058bc] bg-blue-50 px-2 py-0.5 rounded-md">
              {antennaRange} metros
            </span>
          </div>

          <p className="text-[11px] text-gray-500 mb-3 leading-normal">
            Simule maior ganho de rádio para descobrir e retransmitir mensagens para pontos de malha mais distantes.
          </p>

          <input
            type="range"
            min="5"
            max="150"
            step="5"
            value={antennaRange}
            onChange={(e) => onUpdateRange(Number(e.target.value))}
            className="w-full accent-[#0058bc] cursor-pointer"
          />
          <div className="flex justify-between text-[9px] text-gray-400 font-semibold uppercase tracking-wider mt-1 px-1">
            <span>Potência Reduzida (5m)</span>
            <span>Alta Potência (150m)</span>
          </div>
        </section>

        {/* Cryptography section simulating local security keys */}
        <section className="bg-white/40 backdrop-blur-md border border-white/60 p-4 rounded-xl shadow-sm">
          <h3 className="font-bold text-sm text-[#1a1b1f] mb-2 flex items-center gap-1.5">
            <span className="material-symbols-outlined text-lg text-[#0058bc]">vpn_key</span>
            Chave P2P de Assinatura Local
          </h3>
          <p className="text-[11px] text-gray-500 mb-3 leading-normal">
            Esta chave garante a criptografia de suas mensagens sem servidores centralizados. Cada nó gera sua própria assinatura.
          </p>

          <div className="flex items-center gap-2">
            <div className="flex-1 bg-gray-100 px-3 py-2 rounded-lg font-mono text-[10px] text-gray-600 border border-gray-150 break-all select-all select-none">
              {cryptoKey}
            </div>
            <button
              onClick={generateNewKey}
              title="Gerar Nova Chave"
              className="w-10 h-10 flex items-center justify-center bg-gray-100 hover:bg-gray-200 border border-gray-200 rounded-lg active:scale-95 transition-all text-gray-500 cursor-pointer"
            >
              <span className="material-symbols-outlined text-lg">autorenew</span>
            </button>
          </div>
        </section>

        {/* Reset State button */}
        <section className="pt-2">
          <button
            onClick={() => {
              if (window.confirm('Deseja mesmo redefinir toda a simulação do AirChat para as mensagens de fábrica?')) {
                onResetSimulation();
              }
            }}
            className="w-full h-11 bg-red-50 hover:bg-red-100 border border-red-200 text-red-600 rounded-lg text-xs font-semibold hover:scale-[1.01] active:scale-95 transition-all flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <span className="material-symbols-outlined text-sm">restart_alt</span>
            Redefinir Simulador Offline
          </button>
        </section>
      </div>
    </div>
  );
};
