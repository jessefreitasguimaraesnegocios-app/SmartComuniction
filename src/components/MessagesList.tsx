import React, { useState } from 'react';
import { Thread } from '../types';

interface MessagesListProps {
  threads: Thread[];
  onSelectThread: (thread: Thread) => void;
  onAddCustomPeer: () => void;
}

export const MessagesList: React.FC<MessagesListProps> = ({
  threads,
  onSelectThread,
  onAddCustomPeer
}) => {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredThreads = threads.filter((thread) =>
    thread.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    thread.lastMessage.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="flex flex-col h-full bg-[#faf9fe]">
      {/* Search Bar area */}
      <div className="px-5 pb-4 pt-3">
        <div className="relative group">
          <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-gray-400">
            <span className="material-symbols-outlined text-[20px]">search</span>
          </div>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full h-11 pl-12 pr-4 bg-gray-100 hover:bg-gray-150 focus:bg-white border-0 rounded-xl focus:ring-2 focus:ring-[#0058bc]/20 outline-none transition-all text-[15px] text-[#1a1b1f] placeholder:text-gray-400 font-normal shadow-inner"
            placeholder="Procurar conversas..."
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute inset-y-0 right-3 flex items-center text-gray-400 hover:text-gray-650 cursor-pointer"
            >
              <span className="material-symbols-outlined text-lg">close</span>
            </button>
          )}
        </div>
      </div>

      {/* Threads list */}
      <div className="flex-1 overflow-y-auto px-1 pb-20">
        {filteredThreads.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center text-gray-400 px-6">
            <span className="material-symbols-outlined text-4xl mb-2 text-gray-300">chat_bubble_outline</span>
            <p className="text-sm font-medium">Nenhuma conversa encontrada</p>
            <p className="text-xs mt-1 text-gray-400">Tente buscar por outro termo ou inicie uma nova.</p>
          </div>
        ) : (
          <div className="divide-y divide-gray-100">
            {filteredThreads.map((thread) => (
              <div
                key={thread.id}
                onClick={() => onSelectThread(thread)}
                className="flex items-center px-4 py-4 hover:bg-gray-50 active:bg-gray-100 transition-colors cursor-pointer group"
              >
                {/* Double Avatars representing groups or simple round headshot */}
                <div className="relative flex-shrink-0">
                  {thread.type === 'group' && thread.avatarUrlSecondary ? (
                    <div className="relative w-14 h-14">
                      {/* Secondary under avatar */}
                      <div className="absolute top-0 right-0 w-10 h-10 rounded-full overflow-hidden border-2 border-white z-10 bg-gray-150">
                        <img
                          src={thread.avatarUrl}
                          alt={thread.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      {/* Primary top avatar */}
                      <div className="absolute bottom-0 left-0 w-10 h-10 rounded-full overflow-hidden border-2 border-white bg-gray-200">
                        <img
                          src={thread.avatarUrlSecondary}
                          alt={thread.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </div>
                  ) : (
                    <div className="relative w-14 h-14">
                      <div className="w-14 h-14 rounded-full overflow-hidden bg-blue-100 border border-gray-100">
                        <img
                          src={thread.avatarUrl}
                          alt={thread.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      {/* Online status indicator dot */}
                      <div className="absolute bottom-0.5 right-0.5 w-3.5 h-3.5 bg-emerald-500 border-2 border-white rounded-full"></div>
                    </div>
                  )}
                </div>

                {/* Conversation Details */}
                <div className="ml-4 flex-grow min-w-0">
                  <div className="flex justify-between items-baseline mb-0.5">
                    <h3 className="font-semibold text-[15px] text-[#1a1b1f] truncate leading-tight group-hover:text-[#0058bc] transition-colors">
                      {thread.name}
                    </h3>
                    <span className="text-[11px] font-medium text-gray-400 flex-shrink-0">
                      {thread.time}
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-2 min-w-0">
                    <div className="flex items-center gap-1.5 min-w-0 flex-1">
                      {thread.id === 'ana' && (
                        <span className="material-symbols-outlined text-[17px] text-[#0058bc] flex-shrink-0">
                          image
                        </span>
                      )}
                      <p className={`text-[13.5px] leading-normal truncate ${thread.unread ? 'font-semibold text-black' : 'text-gray-500'}`}>
                        {thread.lastMessage}
                      </p>
                    </div>

                    {/* Nodes/retries count indicator for route tracking visualization */}
                    {thread.type === 'group' && thread.activeNodes && (
                      <div className="flex items-center bg-blue-50 border border-blue-100/50 px-2 py-0.5 rounded-md gap-1 flex-shrink-0">
                        <span className="material-symbols-outlined text-[12px] text-[#0058bc]" style={{ fontVariationSettings: "'FILL' 1" }}>
                          hub
                        </span>
                        <span className="text-[9px] font-bold text-[#0058bc]">
                          {thread.activeNodes} NODES
                        </span>
                      </div>
                    )}

                    {/* Unread dot or Checkmark indicator */}
                    {!thread.unread && thread.id === 'gabriel' ? (
                      <span className="material-symbols-outlined text-[16px] text-emerald-500 flex-shrink-0" style={{ fontVariationSettings: "'FILL' 1" }}>
                        done_all
                      </span>
                    ) : thread.unread ? (
                      <div className="w-2.5 h-2.5 rounded-full bg-blue-600 flex-shrink-0"></div>
                    ) : null}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Floating Action Button for starting custom simulation */}
      <button
        onClick={onAddCustomPeer}
        title="Simular Entrada de Novo Peer Mesh"
        className="fixed bottom-24 right-6 w-14 h-14 bg-[#0058bc] text-white rounded-2xl shadow-xl flex items-center justify-center hover:bg-[#0070eb] active:scale-90 transition-all z-40 cursor-pointer"
      >
        <span className="material-symbols-outlined text-[26px]">
          add_comment
        </span>
      </button>
    </div>
  );
};
