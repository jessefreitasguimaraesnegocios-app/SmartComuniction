import React, { useState, useRef, useEffect } from 'react';
import { Thread, Message } from '../types';

interface ChatViewProps {
  thread: Thread;
  messages: Message[];
  onBack: () => void;
  onSendMessage: (
    text: string,
    options?: {
      fileToSend?: boolean;
      image?: string;
      audioUrl?: string;
      audioDuration?: string;
      location?: { latitude: string; longitude: string; name: string };
    }
  ) => void;
  onInitiateCall: (type: 'voice' | 'video') => void;
}

export const ChatView: React.FC<ChatViewProps> = ({
  thread,
  messages,
  onBack,
  onSendMessage,
  onInitiateCall
}) => {
  const [inputText, setInputText] = useState('');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showAttachmentGrid, setShowAttachmentGrid] = useState(false);
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  
  // Voice note recording states
  const [isRecording, setIsRecording] = useState(false);
  const [recordSeconds, setRecordSeconds] = useState(0);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const textInputRef = useRef<HTMLInputElement>(null);

  // Scroll to bottom when messages update
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Voice recording timer
  useEffect(() => {
    let interval: any;
    if (isRecording) {
      interval = setInterval(() => {
        setRecordSeconds((prev) => prev + 1);
      }, 1000);
    } else {
      setRecordSeconds(0);
    }
    return () => clearInterval(interval);
  }, [isRecording]);

  const formatRecordTime = (seconds: number) => {
    const min = Math.floor(seconds / 60);
    const sec = seconds % 60;
    return `${min}:${sec.toString().padStart(2, '0')}`;
  };

  const handleSend = () => {
    if (!inputText.trim()) return;
    onSendMessage(inputText.trim());
    setInputText('');
    setShowEmojiPicker(false);
    textInputRef.current?.focus();
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSend();
    }
  };

  // Emojis list
  const emojis = ['👍', '❤️', '😂', '👋', '🌲', '📡', '🔋', '🧡', '📍', '📱', '🛰️', '⛺', '🧗', '🚵'];

  const clickEmoji = (em: string) => {
    setInputText((prev) => prev + em);
    setShowEmojiPicker(false);
    textInputRef.current?.focus();
  };

  // Simulated triggers matching typical WhatsApp attachments
  const sendDocument = () => {
    onSendMessage('Enviando documento da reunião...', { fileToSend: true });
    setShowAttachmentGrid(false);
  };

  const sendCameraPhoto = () => {
    onSendMessage('Foto do topo da montanha 🏔️', {
      image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=600&q=80'
    });
    setShowAttachmentGrid(false);
  };

  const sendGalleryImg = () => {
    onSendMessage('Nosso acampamento offline hoje à noite 🔥🏕️', {
      image: 'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?auto=format&fit=crop&w=600&q=80'
    });
    setShowAttachmentGrid(false);
  };

  const sendAudioVoice = () => {
    onSendMessage('Mensagem de voz via BLE', {
      audioUrl: 'mock_voice_1.mp3',
      audioDuration: '0:12'
    });
    setShowAttachmentGrid(false);
  };

  const sendLocationGPS = () => {
    onSendMessage('Estou aqui no Abrigo Principal da trilha', {
      location: {
        latitude: '-22.4503',
        longitude: '-42.9818',
        name: 'Abrigo de Montanha - Setor Norte'
      }
    });
    setShowAttachmentGrid(false);
  };

  const sendContact = () => {
    onSendMessage('Contato: Guia de Resgate (Rádio VHF Ch 16)\nTelefone de Emergência local', {});
    setShowAttachmentGrid(false);
  };

  const startVoiceRecording = () => {
    setIsRecording(true);
    setShowAttachmentGrid(false);
    setShowEmojiPicker(false);
  };

  const cancelVoiceRecording = () => {
    setIsRecording(false);
  };

  const finishVoiceRecording = () => {
    setIsRecording(false);
    const durationStr = formatRecordTime(recordSeconds === 0 ? 5 : recordSeconds);
    onSendMessage('Mensagem de voz gravada', {
      audioUrl: 'recorded_voice.mp3',
      audioDuration: durationStr
    });
  };

  return (
    <div className="flex flex-col h-full bg-[#efeae2]/40 relative">
      {/* Background Dot Grid */}
      <div className="absolute inset-0 pointer-events-none opacity-45 z-0 bg-[#efeae2]" style={{
        backgroundImage: 'radial-gradient(#b4bca8 0.7px, transparent 0.7px)',
        backgroundSize: '20px 20px'
      }}></div>

      {/* Header bar */}
      <header className="relative z-10 bg-[#0058bc] text-white flex items-center justify-between px-3 h-14 shadow-md">
        <div className="flex items-center gap-1.5">
          {/* Back button */}
          <button
            onClick={onBack}
            className="material-symbols-outlined text-white hover:bg-white/10 p-1.5 rounded-full transition-all cursor-pointer"
          >
            arrow_back
          </button>

          {/* Peer Portrait and Details */}
          <div className="flex items-center gap-2.5">
            <div className="relative">
              <div className="w-9 h-9 rounded-full overflow-hidden border border-white/20 bg-white">
                <img
                  src={thread.avatarUrl}
                  alt={thread.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-400 rounded-full border-1.5 border-[#0058bc]"></div>
            </div>

            <div className="flex flex-col">
              <span className="font-bold text-[14.5px] text-white truncate w-32 sm:w-auto leading-tight">
                {thread.name}
              </span>
              <div className="flex items-center gap-1">
                <span className="material-symbols-outlined text-[11px] text-emerald-300 font-bold" style={{ fontVariationSettings: "'FILL' 1" }}>
                  bolt
                </span>
                <span className="text-[9.5px] font-bold text-white/90 uppercase tracking-wide">
                  Offline Mesh Ativo
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Action icons */}
        <div className="flex items-center gap-0.5">
          <button
            onClick={() => onInitiateCall('voice')}
            title="Chamada de Áudio Offline"
            className="material-symbols-outlined text-white hover:bg-white/10 p-2 rounded-full transition-colors active:scale-90 cursor-pointer text-[21px]"
          >
            call
          </button>
          <button
            onClick={() => onInitiateCall('video')}
            title="Chamada de Vídeo Offline"
            className="material-symbols-outlined text-white hover:bg-white/10 p-2 rounded-full transition-colors active:scale-90 cursor-pointer text-[21px]"
          >
            videocam
          </button>
          
          <div className="relative">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="material-symbols-outlined text-white hover:bg-white/10 p-2 rounded-full transition-colors active:scale-90 cursor-pointer text-[21px]"
            >
              more_vert
            </button>
            
            {isMenuOpen && (
              <div className="absolute right-0 mt-1 w-48 bg-white border border-gray-100 rounded-xl shadow-lg py-2 z-50 animate-fadeIn">
                <button
                  onClick={() => { sendDocument(); setIsMenuOpen(false); }}
                  className="w-full text-left px-4 py-2.5 text-xs font-semibold text-gray-700 hover:bg-gray-50 flex items-center gap-2"
                >
                  <span className="material-symbols-outlined text-sm text-[#0058bc]">attach_file</span>
                  Enviar Projeto_Final.pdf
                </button>
                <button
                  onClick={() => { sendLocationGPS(); setIsMenuOpen(false); }}
                  className="w-full text-left px-4 py-2.5 text-xs font-semibold text-gray-700 hover:bg-gray-50 flex items-center gap-2"
                >
                  <span className="material-symbols-outlined text-sm text-[#0058bc]">location_on</span>
                  Compartilhar Localização
                </button>
                <hr className="my-1 border-gray-100" />
                <button
                  onClick={() => setIsMenuOpen(false)}
                  className="w-full text-left px-4 py-2.5 text-xs font-semibold text-red-650 hover:bg-red-50 flex items-center gap-2"
                >
                  <span className="material-symbols-outlined text-sm">block</span>
                  Desconectar Nó Mesh
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Message canvas log */}
      <div className="flex-1 overflow-y-auto px-3 py-4 space-y-4 z-10 relative">
        <div className="flex justify-center">
          <span className="bg-[#e1f3ff] text-[#0058bc] px-3 py-1 rounded-full text-[10px] uppercase tracking-wider font-extrabold border border-blue-150-strong/10 shadow-sm">
            Canal Criptografado P2P
          </span>
        </div>

        {messages.map((message) => {
          const isMe = message.sender === 'me';
          return (
            <div key={message.id} className={`flex flex-col ${isMe ? 'items-end' : 'items-start'} space-y-1`}>
              {message.file ? (
                /* File sharing pdf card */
                <div className="max-w-[85%] bg-white border border-gray-200 p-3 rounded-2xl w-68 shadow-sm">
                  <div className="flex items-center gap-2.5 mb-2">
                    <div className="w-10 h-10 bg-blue-50 border border-blue-100/50 rounded-xl flex items-center justify-center flex-shrink-0">
                      <span className="material-symbols-outlined text-[#0058bc] text-2xl">
                        description
                      </span>
                    </div>
                    <div className="flex flex-col min-w-0">
                      <span className="font-bold text-[13px] text-gray-900 truncate">
                        {message.file.name}
                      </span>
                      <span className="text-[10px] text-gray-500 font-medium">
                        {message.file.size} • {message.file.type}
                      </span>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <div className="flex justify-between items-center text-[10.5px]">
                      <span className={`font-semibold ${message.file.status === 'completed' ? 'text-emerald-600' : 'text-[#0058bc]'}`}>
                        {message.file.status === 'transferring'
                          ? `Enviando via Mesh... ${Math.floor(message.file.progress)}%`
                          : message.file.status === 'completed'
                          ? 'Enviado 100% via P2P'
                          : 'Cancelado'}
                      </span>
                    </div>
                    <div className="h-1.5 w-full bg-gray-100 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-300 ${
                          message.file.status === 'completed' ? 'bg-emerald-500' : 'bg-[#0058bc]'
                        }`}
                        style={{ width: `${message.file.progress}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              ) : message.image ? (
                /* WhatsApp Image style viewer card with message caption overlay */
                <div className="max-w-[85%] bg-white border border-gray-150 p-1.5 rounded-2xl w-64 shadow-sm overflow-hidden">
                  <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-gray-100 border border-gray-150">
                    <img
                      src={message.image}
                      alt="Imagem Mesh"
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-2 right-2 bg-black/40 backdrop-blur-md text-[9px] text-white font-extrabold px-1.5 py-0.5 rounded uppercase tracking-wider flex items-center gap-1">
                      <span className="material-symbols-outlined text-[11px]" style={{ fontVariationSettings: "'FILL' 1" }}>offline_pin</span>
                      Mesh Direct
                    </div>
                  </div>
                  {message.text && (
                    <p className="text-[13.5px] text-gray-800 px-1.5 pt-2 pb-1 leading-normal font-normal">
                      {message.text}
                    </p>
                  )}
                  <div className="flex justify-end items-center gap-1 px-1.5 pb-0.5 opacity-80">
                    <span className="text-[10px] text-gray-400 font-semibold">{message.time}</span>
                    {isMe && (
                      <span className="material-symbols-outlined text-[14px] text-emerald-500 font-bold" style={{ fontVariationSettings: "'FILL' 1" }}>
                        {message.delivered ? 'done_all' : 'done'}
                      </span>
                    )}
                  </div>
                </div>
              ) : message.audioUrl ? (
                /* WhatsApp Playable Voice note with simulated waveform spacing and duration tags */
                <div className={`max-w-[80%] p-3 rounded-2xl w-72 shadow-sm border ${
                  isMe ? 'bg-[#d9fdd3] border-[#c0ebb9] text-[#1a1b1f]' : 'bg-white border-gray-200 text-[#1a1b1f]'
                } flex items-center gap-2.5`}>
                  {/* Play circle button icon */}
                  <button className="w-9 h-9 rounded-full flex items-center justify-center bg-[#0058bc]/10 hover:bg-[#0058bc]/20 text-[#0058bc] active:scale-95 transition-transform cursor-pointer flex-shrink-0">
                    <span className="material-symbols-outlined font-bold text-[20px]">play_arrow</span>
                  </button>
                  
                  {/* Waveform visualization */}
                  <div className="flex-1 flex flex-col gap-1">
                    <div className="flex items-end gap-[1.5px] h-5 pt-1">
                      {[30, 45, 65, 30, 15, 50, 80, 50, 25, 60, 40, 15, 45, 75, 40, 20, 35, 55, 30, 10, 40, 25, 50].map((h, i) => (
                        <div
                          key={i}
                          className={`flex-1 rounded-full ${isMe ? 'bg-emerald-600/60' : 'bg-[#0058bc]/40'}`}
                          style={{ height: `${h}%` }}
                        ></div>
                      ))}
                    </div>
                    <div className="flex justify-between items-center text-[9px] font-semibold text-gray-500">
                      <span>{message.audioDuration || '0:14'}</span>
                      <div className="flex items-center gap-0.5">
                        <span className="material-symbols-outlined text-[11px] text-[#0058bc]" style={{ fontVariationSettings: "'FILL' 1" }}>mic</span>
                        <span>Voz via BLE</span>
                      </div>
                    </div>
                  </div>
                  
                  {/* Meta stats */}
                  <div className="flex flex-col items-end gap-0.5 flex-shrink-0 self-end">
                    <span className="text-[9px] text-gray-400 font-bold">{message.time}</span>
                    {isMe && (
                      <span className="material-symbols-outlined text-[13px] text-emerald-500 font-bold" style={{ fontVariationSettings: "'FILL' 1" }}>
                        {message.delivered ? 'done_all' : 'done'}
                      </span>
                    )}
                  </div>
                </div>
              ) : message.location ? (
                /* Location Share interactive visual GPS static map placeholder */
                <div className="max-w-[85%] bg-white border border-gray-200 rounded-2xl w-64 shadow-sm overflow-hidden flex flex-col">
                  <div className="h-24 bg-[#cad2d3] relative flex items-center justify-center overflow-hidden border-b border-gray-150">
                    <div className="absolute inset-0 opacity-25" style={{
                      backgroundImage: 'linear-gradient(45deg, #fff 15%, transparent 25%), linear-gradient(-45deg, #fff 15%, transparent 25%)',
                      backgroundSize: '15px 15px'
                    }}></div>
                    <div className="absolute h-[1px] w-full bg-white/70 top-1/2 rotate-[15deg]"></div>
                    <div className="absolute w-[1px] h-full bg-white/70 left-[35%] -rotate-[30deg]"></div>
                    <div className="absolute w-2 h-2 bg-blue-500/30 rounded-full animate-ping"></div>
                    <div className="absolute w-4 h-4 bg-[#0058bc]/10 rounded-full flex items-center justify-center">
                      <span className="material-symbols-outlined text-[#0058bc] text-[18px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                        location_on
                      </span>
                    </div>
                  </div>
                  <div className="p-2.5">
                    <h4 className="font-bold text-[13px] text-gray-900 truncate leading-tight">
                      {message.location.name}
                    </h4>
                    <p className="text-[9px] text-gray-500 font-bold mt-0.5 uppercase tracking-wider">
                      Lat: {message.location.latitude}, Lng: {message.location.longitude}
                    </p>
                  </div>
                  <div className="flex justify-end items-center gap-1 px-2.5 pb-2 opacity-80 mt-[-4px]">
                    <span className="text-[10px] text-gray-400 font-semibold">{message.time}</span>
                    {isMe && (
                      <span className="material-symbols-outlined text-[14px] text-emerald-500 font-bold" style={{ fontVariationSettings: "'FILL' 1" }}>
                        {message.delivered ? 'done_all' : 'done'}
                      </span>
                    )}
                  </div>
                </div>
              ) : (
                /* Standard WhatsApp-style text bubble */
                <div
                  className={`max-w-[85%] p-3.5 rounded-2xl shadow-sm ${
                    isMe
                      ? 'bg-[#d9fdd3] border border-[#c0ebb9] text-[#1a1b1f] rounded-tr-none'
                      : 'bg-white border border-gray-150 text-[#1a1b1f] rounded-tl-none'
                  }`}
                >
                  <p className="text-[14px] leading-relaxed font-normal whitespace-pre-wrap">
                    {message.text}
                  </p>
                  <div className="flex justify-end items-center gap-1 mt-1 -mb-1 opacity-80">
                    <span className={`text-[9.5px] ${isMe ? 'text-gray-500' : 'text-gray-400'} font-bold`}>
                      {message.time}
                    </span>
                    {isMe && (
                      <span className="material-symbols-outlined text-[14px] text-emerald-500 font-bold" style={{ fontVariationSettings: "'FILL' 1" }}>
                        {message.delivered ? 'done_all' : 'done'}
                      </span>
                    )}
                  </div>
                </div>
              )}
            </div>
          );
        })}
        <div ref={messagesEndRef} />
      </div>

      {/* Network active info overlay */}
      <div className="absolute bottom-20 left-0 right-0 z-10 pointer-events-none flex justify-center">
        <div className="bg-[#6ffb85]/20 border border-[#006e28]/20 text-emerald-800 px-4 py-1.5 rounded-full flex items-center gap-2 shadow-sm backdrop-blur-md">
          <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>hub</span>
          <span className="text-[10px] font-bold uppercase tracking-wider">
            3 dispositivos criando malha local
          </span>
        </div>
      </div>

      {/* Floating Emojis Picker Popup */}
      {showEmojiPicker && (
        <div className="absolute bottom-18 left-4 z-40 bg-white/95 backdrop-blur-md rounded-2xl border border-gray-150 p-2 shadow-xl flex items-center gap-1.5 animate-fadeIn">
          {emojis.map((em) => (
            <button
              key={em}
              onClick={() => clickEmoji(em)}
              className="w-8 h-8 flex items-center justify-center text-lg hover:bg-gray-100 rounded-lg active:scale-90 transition-transform cursor-pointer"
            >
              {em}
            </button>
          ))}
        </div>
      )}

      {/* WhatsApp Iconic 6-Category Attachment Grid Menu */}
      {showAttachmentGrid && (
        <div className="absolute bottom-18 left-4 right-4 z-40 bg-white/95 backdrop-blur-xl border border-gray-150 rounded-2xl p-4 shadow-xl grid grid-cols-3 gap-4 animate-scaleUp">
          <button
            onClick={sendDocument}
            className="flex flex-col items-center gap-1.5 group cursor-pointer"
          >
            <div className="w-13 h-13 rounded-full bg-violet-100 text-violet-600 flex items-center justify-center group-hover:bg-violet-200 transition-colors shadow-sm">
              <span className="material-symbols-outlined text-xl">description</span>
            </div>
            <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">Documento</span>
          </button>

          <button
            onClick={sendCameraPhoto}
            className="flex flex-col items-center gap-1.5 group cursor-pointer"
          >
            <div className="w-13 h-13 rounded-full bg-pink-100 text-pink-600 flex items-center justify-center group-hover:bg-pink-200 transition-colors shadow-sm">
              <span className="material-symbols-outlined text-xl">photo_camera</span>
            </div>
            <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">Câmera</span>
          </button>

          <button
            onClick={sendGalleryImg}
            className="flex flex-col items-center gap-1.5 group cursor-pointer"
          >
            <div className="w-13 h-13 rounded-full bg-emerald-100 text-[#006e28] flex items-center justify-center group-hover:bg-emerald-200 transition-colors shadow-sm">
              <span className="material-symbols-outlined text-xl">image</span>
            </div>
            <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">Galeria</span>
          </button>

          <button
            onClick={sendAudioVoice}
            className="flex flex-col items-center gap-1.5 group cursor-pointer"
          >
            <div className="w-13 h-13 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center group-hover:bg-orange-200 transition-colors shadow-sm">
              <span className="material-symbols-outlined text-xl">mic_external_on</span>
            </div>
            <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">Áudio</span>
          </button>

          <button
            onClick={sendLocationGPS}
            className="flex flex-col items-center gap-1.5 group cursor-pointer"
          >
            <div className="w-13 h-13 rounded-full bg-teal-100 text-teal-600 flex items-center justify-center group-hover:bg-teal-200 transition-colors shadow-sm">
              <span className="material-symbols-outlined text-xl">location_on</span>
            </div>
            <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">Localização</span>
          </button>

          <button
            onClick={sendContact}
            className="flex flex-col items-center gap-1.5 group cursor-pointer"
          >
            <div className="w-13 h-13 rounded-full bg-blue-100 text-[#0058bc] flex items-center justify-center group-hover:bg-blue-200 transition-colors shadow-sm">
              <span className="material-symbols-outlined text-xl">person</span>
            </div>
            <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">Contato</span>
          </button>
        </div>
      )}

      {/* Footer Composition bar - MATCHING WHATSAPP HIGHEST CRAFTSMANSHIP */}
      <footer className="relative z-20 bg-[#efeae2] p-2.5 pb-safe flex items-center gap-2">
        
        {/* Main interactive Input Container Pill */}
        {isRecording ? (
          /* Live Voice recording interface overlay instead of input field (WhatsApp style) */
          <div className="flex-1 bg-white rounded-full px-4 h-11 flex items-center justify-between border border-emerald-100 shadow-sm animate-slideUp">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 bg-red-600 rounded-full animate-ping"></span>
              <span className="text-red-600 font-extrabold text-xs tracking-wider animate-pulse uppercase">
                Gravando local
              </span>
              <span className="font-mono text-gray-700 text-sm font-bold ml-1">
                {formatRecordTime(recordSeconds)}
              </span>
            </div>
            
            <p className="text-[11px] text-gray-400 font-semibold uppercase tracking-wider">
              Solte para enviar
            </p>
            
            {/* Trash cancel button icon */}
            <button
              onClick={cancelVoiceRecording}
              className="text-red-500 font-semibold text-xs hover:bg-red-50 px-2.5 py-1.5 rounded-full transition-colors flex items-center gap-1 cursor-pointer"
              title="Cancelar áudio"
            >
              <span className="material-symbols-outlined text-lg">delete</span>
              Limpar
            </button>
          </div>
        ) : (
          /* Classical input row */
          <div className="flex-grow bg-white hover:shadow focus-within:shadow rounded-full px-2.5 h-11 flex items-center gap-1.5 border border-gray-150 focus-within:border-gray-200 transition-all max-w-[calc(100%-54px)]">
            
            {/* Smiley Emoji selector */}
            <button
              onClick={() => { setShowEmojiPicker(!showEmojiPicker); setShowAttachmentGrid(false); }}
              className={`w-9 h-9 flex items-center justify-center rounded-full transition-transform text-gray-400 cursor-pointer ${showEmojiPicker ? 'text-[#0058bc] bg-blue-50' : 'hover:bg-gray-100 hover:text-gray-600'}`}
              title="Inserir Emoji"
            >
              <span className="material-symbols-outlined text-[23px]">sentiment_satisfied</span>
            </button>

            {/* Main typing input field */}
            <input
              ref={textInputRef}
              type="text"
              value={inputText}
              onChange={(e) => {
                setInputText(e.target.value);
                if (showEmojiPicker) setShowEmojiPicker(false);
              }}
              onKeyDown={handleKeyDown}
              className="flex-1 bg-transparent border-none focus:ring-0 text-[14.5px] text-gray-900 placeholder:text-gray-400 outline-none p-0 ml-1.5 cursor-text"
              placeholder="Digite uma mensagem..."
            />

            {/* Paperclip attachment clip */}
            <button
              onClick={() => { setShowAttachmentGrid(!showAttachmentGrid); setShowEmojiPicker(false); }}
              className={`w-9 h-9 flex items-center justify-center rounded-full transition-transform text-gray-400 cursor-pointer ${showAttachmentGrid ? 'text-[#0058bc] bg-blue-50 rotate-45' : 'hover:bg-gray-100 hover:text-gray-600'}`}
              title="Compartilhar arquivo na malha"
            >
              <span className="material-symbols-outlined text-[22px]">attach_file</span>
            </button>

            {/* Camera instant send */}
            <button
              onClick={sendCameraPhoto}
              className="w-9 h-9 flex items-center justify-center rounded-full text-gray-400 hover:bg-gray-100 hover:text-[#0058bc] active:scale-90 transition-all cursor-pointer"
              title="Simular Câmera rápida"
            >
              <span className="material-symbols-outlined text-[22px]">photo_camera</span>
            </button>
          </div>
        )}

        {/* WhatsApp Circular Action Floating Command (Right Side of typing line) */}
        <div className="flex-shrink-0">
          {isRecording ? (
            /* Confirm voice recording checkmark button */
            <button
              onClick={finishVoiceRecording}
              className="w-11 h-11 flex items-center justify-center bg-emerald-500 hover:bg-emerald-600 text-white rounded-full shadow-md active:scale-90 transition-all cursor-pointer animate-pulse"
              title="Enviar áudio"
            >
              <span className="material-symbols-outlined text-[22px] font-extrabold" style={{ fontVariationSettings: "'FILL' 1" }}>
                check
              </span>
            </button>
          ) : (
            /* Microphone voice trigger or send paper-plane button morph */
            <button
              onClick={inputText.trim() ? handleSend : startVoiceRecording}
              className={`w-11 h-11 flex items-center justify-center text-white rounded-full shadow-md active:scale-95 transition-transform cursor-pointer ${
                inputText.trim() ? 'bg-[#0058bc] hover:bg-[#0070eb]' : 'bg-[#006e28] hover:bg-[#008a32]'
              }`}
              title={inputText.trim() ? 'Enviar mensagem' : 'Gravar áudio offline'}
            >
              <span className="material-symbols-outlined text-[22px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                {inputText.trim() ? 'send' : 'mic'}
              </span>
            </button>
          )}
        </div>

      </footer>
    </div>
  );
};
