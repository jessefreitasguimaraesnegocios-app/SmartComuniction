import React from 'react';

interface NetworkDashboardProps {
  onSimulateNewPeer: () => void;
  onSimulateIncomingMessage: (text?: string) => void;
  onSimulateFileComplete: () => void;
  signalStrength: number;
  onUpdateSignal: (strength: number) => void;
  meshMode: string;
}

export const NetworkDashboard: React.FC<NetworkDashboardProps> = ({
  onSimulateNewPeer,
  onSimulateIncomingMessage,
  onSimulateFileComplete,
  signalStrength,
  onUpdateSignal,
  meshMode
}) => {
  const getMeshModeLabel = () => {
    switch (meshMode) {
      case 'bluetooth':
        return 'Bluetooth Low Energy (BLE)';
      case 'wifi':
        return 'Wi-Fi Direct P2P';
      case 'hybrid':
        return 'Híbrido Resiliente';
      default:
        return 'Simulação Mesh';
    }
  };

  return (
    <div className="bg-white border border-gray-150 rounded-2xl p-5 shadow-lg max-w-sm w-full space-y-6">
      <div>
        <div className="flex items-center gap-2 mb-1.5">
          <span className="material-symbols-outlined text-primary text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>
            settings_suggest
          </span>
          <h2 className="text-lg font-bold text-gray-900 tracking-tight">Painel do Operador Mesh</h2>
        </div>
        <p className="text-[12px] text-gray-500 leading-normal">
          Use esta área técnica para simular eventos de rádio e testar as telas e reações offline do AirChat em tempo real.
        </p>
      </div>

      {/* Quick simulations actions */}
      <div className="space-y-3">
        <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest">Ações de Simulação</h3>
        
        <div className="grid grid-cols-1 gap-2">
          <button
            onClick={onSimulateNewPeer}
            className="flex items-center justify-between px-3 py-2 bg-blue-50 border border-blue-100 hover:bg-blue-100/50 rounded-xl text-left cursor-pointer transition-all active:scale-[0.98]"
          >
            <div className="flex items-center gap-2 text-xs font-semibold text-[#0058bc]">
              <span className="material-symbols-outlined text-sm">person_add</span>
              <span>Aparecer Dispositivo Próximo</span>
            </div>
            <span className="text-[10px] bg-blue-200/50 text-[#0058bc] px-1.5 py-0.5 rounded-md font-bold">Peers</span>
          </button>

          <button
            onClick={() => onSimulateIncomingMessage()}
            className="flex items-center justify-between px-3 py-2 bg-[#6ffb85]/10 border border-[#006e28]/10 hover:bg-[#6ffb85]/20 rounded-xl text-left cursor-pointer transition-all active:scale-[0.98]"
          >
            <div className="flex items-center gap-2 text-xs font-semibold text-emerald-800">
              <span className="material-symbols-outlined text-sm">chat_bubble</span>
              <span>Forçar Resposta de Gabriel</span>
            </div>
            <span className="text-[10px] bg-[#6ffb85]/30 text-emerald-800 px-1.5 py-0.5 rounded-md font-bold">Msg</span>
          </button>

          <button
            onClick={onSimulateFileComplete}
            className="flex items-center justify-between px-3 py-2 bg-orange-50 border border-orange-100 hover:bg-orange-100/50 rounded-xl text-left cursor-pointer transition-all active:scale-[0.98]"
          >
            <div className="flex items-center gap-2 text-xs font-semibold text-orange-800">
              <span className="material-symbols-outlined text-sm">rocket_launch</span>
              <span>Completar Envio de PDF</span>
            </div>
            <span className="text-[10px] bg-orange-200/50 text-orange-800 px-1.5 py-0.5 rounded-md font-bold">PDF</span>
          </button>
        </div>
      </div>

      {/* Signal Strength Simulator */}
      <div className="space-y-3">
        <div className="flex justify-between items-center text-xs font-bold text-gray-400 uppercase tracking-widest">
          <span>Potência do Sinal Local</span>
          <span className="text-gray-900 border border-gray-150 px-2 py-0.5 rounded bg-gray-50 text-[10px]">
            {signalStrength}% ({signalStrength >= 80 ? 'Excelente' : signalStrength >= 50 ? 'Estável' : 'Muito Fraco'})
          </span>
        </div>

        <input
          type="range"
          min="10"
          max="100"
          step="10"
          value={signalStrength}
          onChange={(e) => onUpdateSignal(Number(e.target.value))}
          className="w-full accent-emerald-500 cursor-pointer"
        />
        <p className="text-[10px] text-gray-400 leading-normal">
          Alterar a qualidade do sinal afeta a telemetria mostrada nas chamadas de vídeo ao vivo (Qualidade Adaptativa).
        </p>
      </div>

      {/* Active Diagnostics */}
      <div className="bg-gray-50 border border-gray-150 rounded-xl p-3.5 space-y-2.5">
        <h4 className="text-[11px] font-bold text-gray-500 uppercase tracking-widest">Status do Roteador Mesh</h4>
        
        <div className="grid grid-cols-2 gap-2 text-[11px]">
          <div className="bg-white p-2 rounded-lg border border-gray-150">
            <span className="text-gray-400 block text-[9px] uppercase tracking-wider">Protocolo</span>
            <span className="font-bold text-gray-900 leading-none truncate block mt-0.5">
              {getMeshModeLabel()}
            </span>
          </div>
          <div className="bg-white p-2 rounded-lg border border-gray-150">
            <span className="text-gray-400 block text-[9px] uppercase tracking-wider">Status Local</span>
            <span className="font-bold text-emerald-600 leading-none block mt-0.5 flex items-center gap-1">
              <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full inline-block"></span>
              Ativo / Seguro
            </span>
          </div>
        </div>
      </div>

      {/* Explanation of Mesh networks */}
      <div className="border-t border-gray-150 pt-4">
        <h4 className="text-xs font-bold text-gray-900 tracking-tight mb-2">Como funciona a Rede Mesh?</h4>
        <ul className="space-y-2 text-[11px] text-gray-500 leading-relaxed list-disc pl-4">
          <li><strong>Sem Servidor</strong>: Os telefones se conectam diretamente em cadeia física usando suas próprias placas de rádio BLE e Wi-Fi Direct.</li>
          <li><strong>Retransmissões (Relays)</strong>: Dispositivos mais distantes encaminham pacotes criptografados de outros celulares para cobrir distâncias quilométricas.</li>
          <li><strong>Chaves Privadas</strong>: Suas conversas não passam por nuvens; as assinaturas de integridade são validadas de ponta a ponta de forma autônoma.</li>
        </ul>
      </div>
    </div>
  );
};
