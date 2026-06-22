import React, { useState, useRef, useEffect } from 'react';
import { Peer } from '../types';

interface QRCodeScannerProps {
  onScanSuccess: (scannedPeer: Peer) => void;
  onRequestClose: () => void;
  myUsername: string;
}

export const QRCodeScanner: React.FC<QRCodeScannerProps> = ({
  onScanSuccess,
  onRequestClose,
  myUsername
}) => {
  const [activeTab, setActiveTab] = useState<'scan' | 'my-qr'>('scan');
  
  // Camera state
  const [useCamera, setUseCamera] = useState(false);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [cameraStream, setCameraStream] = useState<MediaStream | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  // Drag & drop file upload state (UX required guidelines)
  const [isDragging, setIsDragging] = useState(false);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Status simulation
  const [scanningStatus, setScanningStatus] = useState<'idle' | 'scanning' | 'success' | 'error'>('idle');
  const [statusMessage, setStatusMessage] = useState('');

  // Sample pre-coded QR node payloads for instant simulation
  const mockQRNodes: Array<{ name: string; deviceType: 'smartphone' | 'tablet' | 'laptop_mac'; locationType: string; description: string }> = [
    {
      name: 'Rádio Repetidor UHF [Pico das Agulhas]',
      deviceType: 'laptop_mac',
      locationType: 'Estação Elevada • 2.791m altitude',
      description: 'Nó repetidor estratégico de longo alcance'
    },
    {
      name: 'Estação Civil de Apoio [Abrigo 3]',
      deviceType: 'tablet',
      locationType: 'Defesa Civil • 500m de distância',
      description: 'Nó de resgate com redundância elétrica solar'
    },
    {
      name: 'Mochila Mesh UHF [Guia Rodrigo]',
      deviceType: 'smartphone',
      locationType: 'Móvel • Proximidade 15m',
      description: 'Transmissor local para comunicação rádio-VHF'
    }
  ];

  // Stop camera stream when component unmounts or tab changes
  useEffect(() => {
    return () => {
      stopCamera();
    };
  }, []);

  const startCamera = async () => {
    setCameraError(null);
    try {
      if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: 'environment' }
        });
        setCameraStream(stream);
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
        setUseCamera(true);
        setScanningStatus('scanning');
        setStatusMessage('Buscando códigos QR na imagem da câmera...');
      } else {
        throw new Error('Navegador não suporta acesso à câmera.');
      }
    } catch (err: any) {
      console.error(err);
      setCameraError('Permissão negada ou câmera não disponível. Usando visualizador simulado.');
      setUseCamera(false);
      setScanningStatus('scanning');
      setStatusMessage('Buscando códigos QR no simulador ativo...');
    }
  };

  const stopCamera = () => {
    if (cameraStream) {
      cameraStream.getTracks().forEach((track) => track.stop());
      setCameraStream(null);
    }
    setUseCamera(false);
  };

  const handleTabChange = (tab: 'scan' | 'my-qr') => {
    setActiveTab(tab);
    if (tab === 'my-qr') {
      stopCamera();
    } else {
      setScanningStatus('idle');
    }
  };

  // Process selected mock QR scan
  const handleSimulateScan = (node: typeof mockQRNodes[0]) => {
    setScanningStatus('success');
    setStatusMessage(`Código QR detectado! Sincronizando com "${node.name}"...`);
    
    // Auto timeout to trigger connection after a visual feedback delay
    setTimeout(() => {
      const generatedPeer: Peer = {
        id: `qr_peer_${Date.now()}`,
        name: node.name,
        deviceType: node.deviceType,
        status: 'online',
        distance: node.deviceType === 'laptop_mac' ? '12.4km' : '15m',
        connectionType: 'Active Mesh',
        meshActive: true
      };
      onScanSuccess(generatedPeer);
      stopCamera();
      onRequestClose();
    }, 1500);
  };

  // Drag and Drop files upload handlers (UX implementation)
  const onDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const onDragLeave = () => {
    setIsDragging(false);
  };

  const onDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processQRImageFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileSelectChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      processQRImageFile(e.target.files[0]);
    }
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  const processQRImageFile = (file: File) => {
    setUploadedFile(file);
    setScanningStatus('scanning');
    setStatusMessage(`Processando imagem "${file.name}"...`);

    // Simulate analytical scanning delay
    setTimeout(() => {
      // Pick a random mock node from list
      const randomNode = mockQRNodes[Math.floor(Math.random() * mockQRNodes.length)];
      handleSimulateScan(randomNode);
    }, 1500);
  };

  return (
    <div className="absolute inset-0 z-50 bg-[#faf9fe] flex flex-col animate-slideUp">
      {/* Header of the QR screen */}
      <header className="bg-[#0058bc] text-white flex items-center justify-between px-4 h-14 shadow-md shrink-0">
        <div className="flex items-center gap-2">
          <button
            onClick={() => { stopCamera(); onRequestClose(); }}
            className="material-symbols-outlined text-white hover:bg-white/10 p-1.5 rounded-full cursor-pointer"
          >
            arrow_back
          </button>
          <span className="font-bold text-base">Rede Mesh QR Access</span>
        </div>
        
        {/* Connection status badge */}
        <div className="bg-white/10 text-[9px] font-bold px-2 px-2.5 py-1 rounded-full uppercase tracking-wider flex items-center gap-1 border border-white/10 text-white/90">
          <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full"></span>
          Canal Seguro
        </div>
      </header>

      {/* Mode navigation tabs */}
      <div className="flex bg-white border-b border-gray-100 shadow-sm shrink-0">
        <button
          onClick={() => handleTabChange('scan')}
          className={`flex-1 py-3 text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 border-b-2 transition-all cursor-pointer ${
            activeTab === 'scan' ? 'border-[#0058bc] text-[#0058bc]' : 'border-transparent text-gray-500 hover:text-gray-900'
          }`}
        >
          <span className="material-symbols-outlined text-base">photo_camera</span>
          Escanear Código
        </button>
        <button
          onClick={() => handleTabChange('my-qr')}
          className={`flex-1 py-3 text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 border-b-2 transition-all cursor-pointer ${
            activeTab === 'my-qr' ? 'border-[#0058bc] text-[#0058bc]' : 'border-transparent text-gray-500 hover:text-gray-900'
          }`}
        >
          <span className="material-symbols-outlined text-base">qr_code_2</span>
          Meu Código QR
        </button>
      </div>

      {/* Main Content Body */}
      <div className="flex-1 overflow-y-auto p-4 flex flex-col">
        {activeTab === 'scan' ? (
          /* SCAN CODES MODULE */
          <div className="flex-1 flex flex-col space-y-4">
            
            {/* Viewfinder box */}
            <div className="relative aspect-square max-w-[280px] w-full mx-auto bg-black rounded-3xl overflow-hidden border-2 border-gray-150 shadow-md">
              
              {/* Scan box bracket corners */}
              <div className="absolute top-4 left-4 w-6 h-6 border-t-4 border-l-4 border-emerald-400 rounded-tl-md z-20"></div>
              <div className="absolute top-4 right-4 w-6 h-6 border-t-4 border-r-4 border-emerald-400 rounded-tr-md z-20"></div>
              <div className="absolute bottom-4 left-4 w-6 h-6 border-b-4 border-l-4 border-emerald-400 rounded-bl-md z-20"></div>
              <div className="absolute bottom-4 right-4 w-6 h-6 border-b-4 border-r-4 border-emerald-400 rounded-br-md z-20"></div>

              {/* Laser line scanner animation */}
              {scanningStatus === 'scanning' && (
                <div className="absolute left-4 right-4 h-[2px] bg-emerald-400 shadow-[0_0_12px_#34d399] z-20 top-1/2 -translate-y-1/2 animate-[scanMove_3s_ease-in-out_infinite]"></div>
              )}

              {/* Status information overlay */}
              {scanningStatus !== 'idle' && (
                <div className="absolute inset-x-0 top-6 mx-auto w-[85%] bg-black/75 backdrop-blur-md rounded-xl p-2 z-30 border border-white/10 text-center">
                  <div className="flex items-center justify-center gap-1.5">
                    {scanningStatus === 'scanning' && (
                      <span className="material-symbols-outlined text-emerald-400 text-xs animate-spin">sync</span>
                    )}
                    {scanningStatus === 'success' && (
                      <span className="material-symbols-outlined text-emerald-400 text-sm">check_circle</span>
                    )}
                    <span className="text-[10px] font-bold text-white uppercase tracking-wider block">
                      {statusMessage}
                    </span>
                  </div>
                </div>
              )}

              {/* Video Camera Output or simulated placeholder graphics */}
              {useCamera ? (
                <video
                  ref={videoRef}
                  autoPlay
                  playsInline
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full bg-[#111] flex flex-col items-center justify-center p-4">
                  <span className="material-symbols-outlined text-[#0058bc]/40 text-6xl animate-pulse">
                    qr_code_scanner
                  </span>
                  <p className="text-[10px] text-gray-500 font-bold uppercase tracking-wider text-center mt-3 max-w-[200px]">
                    Câmera desligada
                  </p>
                  <button
                    onClick={startCamera}
                    className="mt-4 bg-[#0058bc] text-white px-4 py-1.5 rounded-full text-xs font-bold flex items-center gap-1 hover:bg-[#0070eb] active:scale-95 transition-all shadow-sm cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-sm">videocam</span>
                    Ativar Câmera Real
                  </button>
                </div>
              )}
            </div>

            {/* Hint instruction under visual radar */}
            <p className="text-center text-[11px] text-gray-500 leading-relaxed font-medium max-w-sm mx-auto">
              Aponte a sua câmera para o código QR de outro dispositivo para detectar seus tokens de sincronização e estabelecer o enlace ponto-a-ponto offline.
            </p>

            {/* Custom drag-and-drop / selector implementation satisfying user-guidelines */}
            <div
              onDragOver={onDragOver}
              onDragLeave={onDragLeave}
              onDrop={onDrop}
              onClick={triggerFileInput}
              className={`border-2 border-dashed rounded-2xl p-4 text-center cursor-pointer transition-all ${
                isDragging
                  ? 'border-emerald-400 bg-emerald-50/50'
                  : 'border-gray-250 hover:bg-gray-50/80 bg-white'
              }`}
            >
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileSelectChange}
                className="hidden"
              />
              <span className="material-symbols-outlined text-[#0058bc] text-2xl">
                upload_file
              </span>
              <p className="text-[11px] font-bold text-gray-800 mt-1 uppercase tracking-wide">
                Carregar Imagem de QR Code
              </p>
              <p className="text-[9.5px] text-gray-400 mt-0.5">
                Arraste uma foto do código ou toque para selecionar no dispositivo
              </p>
              {uploadedFile && (
                <div className="mt-2 bg-emerald-50 text-emerald-800 text-[10px] py-1 px-2.5 rounded-full inline-flex items-center gap-1 font-bold border border-emerald-100">
                  <span className="material-symbols-outlined text-xs">done</span>
                  {uploadedFile.name}
                </div>
              )}
            </div>

            {/* Simulate Instant scan buttons section */}
            <div className="space-y-2">
              <h3 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest pl-1 mt-2">
                Simular Escaneamento de Nós
              </h3>
              
              <div className="grid grid-cols-1 gap-2">
                {mockQRNodes.map((node, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSimulateScan(node)}
                    disabled={scanningStatus === 'success'}
                    className="bg-white hover:bg-blue-50/30 border border-gray-150 rounded-xl p-2.5 text-left flex items-center justify-between transition-all group active:scale-98 cursor-pointer disabled:opacity-50"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className="w-8 h-8 rounded-lg bg-blue-50 text-[#0058bc] flex items-center justify-center flex-shrink-0 group-hover:bg-blue-100 transition-colors">
                        <span className="material-symbols-outlined text-base">
                          {node.deviceType === 'laptop_mac' ? 'settings_input_antenna' : node.deviceType === 'tablet' ? 'table_chart' : 'smartphone'}
                        </span>
                      </div>
                      <div className="min-w-0">
                        <span className="block text-[12px] font-bold text-gray-800 truncate leading-tight">
                          {node.name}
                        </span>
                        <span className="block text-[10px] text-gray-400 font-medium">
                          {node.locationType}
                        </span>
                      </div>
                    </div>
                    <span className="material-symbols-outlined text-gray-400 group-hover:text-[#0058bc] group-hover:translate-x-0.5 transition-all text-xs flex-shrink-0">
                      qr_code_2
                    </span>
                  </button>
                ))}
              </div>
            </div>

          </div>
        ) : (
          /* USER PERSONIFIED QR CODE FOR OUTGOING SYNC */
          <div className="flex-1 flex flex-col items-center justify-center space-y-6 animate-fadeIn py-6">
            
            {/* Elegant Mock QR Box with centered AirChat Icon resembling standard Secure Messengers */}
            <div className="bg-white p-5 rounded-[2.5rem] border border-gray-150 shadow-lg flex flex-col items-center justify-center relative">
              <div className="w-52 h-52 bg-white relative p-2 rounded-2xl flex items-center justify-center select-none" style={{
                backgroundImage: 'radial-gradient(#111 60%, transparent 62%)',
                backgroundSize: '11px 11px',
                backgroundPosition: 'center'
              }}>
                {/* Simulated Finder Patterns (QR Corners) */}
                <div className="absolute top-2 left-2 w-12 h-12 border-4 border-black bg-white rounded-lg p-1.5 flex items-center justify-center">
                  <div className="w-full h-full bg-black rounded-sm"></div>
                </div>
                <div className="absolute top-2 right-2 w-12 h-12 border-4 border-black bg-white rounded-lg p-1.5 flex items-center justify-center">
                  <div className="w-full h-full bg-black rounded-sm"></div>
                </div>
                <div className="absolute bottom-2 left-2 w-12 h-12 border-4 border-black bg-white rounded-lg p-1.5 flex items-center justify-center">
                  <div className="w-full h-full bg-black rounded-sm"></div>
                </div>
                
                {/* Randomly styled blocker to break patterns */}
                <div className="absolute bottom-5 right-5 w-8 h-8 border-4 border-black bg-white rounded-sm"></div>
                <div className="absolute bottom-8 right-2 w-4 h-6 bg-black"></div>
                <div className="absolute top-16 left-16 w-8 h-8 bg-black"></div>
                <div className="absolute bottom-16 right-16 w-5 h-5 bg-black"></div>

                {/* AirChat Central Logo Badge */}
                <div className="relative z-10 w-12 h-12 bg-[#0058bc] border-4 border-white rounded-full flex items-center justify-center shadow-md">
                  <span className="material-symbols-outlined text-white text-base">
                    wifi_tethering
                  </span>
                </div>
              </div>

              {/* Unique token watermark */}
              <div className="text-[9px] font-mono font-bold text-gray-400 mt-4 tracking-widest uppercase bg-gray-50 px-3 py-1 rounded-full border border-gray-100">
                MESH_ID: {myUsername.replace(/\s+/g, '_')}_NOC
              </div>
            </div>

            {/* Profile context under the QR */}
            <div className="text-center space-y-1.5 max-w-xs">
              <h4 className="font-bold text-[16px] text-gray-900">
                {myUsername}
              </h4>
              <p className="text-[11px] text-gray-500 leading-normal font-medium">
                Seu dispositivo está operando como <strong className="text-[#0058bc]">Nó Mesh Ativo</strong>. Quando outro usuário escanear este código, seus aparelhos trocarão chaves Bluetooth locais e estabilizarão uma rota direta de chat P2P.
              </p>
            </div>

            {/* Share action buttons (WhatsApp style layout) */}
            <div className="flex gap-2">
              <button
                onClick={() => alert(`Identidade de malha "${myUsername}" enviada para a área de transferência.`)}
                className="px-4 py-2 bg-gray-100 hover:bg-gray-200 border border-gray-200 text-gray-700 rounded-full text-xs font-bold flex items-center gap-1.5 transition-all active:scale-95 cursor-pointer"
              >
                <span className="material-symbols-outlined text-sm">content_copy</span>
                Copiar Chave Mesh
              </button>
            </div>

          </div>
        )}
      </div>

      {/* Camera and files state warning foot banner */}
      <footer className="p-3 bg-[#e1f3ff] text-[#0058bc] border-t border-blue-100/50 text-center shrink-0">
        <p className="text-[10px] font-semibold leading-relaxed">
          * A criptografia de chaves QR protege os dados da rede contra interceptadores no canal físico.
        </p>
      </footer>
    </div>
  );
};
