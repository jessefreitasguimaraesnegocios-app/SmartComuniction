import React, { useState, useEffect } from 'react';
import { Thread } from '../types';

interface CallViewProps {
  thread: Thread;
  type: 'voice' | 'video';
  onEndCall: () => void;
}

export const CallView: React.FC<CallViewProps> = ({ thread, type, onEndCall }) => {
  const [callType, setCallType] = useState<'voice' | 'video'>(type);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [isSpeakerOn, setIsSpeakerOn] = useState(true);
  const [isVideoMuted, setIsVideoMuted] = useState(false);
  const [cameraFlipped, setCameraFlipped] = useState(false);

  // Sound Call timer incrementer
  useEffect(() => {
    const interval = setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const formatTime = (totalSecs: number) => {
    const mins = Math.floor(totalSecs / 60);
    const secs = totalSecs % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="relative h-full w-full bg-black flex flex-col justify-between items-center text-white overflow-hidden select-none">
      {/* BACKGROUND VIEW */}
      {callType === 'video' && !isVideoMuted ? (
        /* Video call: Fullscreen Gabriel Silva face portrait */
        <div className="absolute inset-0 z-0 scale-105">
          <img
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuC8AeOhHNiO9jybggfVbFigzRhPTp4H4gIUpvv1ja2TZj6SbAfPuAARo98sNMFeyk9vDsI3i0gUjKzoBzjUvJTh3bctpMirxYxK0m-ZB7qBNMnl-XGEgHaR5BVerC1wykp-JL3mv5fogCq7Zo5x6-nETP8-1n--K0sQmLI8PR-lVtAsNaHwgmASU3C0omhW4vHkjZ2v78eTlJ78GrXEaQ6rR-BsHpEVbVIU8wskCLwSq0cOvt0EbP9zvl2z2DqHItWoRaSfFjgslDM"
            alt={thread.name}
            className="w-full h-full object-cover brightness-95"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/60 z-10"></div>
        </div>
      ) : (
        /* Voice call or Video muted: Fullscreen blurred background portrait */
        <div className="absolute inset-0 z-0">
          <div
            className="w-full h-full bg-cover bg-center brightness-[0.35] scale-110 blur-xl"
            style={{
              backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuBUesarnb4qvX66pYkNPAKivI3fgegVrzrExB04di9ytPGQDRuuKDR0VBUrO8RY6NpEY9UplVdaGvrZNLs23w3-ds-fijymNQZTncDsFLky6pe9pdJhcZh5Qrmw9a8HAbCBGUwGoQnZEtXzWtPG9TjrQbNBqlAcNy92FYfjbdQBRTX8SmNJ7-p2u7q4YtLQwjRlwOXZ8XLMpnAUxbuW8rovzEL_3Y1GV1wPpJ86htGVXIEmxgsg2IGHyBMhUMpuWHUKR973MfdOh7Q')`
            }}
          ></div>
        </div>
      )}

      {/* HEADER: ADAPTIVE QUALITY STATUS */}
      <header className="relative z-20 w-full flex items-center justify-between px-5 pt-12">
        <div className="flex items-center gap-2">
          {/* Signal adaptive badge */}
          <div className="bg-[#faf9fe]/10 backdrop-blur-lg border border-white/10 px-3.5 py-1.5 rounded-full flex items-center gap-2">
            <span className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-pulse"></span>
            <span className="font-semibold text-[9.5px] uppercase tracking-widest text-white/90">
              {callType === 'video' ? 'Qualidade Adaptativa - Rede Local' : 'Chamada via Wi-Fi Direct'}
            </span>
          </div>
        </div>

        {/* Switch mode pill directly in head to play with UI voice <-> video! */}
        <button
          onClick={() => setCallType((prev) => (prev === 'voice' ? 'video' : 'voice'))}
          className="bg-white/15 hover:bg-white/25 active:scale-95 transition-all text-xs font-semibold px-3 py-1.5 rounded-full border border-white/10 flex items-center gap-1.5 cursor-pointer z-50 text-white"
        >
          <span className="material-symbols-outlined text-[15px]">
            {callType === 'voice' ? 'videocam' : 'call'}
          </span>
          <span>{callType === 'voice' ? 'Vídeo' : 'Áudio'}</span>
        </button>
      </header>

      {/* CALLER INFORMATION & TIMER DISPLAY */}
      <div className="relative z-20 text-center w-full mt-6">
        <h1 className="font-extrabold text-[24px] text-white drop-shadow-md tracking-tight">
          {thread.name}
        </h1>
        <p className="text-[12px] font-semibold text-emerald-400 mt-1 capitalize tracking-wider flex items-center justify-center gap-1.5">
          {callType === 'video' ? 'Criptografia Peer-to-Peer ativa' : 'Áudio HD'}
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shadow-lg shadow-emerald-500/50"></span>
        </p>
        <div className="mt-4 font-mono text-[34px] font-semibold text-white tracking-wider tabular-nums leading-none">
          {formatTime(elapsedSeconds)}
        </div>
      </div>

      {/* CENTRAL VISUALIZER WAVE/AVATAR LAYER (Voice call specific) */}
      <div className="relative flex-1 w-full flex items-center justify-center min-h-[160px] z-10">
        {callType === 'voice' ? (
          <div className="relative flex items-center justify-center w-full">
            {/* Concentric Pulsating Rings */}
            <div className="absolute w-36 h-36 border border-blue-500/30 rounded-full animate-ping pointer-events-none duration-3000"></div>
            <div className="absolute w-48 h-48 border border-blue-500/20 rounded-full animate-ping pointer-events-none duration-[4000ms] delay-700"></div>
            <div className="absolute w-60 h-60 border border-blue-500/10 rounded-full animate-ping pointer-events-none duration-[5000ms] delay-1500"></div>

            {/* Profile Avatar in center */}
            <div className="relative z-20 w-32 h-32 rounded-full overflow-hidden border-2 border-[#0070eb]/50 shadow-2xl">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAMDiCBFTp7SuRvlLx_xwg-iGIBoDhugIOkG0IInWMul7M_gefC7FNPDD4sLG6vnNP62S4SWI7uQvfleEvE2cf_KGcImVdcv04Lz3MhjNruz2IhklypitfUr0o68p21iJP1_HBsE-8em7h4b4h-jMpmBxZzZTuOJ3lmY4o50GTtU6FYkRTfK2gL-f4sGLuI-bIJFFLPIiHlt0AmCSlo4yNiqkpGuFl_HvHfN_mrW0-A5HtHWnlExuCxGV-7xnxcUfRzB-C1OvW_eL8"
                alt={thread.name}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        ) : (
          /* Video Call PIP Self camera mirror on the top right */
          <div className="absolute top-4 right-5 z-20 w-28 md:w-36 aspect-[3/4] rounded-2xl overflow-hidden shadow-2xl border border-white/20 transition-transform hover:scale-105 active:scale-95 duration-300">
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuASM3EdDsFBmYvfh4M5G6M4P0GswaUTYeYqkbnAFoF9vMeqzpHhy4R2tcEl87NUJR41gu0B08jXOK_-_HcEJU8hsuGThs2i8wM5TCskbvmmTxbfN21bAgXcalMZ0BHkFDfKZNgqc40AnMfKq9avoxjK6T3HnJN-f3N3nxDJpsp34v_t-PwFiZNzM_kSSKhYvlSjsMoTCPa4Y4jCYFuw1jZCsWG5XVIbQF4staO5xKNFwME0hqBMejCTH8YkYAofjGhzINEAu6YtdlE"
              alt="Minhas Câmera"
              className={`w-full h-full object-cover transition-transform duration-500 ${cameraFlipped ? 'scale-x-110 rotate-180' : ''}`}
            />
            {/* Little PIP voice icon overlay */}
            <div className="absolute bottom-2 left-2 flex items-center gap-1 bg-[#1a1b1f]/40 backdrop-blur-md px-2 py-0.5 rounded-full">
              <span className="material-symbols-outlined text-[10px] text-white" style={{ fontVariationSettings: "'FILL' 1" }}>
                mic
              </span>
            </div>
          </div>
        )}
      </div>

      {/* CONTROLS OVERLAY FOOTER */}
      <footer className="relative z-30 w-full max-w-sm pb-10 flex flex-col items-center gap-6">
        <div className="w-full px-4 flex items-center justify-around gap-2">
          {/* Rotate camera / Flip simulation */}
          <div className="flex flex-col items-center gap-1">
            <button
              onClick={() => setCameraFlipped(!cameraFlipped)}
              className="w-12 h-12 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 hover:scale-105 active:scale-90 transition-all cursor-pointer text-white"
            >
              <span className="material-symbols-outlined text-[24px]">flip_camera_ios</span>
            </button>
            <span className="text-[10px] font-bold tracking-wide uppercase text-white/60">Girar</span>
          </div>

          {/* Mute Mic toggle button */}
          <div className="flex flex-col items-center gap-1">
            <button
              onClick={() => setIsMuted(!isMuted)}
              className={`w-14 h-14 flex items-center justify-center rounded-full transition-all hover:scale-105 active:scale-90 cursor-pointer text-white ${
                isMuted ? 'bg-red-650' : 'bg-white/10 hover:bg-white/20'
              }`}
            >
              <span className="material-symbols-outlined text-[26px]">
                {isMuted ? 'mic_off' : 'mic'}
              </span>
            </button>
            <span className="text-[10px] font-bold tracking-wide uppercase text-white/60">
              {isMuted ? 'Mudo On' : 'Mudo'}
            </span>
          </div>

          {/* End Call red button */}
          <div className="flex flex-col items-center gap-1">
            <button
              onClick={onEndCall}
              className="w-16 h-16 flex items-center justify-center rounded-full bg-red-600 shadow-xl shadow-red-900/40 hover:bg-red-500 hover:scale-110 active:scale-90 transition-all cursor-pointer text-white"
            >
              <span className="material-symbols-outlined text-[32px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                call_end
              </span>
            </button>
            <span className="text-[10px] font-bold tracking-wide uppercase text-red-500 font-extrabold uppercase">
              Encerrar
            </span>
          </div>

          {/* Mute Video / Camera feed toggle button */}
          <div className="flex flex-col items-center gap-1">
            <button
              onClick={() => setIsVideoMuted(!isVideoMuted)}
              className={`w-14 h-14 flex items-center justify-center rounded-full transition-all hover:scale-105 active:scale-90 cursor-pointer text-white ${
                isVideoMuted ? 'bg-red-650' : 'bg-white/10 hover:bg-white/20'
              }`}
            >
              <span className="material-symbols-outlined text-[26px]">
                {isVideoMuted ? 'videocam_off' : 'videocam'}
              </span>
            </button>
            <span className="text-[10px] font-bold tracking-wide uppercase text-white/60">Vídeo</span>
          </div>

          {/* Audio Speaker toggle button */}
          <div className="flex flex-col items-center gap-1">
            <button
              onClick={() => setIsSpeakerOn(!isSpeakerOn)}
              className={`w-12 h-12 flex items-center justify-center rounded-full transition-all hover:scale-105 active:scale-90 cursor-pointer text-white ${
                isSpeakerOn ? 'bg-[#0058bc]/40 border border-[#0058bc]' : 'bg-white/10 hover:bg-white/20'
              }`}
            >
              <span className="material-symbols-outlined text-[24px]">
                {isSpeakerOn ? 'volume_up' : 'volume_down'}
              </span>
            </button>
            <span className="text-[10px] font-bold tracking-wide uppercase text-white/60">Áudio</span>
          </div>
        </div>

        {/* Small bottom action row */}
        <div className="flex justify-center gap-6 opacity-60">
          <button className="p-2 hover:bg-white/15 rounded-full transition-colors cursor-pointer">
            <span className="material-symbols-outlined text-white text-xl">chat_bubble</span>
          </button>
          <button className="p-2 hover:bg-white/15 rounded-full transition-colors cursor-pointer">
            <span className="material-symbols-outlined text-white text-xl">person_add</span>
          </button>
          <button className="p-2 hover:bg-white/15 rounded-full transition-colors cursor-pointer">
            <span className="material-symbols-outlined text-white text-xl">dialpad</span>
          </button>
        </div>
      </footer>
    </div>
  );
};
