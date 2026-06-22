import { Thread, Message, Peer } from './types';

export const initialThreads: Thread[] = [
  {
    id: 'gabriel',
    name: 'Gabriel Silva',
    avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCCFxpXTtW5W-cjAF-6kTVMeTFaLabwZ_T7zPAY0G0FNB92lpeZWoBURjtRE8zKcI8ZNddtuQhoEqRYP3YKMcPIrw5UQKngIBveQiMPLn9hJ3NP7qRh0vWyQg3fwHn0uDBVDuV43Xp9wSTHC3fLMEouIQsAcN7t_HfCe5sIGmCGx9nSHTzLI3Bhxk8mcVvwbFmiTmodpoYqMLUOZgD1Rpy7NNowzsd0t1uJ930NMxzBKOgguqsfppIS3SFUbK_rS7cTdtU3zl61fls',
    lastMessage: 'A mensagem foi entregue via mesh',
    time: '2m ago',
    unread: false,
    type: 'direct'
  },
  {
    id: 'ana',
    name: 'Ana Clara',
    avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAgpyGUn-ccFDz5uiudDght4e8angpDYtMNEptBGtbmaTqNyoL_YqRkBqBhgk8ov8Di4KDB_B3A_-Ka_fvjEo7hpFjmf81BGy7ezDB2c-PsvzLhW_J9QC0rth1JJXbXJIkUddAc0-aIcnCM9LW_tVHmGkSpWkA_4BdKPQb8zGYDB6LTdSRDwZCBWpZ_ei4Yb2O0hUqMwGEV9UIVyj8rswGG-fLK-Nj1GjZpEwHy1gQqPIFXycXIq0XsCGTPCz7cdeLP-58-aUyc7OY',
    lastMessage: '📷 Enviou uma foto',
    time: '15m ago',
    unread: false,
    type: 'direct'
  },
  {
    id: 'trilheiros',
    name: 'Grupo: Trilheiros',
    avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAK7gyfLFI6LpHPJJ_B-TL89QtFuhu6EIcWh-5eUKYI0if-0_JBHfvFsw7Bgwf_pgWLANo34Ohp_-YqwJPJ_Qx-ByvWnwYAatmAslZHZkv3DQRVSITqE1VZO3ayqcELf0-XazAG8k_mP2VMdhpmEKXz3TI6bAPH4kD73CjWW4k6ww-CmJBlbpfUM5lVgTzYPD8nOpZUYrUYG05YLw1YYMtl8lYE3QcLxHLjz9IsF2bDB5kMKeO8xV4keUnTfHmWiSBFSCXglfP3RJ0',
    avatarUrlSecondary: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAv9Y_vpcHYkxTkTWkDQ1pl4eRj8wPgw2QCZ-KwR8r-ONRjCwnXQX6ltzxjFB9gKC1E-RVWdj_4gYU0JnHhqPt4UZJMBi6NejvPxzG1FuTUkASnx6zxYBH8Rt_7DFaSRmqisgU0ativ4lEi0QNnfHUQi-JCAt1FMzoUPaYA9tG3HWFxJi6nL8GmM_BV9NJqzZxONLLNpi4219UFdx2BfStizxhU1GJ6p8a8UFOopxxN81LDlJo41-KupY_BaCD9QvfHE5EXXu7L-KQ',
    lastMessage: 'Bora pra trilha amanhã?',
    time: '1h ago',
    unread: false,
    type: 'group',
    activeNodes: 3
  }
];

export const initialGabrielMessages: Message[] = [
  {
    id: 'm1',
    text: 'Oi! Consegue me mandar o documento da reunião?',
    sender: 'them',
    timestamp: new Date(Date.now() - 600000), // 10 mins ago
    time: '14:20'
  },
  {
    id: 'm2',
    text: 'Claro, enviando agora via P2P...',
    sender: 'me',
    timestamp: new Date(Date.now() - 500000), // 9 mins ago
    time: '14:21',
    delivered: true
  }
];

export const initialAnaMessages: Message[] = [
  {
    id: 'ana_m1',
    text: 'Oi! Como estão as coisas por aí na trilha?',
    sender: 'them',
    timestamp: new Date(Date.now() - 3600000),
    time: '13:15'
  },
  {
    id: 'ana_m2',
    text: 'Tudo ótimo, totalmente offline, nos comunicando apenas via rede Mesh!',
    sender: 'me',
    timestamp: new Date(Date.now() - 3300000),
    time: '13:20',
    delivered: true
  },
  {
    id: 'ana_m3',
    text: 'Veja que foto linda acabei de tirar do topo do monte!',
    sender: 'them',
    timestamp: new Date(Date.now() - 900000),
    time: '14:00'
  }
];

export const initialTrilheirosMessages: Message[] = [
  {
    id: 'g_m1',
    text: 'Fala galera, o sinal de rede de celular caiu por completo aqui no parque.',
    sender: 'them',
    timestamp: new Date(Date.now() - 7200000),
    time: '12:30'
  },
  {
    id: 'g_m2',
    text: 'Sem problemas, acabei de ativar o AirChat e peguei conexão com os outros celulares.',
    sender: 'me',
    timestamp: new Date(Date.now() - 7000000),
    time: '12:33',
    delivered: true
  },
  {
    id: 'g_m3',
    text: 'Bora pra trilha amanhã?',
    sender: 'them',
    timestamp: new Date(Date.now() - 3600000),
    time: '13:24'
  }
];

export const initialPeers: Peer[] = [
  {
    id: 'peer1',
    name: 'iPhone de Gabriel',
    deviceType: 'smartphone',
    status: 'online',
    distance: '1.2m',
    connectionType: 'Active Mesh',
    meshActive: true
  },
  {
    id: 'peer2',
    name: 'Galaxy S21 - Ana',
    deviceType: 'smartphone',
    status: 'online',
    distance: '4.5m',
    connectionType: 'Nearby',
    meshActive: false
  },
  {
    id: 'peer3',
    name: 'MacBook Pro',
    deviceType: 'laptop_mac',
    status: 'relay',
    distance: '8.0m',
    connectionType: 'Relay Node',
    meshActive: true
  }
];

export const automatedGabrielReplies: string[] = [
  'Recebido! Essa rede mesh Bluetooth é incrível, nem precisei de internet.',
  'Obrigado pelo PDF, já foi importado com sucesso no meu leitor local.',
  'Conexão estável aqui. Te vejo na sala de reuniões em 5 minutos!',
  'Nossa criptografia fim-a-fim tá funcionando perfeitamente em canais diretos.',
  'Opa, vou encaminhar para os outros nós da rede mesh para espalhar para os demais.'
];

export const automatedAnaReplies: string[] = [
  'Uau, incrível! Como a rede P2P tá fluida hoje.',
  'Adorei a velocidade de compartilhamento offline do AirChat.',
  'Vou sincronizar os nós aqui perto para mantermos o grupo do acampamento atualizado!'
];

export const automatedTrilheirosReplies: string[] = [
  'Fechado! Amanhã cedinho no ponto de encontro de sempre.',
  'Legal! Vou retransmitir a mensagem pelas pontas da rede.',
  'Maravilha! O GPS offline do AirChat vai ajudar a guiar o pessoal.'
];
