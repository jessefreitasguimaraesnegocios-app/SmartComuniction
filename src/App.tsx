import React, { useState, useEffect } from 'react';
import { Onboarding } from './components/Onboarding';
import { Discovery } from './components/Discovery';
import { MessagesList } from './components/MessagesList';
import { ChatView } from './components/ChatView';
import { CallView } from './components/CallView';
import { SettingsView } from './components/SettingsView';
import { NetworkDashboard } from './components/NetworkDashboard';
import { Peer, Thread, Message } from './types';
import {
  initialPeers,
  initialThreads,
  initialGabrielMessages,
  initialAnaMessages,
  initialTrilheirosMessages,
  automatedGabrielReplies,
  automatedAnaReplies,
  automatedTrilheirosReplies
} from './mockData';

export default function App() {
  // Screen routing state: 'onboarding' | 'discovery' | 'messages' | 'chat' | 'call' | 'settings'
  const [activeScreen, setActiveScreen] = useState<'onboarding' | 'discovery' | 'messages' | 'chat' | 'call' | 'settings'>('onboarding');
  const [bottomNavActive, setBottomNavActive] = useState<'messages' | 'discovery' | 'settings'>('messages');

  const [peers, setPeers] = useState<Peer[]>(initialPeers);
  const [connectedPeerIds, setConnectedPeerIds] = useState<string[]>(['peer1', 'peer3']); // Start with Gabriel & MacBook Pro connected
  const [threads, setThreads] = useState<Thread[]>(initialThreads);
  const [activeThread, setActiveThread] = useState<Thread | null>(null);

  // Chat memory
  const [messagesMap, setMessagesMap] = useState<Record<string, Message[]>>({
    gabriel: initialGabrielMessages,
    ana: initialAnaMessages,
    trilheiros: initialTrilheirosMessages
  });

  // Calling state
  const [callType, setCallType] = useState<'voice' | 'video'>('video');

  // Custom User parameters
  const [username, setUsername] = useState('Nó Principal [iOS]');
  const [meshMode, setMeshMode] = useState('hybrid');
  const [antennaRange, setAntennaRange] = useState(60);
  const [signalStrength, setSignalStrength] = useState(90);
  const [isNightMode, setIsNightMode] = useState(false);

  // Status Notification popup
  const [toastMessage, setShowToastMessage] = useState<string | null>(null);

  const triggerToast = (text: string) => {
    setShowToastMessage(text);
    setTimeout(() => {
      setShowToastMessage(null);
    }, 3000);
  };

  // Simulated peer connection
  const handleConnectPeer = (peerId: string, customPeer?: Peer) => {
    if (customPeer) {
      setPeers((prev) => {
        if (prev.some((p) => p.id === customPeer.id)) return prev;
        return [...prev, customPeer];
      });
      setConnectedPeerIds((prev) => {
        if (prev.includes(customPeer.id)) return prev;
        return [...prev, customPeer.id];
      });
      // Register custom message thread
      setThreads((prev) => {
        if (prev.some((t) => t.id === customPeer.id)) return prev;
        return [
          ...prev,
          {
            id: customPeer.id,
            name: customPeer.name,
            avatarUrl: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=150&q=85',
            lastMessage: 'Conectado de forma segura através do escaneamento do QR Code.',
            time: 'Agora mesmo',
            unread: false,
            type: 'direct'
          }
        ];
      });
      triggerToast(`Nó "${customPeer.name}" conectado com sucesso via QR Code!`);
      return;
    }

    if (connectedPeerIds.includes(peerId)) return;
    setConnectedPeerIds((prev) => [...prev, peerId]);
    const peer = peers.find((p) => p.id === peerId);
    if (peer) {
      triggerToast(`Nó "${peer.name}" sincronizado com sucesso à rede local.`);
    }
  };

  // Add custom peer simulation from developer panel
  const handleSimulateNewPeer = () => {
    const names = [
      'iPad de Carlos',
      'Moto G8 - Mariana',
      'Asus Pro - Roberto',
      'iPhone 15 - Felipe',
      'Galaxy Watch5 - Juliana'
    ];
    const unusedNames = names.filter((n) => !peers.some((p) => p.name === n));
    const randomName = unusedNames[Math.floor(Math.random() * unusedNames.length)] || 'Celular Local Adicional';

    const newPeer: Peer = {
      id: `custom_peer_${Date.now()}`,
      name: randomName,
      deviceType: randomName.toLowerCase().includes('ipad') ? 'tablet' : 'smartphone',
      status: 'online',
      distance: `${(Math.random() * 20).toFixed(1)}m`,
      connectionType: Math.random() > 0.5 ? 'Nearby' : 'Relay Node',
      meshActive: false
    };

    setPeers((prev) => [...prev, newPeer]);
    triggerToast(`Dispositivo "${randomName}" detectado nas proximidades!`);
  };

  // Incoming peer message mock simulation
  const handleSimulateIncomingMessage = (customText?: string) => {
    // Default reply destinations based on active thread or Gabriel Silva
    const targetId = activeThread ? activeThread.id : 'gabriel';
    const relativeThread = threads.find((t) => t.id === targetId);
    if (!relativeThread) return;

    let autoReplies = automatedGabrielReplies;
    if (targetId === 'ana') autoReplies = automatedAnaReplies;
    if (targetId === 'trilheiros') autoReplies = automatedTrilheirosReplies;

    const replyText = customText || autoReplies[Math.floor(Math.random() * autoReplies.length)];

    const now = new Date();
    const mockMsg: Message = {
      id: `incoming_${Date.now()}`,
      text: replyText,
      sender: 'them',
      timestamp: now,
      time: now.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })
    };

    setMessagesMap((prev) => ({
      ...prev,
      [targetId]: [...(prev[targetId] || []), mockMsg]
    }));

    // Update latest thread message description
    setThreads((prev) =>
      prev.map((t) =>
        t.id === targetId
          ? {
              ...t,
              lastMessage: replyText,
              time: 'Agora mesmo',
              unread: activeScreen === 'chat' && activeThread?.id === targetId ? false : true
            }
          : t
      )
    );

    triggerToast(`Nova mensagem via rede Mesh de: ${relativeThread.name}`);
  };

  // Solve File uploading sim immediately
  const handleSimulateFileComplete = () => {
    const threadId = activeThread ? activeThread.id : 'gabriel';
    const chatMsgs = messagesMap[threadId] || [];
    const hasTransferring = chatMsgs.some((m) => m.file && m.file.status === 'transferring');

    if (!hasTransferring) {
      triggerToast('Nenhum envio de PDF está ativo. Toque no ícone (+) ou menu para enviar um PDF.');
      return;
    }

    setMessagesMap((prev) => {
      const current = prev[threadId] || [];
      const updated = current.map((msg) => {
        if (msg.file && msg.file.status === 'transferring') {
          return {
            ...msg,
            file: {
              ...msg.file,
              progress: 100,
              status: 'completed' as const
            }
          };
        }
        return msg;
      });
      return { ...prev, [threadId]: updated };
    });

    triggerToast('Transferência P2P de "Projeto_Final.pdf" concluída!');

    // Automatically trigger a response from Gabriel Silva after file compiles
    setTimeout(() => {
      handleSimulateIncomingMessage('Confirmado! O documento Projeto_Final.pdf foi recebido íntegro e criptografado de volta.');
    }, 1500);
  };

  // Dispatch outgoing user message with beautiful automatic feedback simulation
  const handleSendMessage = (
    text: string,
    options?: {
      fileToSend?: boolean;
      image?: string;
      audioUrl?: string;
      audioDuration?: string;
      location?: { latitude: string; longitude: string; name: string };
    }
  ) => {
    const threadId = activeThread ? activeThread.id : 'gabriel';
    const now = new Date();
    const timeString = now.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });

    let newMessage: Message;

    if (options?.fileToSend) {
      newMessage = {
        id: `msg_file_${Date.now()}`,
        text: text,
        sender: 'me',
        timestamp: now,
        time: timeString,
        delivered: false,
        file: {
          name: 'Projeto_Final.pdf',
          size: '2.4 MB',
          type: 'PDF',
          progress: 10,
          status: 'transferring'
        }
      };
    } else if (options?.image) {
      newMessage = {
        id: `msg_img_${Date.now()}`,
        text: text,
        sender: 'me',
        timestamp: now,
        time: timeString,
        image: options.image,
        delivered: true
      };
    } else if (options?.audioUrl) {
      newMessage = {
        id: `msg_audio_${Date.now()}`,
        text: text,
        sender: 'me',
        timestamp: now,
        time: timeString,
        audioUrl: options.audioUrl,
        audioDuration: options.audioDuration,
        delivered: true
      };
    } else if (options?.location) {
      newMessage = {
        id: `msg_loc_${Date.now()}`,
        text: text,
        sender: 'me',
        timestamp: now,
        time: timeString,
        location: options.location,
        delivered: true
      };
    } else {
      newMessage = {
        id: `msg_${Date.now()}`,
        text: text,
        sender: 'me',
        timestamp: now,
        time: timeString,
        delivered: true
      };
    }

    // Update message logs state
    setMessagesMap((prev) => ({
      ...prev,
      [threadId]: [...(prev[threadId] || []), newMessage]
    }));

    // Update threads index values
    setThreads((prev) =>
      prev.map((t) => {
        if (t.id === threadId) {
          let lastMsgText = text;
          if (options?.fileToSend) lastMsgText = '📎 Projeto_Final.pdf';
          else if (options?.image) lastMsgText = '📷 Foto';
          else if (options?.audioUrl) lastMsgText = '🎤 Mensagem de voz';
          else if (options?.location) lastMsgText = '📍 Localização';
          return { ...t, lastMessage: lastMsgText, time: 'Agora mesmo' };
        }
        return t;
      })
    );

    // If it was a PDF, run a progress incremental timer
    if (options?.fileToSend) {
      let currentProgress = 10;
      const interval = setInterval(() => {
        currentProgress += Math.random() * 20 + 5;
        if (currentProgress >= 100) {
          currentProgress = 100;
          clearInterval(interval);
          setMessagesMap((prev) => {
            const currentList = prev[threadId] || [];
            const mapped = currentList.map((m) =>
              m.id === newMessage.id
                ? {
                    ...m,
                    delivered: true,
                    file: m.file ? { ...m.file, progress: 100, status: 'completed' as const } : undefined
                  }
                : m
            );
            return { ...prev, [threadId]: mapped };
          });
          triggerToast('Envio de arquivo "Projeto_Final.pdf" completo!');
          
          // Trigger response from Gabriel Silva after file completes transfer
          setTimeout(() => {
            handleSimulateIncomingMessage();
          }, 1600);
        } else {
          setMessagesMap((prev) => {
            const currentList = prev[threadId] || [];
            const mapped = currentList.map((m) =>
              m.id === newMessage.id
                ? { ...m, file: m.file ? { ...m.file, progress: currentProgress } : undefined }
                : m
            );
            return { ...prev, [threadId]: mapped };
          });
        }
      }, 500);
    } else {
      // Auto reply timer for other media type message sends
      setTimeout(() => {
        if (options?.audioUrl) {
          handleSimulateIncomingMessage('Entendido! Ouvi o áudio offline aqui. A fidelidade está ótima.');
        } else if (options?.image) {
          handleSimulateIncomingMessage('Uau, bela foto! Transmiti pela rede mesh!');
        } else if (options?.location) {
          handleSimulateIncomingMessage('Te localizei! Estou a cerca de 10 metros, indo ao seu encontro.');
        } else {
          handleSimulateIncomingMessage();
        }
      }, 2000);
    }
  };

  const handleSelectThread = (thread: Thread) => {
    setActiveThread(thread);
    setActiveScreen('chat');
    // Clear unreads
    setThreads((prev) => prev.map((t) => (t.id === thread.id ? { ...t, unread: false } : t)));
  };

  const handleInitiateCall = (type: 'voice' | 'video') => {
    if (!activeThread) return;
    setCallType(type);
    setActiveScreen('call');
  };

  const handleResetSimulation = () => {
    setPeers(initialPeers);
    setConnectedPeerIds(['peer1', 'peer3']);
    setMessagesMap({
      gabriel: initialGabrielMessages,
      ana: initialAnaMessages,
      trilheiros: initialTrilheirosMessages
    });
    setThreads(initialThreads);
    setActiveScreen('onboarding');
    setUsername('Nó Principal [iOS]');
    setAntennaRange(60);
    setSignalStrength(95);
    triggerToast('Simulação redefinida para os valores iniciais.');
  };

  return (
    <div className="min-h-screen bg-[#f4f3f8] flex flex-col items-center justify-center p-0 md:p-6 lg:p-12 overflow-x-hidden font-sans">
      
      {/* Outer master desktop split layout container */}
      <div className="flex flex-col lg:flex-row items-center justify-center gap-10 w-full max-w-6xl">
        
        {/* Left Side: Desktop presentation / Header (Only visible on large viewports) */}
        <div className="hidden lg:flex flex-col gap-6 text-[#1a1b1f] max-w-sm">
          <div className="flex items-center gap-3">
            <span className="material-symbols-outlined text-4xl text-[#0058bc]" style={{ fontVariationSettings: "'FILL' 1" }}>
              wifi_tethering
            </span>
            <div className="flex flex-col">
              <h1 className="text-3xl font-extrabold tracking-tight">AirChat Pro</h1>
              <p className="text-xs uppercase font-bold tracking-widest text-[#0058bc]">Simulador Mesh P2P</p>
            </div>
          </div>
          
          <div className="space-y-3.5 text-xs text-gray-500 leading-relaxed bg-white/40 border border-white/60 p-5 rounded-2xl">
            <p>
              Bem-vindo ao protótipo de alta fidelidade do <strong>AirChat</strong>. Este aplicativo demostra uma rede mesh offline robusta, permitindo que você se comunique, envie arquivos e faça chamadas mesmo em cenários de blackout digital.
            </p>
            <div className="space-y-1 bg-white/60 p-3 rounded-xl border border-gray-100 flex flex-col gap-1">
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Guia de Navegação</span>
              <span className="text-gray-700">1. Toque em <strong>Começar</strong> na tela inicial.</span>
              <span className="text-gray-700">2. Em <strong>Discovery</strong>, conecte-se com novos peers.</span>
              <span className="text-gray-700">3. Em <strong>Messages</strong>, converse com Gabriel Silva ou tente enviar o <strong>Projeto_Final.pdf</strong> de simulação!</span>
              <span className="text-gray-700">4. Inicie uma <strong>Chamada de Vídeo</strong> (botão câmera) para testar os visualizadores de áudio e dados do rádio local.</span>
            </div>
          </div>
        </div>

        {/* Center: Smartphone Emulator bezel structure */}
        <div className={`relative w-full max-w-[400px] h-[820px] bg-black rounded-[48px] shadow-[0_24px_64px_rgba(26,27,31,0.22)] border-[12px] border-[#1a1b1f] flex flex-col overflow-hidden select-none z-30 ${isNightMode ? 'night-mode bg-black' : ''}`}>
          
          {/* Simulated hardware Phone Notch / Speaker header */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-black rounded-b-2xl z-50 flex items-center justify-center">
            <div className="w-12 h-1 bg-gray-600 rounded-full mb-1"></div>
          </div>

          {/* Floating non-intrusive Simulation Flash Toast */}
          {toastMessage && (
            <div className="absolute top-10 left-4 right-4 z-50 bg-[#1a1b1f]/95 text-white text-[11px] font-semibold px-4 py-2.5 rounded-xl shadow-lg flex items-center gap-2 border border-white/10 animate-slideDown">
              <span className="material-symbols-outlined text-xs text-emerald-400" style={{ fontVariationSettings: "'FILL' 1" }}>
                info
              </span>
              <span className="flex-1">{toastMessage}</span>
            </div>
          )}

          {/* Dynamic Content View Router */}
          <div className="flex-1 h-full z-10 pt-4 pb-2 header-space">
            {activeScreen === 'onboarding' && (
              <Onboarding onStart={() => { setActiveScreen('messages'); }} />
            )}

            {activeScreen === 'discovery' && (
              <div className="h-full flex flex-col">
                <header className="bg-white/80 backdrop-blur-xl border-b border-gray-100/50 flex items-center justify-between px-5 h-14">
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-[#0058bc]" style={{ fontVariationSettings: "'FILL' 1" }}>
                      signal_cellular_connected_no_internet_4_bar
                    </span>
                    <h1 className="font-bold text-[17px] text-[#0058bc]">Descoberta Local</h1>
                  </div>
                  <button className="material-symbols-outlined text-gray-500 hover:text-gray-900 p-1.5 rounded-full hover:bg-gray-100 cursor-pointer">
                    more_vert
                  </button>
                </header>
                <div className="flex-1 overflow-hidden">
                  <Discovery
                    peers={peers}
                    onConnectPeer={handleConnectPeer}
                    connectedPeerIds={connectedPeerIds}
                    myUsername={username}
                  />
                </div>
              </div>
            )}

            {activeScreen === 'messages' && (
              <div className="h-full flex flex-col">
                <header className="bg-white/80 backdrop-blur-xl border-b border-gray-100/50 flex items-center justify-between px-5 h-14">
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-[#0058bc]" style={{ fontVariationSettings: "'FILL' 1" }}>
                      signal_cellular_connected_no_internet_4_bar
                    </span>
                    <h1 className="font-bold text-[18px] text-[#0058bc]">AirChat Mesh</h1>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="flex items-center bg-emerald-50 px-2.5 py-0.5 rounded-full gap-1 border border-emerald-100">
                      <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></span>
                      <span className="text-[9px] font-bold text-emerald-800 uppercase tracking-wider">Mesh Ativo</span>
                    </div>
                    <button className="material-symbols-outlined text-gray-500 hover:text-gray-900 p-1.5 rounded-full hover:bg-gray-100 cursor-pointer">
                      more_vert
                    </button>
                  </div>
                </header>
                <div className="flex-1 overflow-hidden">
                  <MessagesList
                    threads={threads}
                    onSelectThread={handleSelectThread}
                    onAddCustomPeer={handleSimulateNewPeer}
                  />
                </div>
              </div>
            )}

            {activeScreen === 'chat' && activeThread && (
              <ChatView
                thread={activeThread}
                messages={messagesMap[activeThread.id] || []}
                onBack={() => { setActiveScreen('messages'); }}
                onSendMessage={handleSendMessage}
                onInitiateCall={handleInitiateCall}
              />
            )}

            {activeScreen === 'call' && activeThread && (
              <CallView
                thread={activeThread}
                type={callType}
                onEndCall={() => { setActiveScreen('chat'); }}
              />
            )}

            {activeScreen === 'settings' && (
              <div className="h-full flex flex-col">
                <header className="bg-white/80 backdrop-blur-xl border-b border-gray-100/50 flex items-center justify-between px-5 h-14">
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-[#0058bc]" style={{ fontVariationSettings: "'FILL' 1" }}>
                      settings
                    </span>
                    <h1 className="font-bold text-[18px] text-[#0058bc]">Configurações</h1>
                  </div>
                  <button className="material-symbols-outlined text-gray-500 p-1.5 rounded-full cursor-pointer">
                    more_vert
                  </button>
                </header>
                <div className="flex-1 overflow-hidden">
                  <SettingsView
                    currentUsername={username}
                    onUpdateUsername={setUsername}
                    meshMode={meshMode}
                    onChangeMeshMode={setMeshMode}
                    antennaRange={antennaRange}
                    onUpdateRange={setAntennaRange}
                    onResetSimulation={handleResetSimulation}
                    isNightMode={isNightMode}
                    onToggleNightMode={() => {
                      setIsNightMode((prev) => !prev);
                      triggerToast(!isNightMode ? "Tema Noturno de alta visibilidade ativado!" : "Tema Diurno padrão ativado.");
                    }}
                  />
                </div>
              </div>
            )}
          </div>

          {/* Shared bottom-bar navigation (not visible in onboarding and call screen) */}
          {activeScreen !== 'onboarding' && activeScreen !== 'call' && (
            <nav className="absolute bottom-0 left-0 right-0 h-[72px] bg-white/85 backdrop-blur-xl border-t border-gray-150 flex justify-around items-center px-4 pb-safe z-40">
              <button
                onClick={() => { setActiveScreen('messages'); setBottomNavActive('messages'); }}
                className={`flex flex-col items-center justify-center gap-1 flex-1 py-1 rounded-xl transition-all cursor-pointer ${
                  bottomNavActive === 'messages' && activeScreen === 'messages'
                    ? 'text-[#0058bc] font-bold'
                    : 'text-gray-400 hover:text-gray-600'
                }`}
              >
                <span className="material-symbols-outlined text-[23px]" style={{ fontVariationSettings: bottomNavActive === 'messages' && activeScreen === 'messages' ? "'FILL' 1" : "'FILL' 0" }}>
                  chat
                </span>
                <span className="text-[10px] font-bold uppercase tracking-wide">Mensagens</span>
              </button>

              <button
                onClick={() => { setActiveScreen('discovery'); setBottomNavActive('discovery'); }}
                className={`flex flex-col items-center justify-center gap-1 flex-1 py-1 rounded-xl transition-all cursor-pointer ${
                  bottomNavActive === 'discovery' && activeScreen === 'discovery'
                    ? 'text-[#0058bc] font-bold'
                    : 'text-gray-400 hover:text-gray-600'
                }`}
              >
                <span className="material-symbols-outlined text-[23px] animate-pulse" style={{ fontVariationSettings: bottomNavActive === 'discovery' && activeScreen === 'discovery' ? "'FILL' 1" : "'FILL' 0" }}>
                  radar
                </span>
                <span className="text-[10px] font-bold uppercase tracking-wide">Descoberta</span>
              </button>

              <button
                onClick={() => { setActiveScreen('settings'); setBottomNavActive('settings'); }}
                className={`flex flex-col items-center justify-center gap-1 flex-1 py-1 rounded-xl transition-all cursor-pointer ${
                  bottomNavActive === 'settings' && activeScreen === 'settings'
                    ? 'text-[#0058bc] font-bold'
                    : 'text-gray-400 hover:text-gray-600'
                }`}
              >
                <span className="material-symbols-outlined text-[23px]" style={{ fontVariationSettings: bottomNavActive === 'settings' && activeScreen === 'settings' ? "'FILL' 1" : "'FILL' 0" }}>
                  settings
                </span>
                <span className="text-[10px] font-bold uppercase tracking-wide">Ajustes</span>
              </button>
            </nav>
          )}
        </div>

        {/* Right Side: Technical Developer Mesh Controller (Visible on medium/large viewports) */}
        <div className="w-full max-w-[360px]">
          <NetworkDashboard
            onSimulateNewPeer={handleSimulateNewPeer}
            onSimulateIncomingMessage={handleSimulateIncomingMessage}
            onSimulateFileComplete={handleSimulateFileComplete}
            signalStrength={signalStrength}
            onUpdateSignal={setSignalStrength}
            meshMode={meshMode}
          />
        </div>

      </div>
    </div>
  );
}
