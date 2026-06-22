import React, { useState } from 'react';
import { Peer } from '../types';
import { QRCodeScanner } from './QRCodeScanner';

interface DiscoveryProps {
  peers: Peer[];
  onConnectPeer: (id: string, customPeer?: Peer) => void;
  connectedPeerIds: string[];
  myUsername?: string;
}

export const Discovery: React.FC<DiscoveryProps> = ({
  peers,
  onConnectPeer,
  connectedPeerIds,
  myUsername
}) => {
  const [connectingPeers, setConnectingPeers] = useState<Record<string, boolean>>({});
  const [showQRScanner, setShowQRScanner] = useState(false);

  const handleConnectClick = (peerId: string) => {
    if (connectedPeerIds.includes(peerId) || connectingPeers[peerId]) return;

    // Simulate connection delay
    setConnectingPeers((prev) => ({ ...prev, [peerId]: true }));
    setTimeout(() => {
      setConnectingPeers((prev) => ({ ...prev, [peerId]: false }));
      onConnectPeer(peerId);
      // Native vibe feedback if device allows
      if (typeof window !== 'undefined' && window.navigator && window.navigator.vibrate) {
        window.navigator.vibrate(50);
      }
    }, 1200);
  };

  return (
    <div className="flex flex-col h-full bg-[#faf9fe]">
      {/* Search Radar Visualization */}
      <div className="relative w-full h-56 flex flex-col items-center justify-center pt-4">
        {/* Animated Rings */}
        <div className="absolute w-24 h-24 bg-[#0058bc]/5 rounded-full animate-ping duration-3000 pointer-events-none"></div>
        <div className="absolute w-36 h-36 bg-[#0058bc]/5 rounded-full animate-ping duration-[4000ms] pointer-events-none delay-500"></div>
        <div className="absolute w-48 h-48 bg-[#0058bc]/5 rounded-full animate-ping duration-[5000ms] pointer-events-none delay-1000"></div>

        {/* Central Scanner Node */}
        <div className="relative z-10 w-20 h-20 bg-white/40 backdrop-blur-md rounded-full flex items-center justify-center border border-white/60 shadow-md">
          <div className="w-14 h-14 bg-[#0058bc] rounded-full flex items-center justify-center shadow-lg shadow-[#0058bc]/30">
            <span className="material-symbols-outlined text-white text-3xl animate-pulse">
              radar
            </span>
          </div>
        </div>

        {/* Status Badge */}
        <div className="absolute bottom-4 flex items-center gap-2 px-4 py-1.5 bg-[#6ffb85]/15 border border-[#006e28]/15 rounded-full shadow-sm">
          <span className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-pulse"></span>
          <span className="font-semibold text-[10px] text-[#006e28] uppercase tracking-wider">
            Escaneando Proximidade
          </span>
        </div>
      </div>

      {/* QR Code Quick Sync Button Bar */}
      <div className="px-5 pb-4">
        <button
          onClick={() => setShowQRScanner(true)}
          className="w-full bg-[#0058bc]/10 hover:bg-[#0058bc]/15 border border-[#0058bc]/15 text-[#0058bc] rounded-2xl p-3 flex items-center justify-between transition-all group active:scale-98 cursor-pointer shadow-sm"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#0058bc] text-white flex items-center justify-center shadow-md shadow-[#0058bc]/25">
              <span className="material-symbols-outlined text-[22px]">qr_code_scanner</span>
            </div>
            <div className="text-left">
              <span className="block text-[13.5px] font-bold text-gray-900 leading-tight">
                Instalar Nó por QR Code
              </span>
              <span className="block text-[10px] text-gray-500 font-semibold mt-0.5">
                Escanear outro nó ou mostrar o seu QR
              </span>
            </div>
          </div>
          <span className="material-symbols-outlined text-gray-400 group-hover:translate-x-0.5 transition-transform text-xs pr-1">
            arrow_forward_ios
          </span>
        </button>
      </div>

      {/* Discovered Devices List */}
      <div className="flex-1 px-5 space-y-4 pb-20 overflow-y-auto">
        <h2 className="font-semibold text-[11px] text-[#414755] uppercase tracking-widest pl-1">
          Dispositivos Próximos
        </h2>

        <div className="space-y-3">
          {peers.map((peer) => {
            const isConnected = connectedPeerIds.includes(peer.id);
            const isConnecting = connectingPeers[peer.id];

            return (
              <div
                key={peer.id}
                className="bg-white/40 backdrop-blur-md border border-white/60 rounded-xl p-4 flex items-center justify-between shadow-sm transition-all hover:translate-y-[-1px] hover:shadow-md"
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-12 h-12 rounded-xl bg-gray-100 flex items-center justify-center text-gray-500">
                    <span className="material-symbols-outlined text-2xl">
                      {peer.deviceType === 'laptop_mac' ? 'laptop_mac' : 'smartphone'}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-[15px] text-[#1a1b1f] leading-snug">
                      {peer.name}
                    </h3>
                    <div className="flex items-center gap-1.5 mt-0.5">
                      <span
                        className={`material-symbols-outlined text-[13px] ${
                          peer.connectionType === 'Active Mesh'
                            ? 'text-emerald-600'
                            : peer.connectionType === 'Relay Node'
                            ? 'text-blue-600'
                            : 'text-gray-400'
                        }`}
                        style={{ fontVariationSettings: "'FILL' 1" }}
                      >
                        {peer.connectionType === 'Active Mesh'
                          ? 'network_wifi_3_bar'
                          : peer.connectionType === 'Relay Node'
                          ? 'hub'
                          : 'signal_cellular_alt'}
                      </span>
                      <span
                        className={`text-[11px] font-medium ${
                          peer.connectionType === 'Active Mesh'
                            ? 'text-emerald-600'
                            : peer.connectionType === 'Relay Node'
                            ? 'text-blue-600'
                            : 'text-gray-500'
                        }`}
                      >
                        {peer.connectionType}
                      </span>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => handleConnectClick(peer.id)}
                  disabled={isConnected || isConnecting}
                  className={`px-4 py-1.5 rounded-full text-[11px] font-semibold tracking-wider transition-all duration-300 min-w-[90px] text-center cursor-pointer ${
                    isConnected
                      ? 'bg-emerald-500 text-white shadow-sm shadow-emerald-500/20'
                      : isConnecting
                      ? 'bg-gray-200 text-gray-400 cursor-not-allowed flex items-center justify-center'
                      : 'bg-[#0058bc] text-white shadow-sm shadow-[#0058bc]/15 hover:bg-[#0070eb] active:scale-95'
                  }`}
                >
                  {isConnected ? (
                    <span className="flex items-center justify-center gap-1">
                      <span className="material-symbols-outlined text-sm font-bold">done</span>
                      Conectado
                    </span>
                  ) : isConnecting ? (
                    <span className="material-symbols-outlined text-sm animate-spin">sync</span>
                  ) : (
                    'Conectar'
                  )}
                </button>
              </div>
            );
          })}
        </div>

        {/* Footer Protected Identity */}
        <div className="pt-6 text-center">
          <div className="inline-flex items-center gap-2 bg-[#f4f3f8]/80 backdrop-blur-md px-4 py-2 border border-gray-100 rounded-full">
            <span className="material-symbols-outlined text-[#006e28] text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>
              verified_user
            </span>
            <p className="text-[11px] font-medium text-[#414755]">
              Sua identidade está protegida por chaves locais.
            </p>
          </div>
        </div>
      </div>

      {showQRScanner && (
        <QRCodeScanner
          myUsername={myUsername || 'Nó Principal [iOS]'}
          onScanSuccess={(scannedPeer) => {
            onConnectPeer(scannedPeer.id, scannedPeer);
          }}
          onRequestClose={() => setShowQRScanner(false)}
        />
      )}
    </div>
  );
};
