export interface FileTransfer {
  name: string;
  size: string;
  type: string;
  progress: number;
  status: 'transferring' | 'completed' | 'cancelled';
}

export interface Message {
  id: string;
  text: string;
  sender: 'me' | 'them';
  timestamp: Date;
  time: string;
  file?: FileTransfer;
  image?: string;
  audioUrl?: string;
  audioDuration?: string;
  location?: {
    latitude: string;
    longitude: string;
    name: string;
  };
  delivered?: boolean;
}

export interface Thread {
  id: string;
  name: string;
  avatarUrl: string;
  avatarUrlSecondary?: string;
  lastMessage: string;
  time: string;
  unread: boolean;
  type: 'direct' | 'group';
  activeNodes?: number;
}

export interface Peer {
  id: string;
  name: string;
  deviceType: 'smartphone' | 'laptop_mac' | 'tablet';
  status: 'online' | 'relay' | 'away';
  distance: string;
  connectionType: 'Active Mesh' | 'Nearby' | 'Relay Node';
  meshActive: boolean;
}

export type NetworkQuality = 'Excelente' | 'Adaptativa' | 'Média' | 'Fraca';
