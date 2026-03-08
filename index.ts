export interface Profile {
  id: string
  tipo: 'guest' | 'host' | 'both'
  nome_completo: string
  avatar_url?: string
  telefone?: string
  bio?: string
  idiomas?: string[]
  cidade?: string
  verificado: boolean
  created_at: string
}

export interface Event {
  id: string
  host_id: string
  titulo: string
  descricao: string
  tipo_cozinha: string
  menu_detalhes: string
  preco: number
  moeda: string
  data_evento: string
  horario_inicio: string
  duracao_horas: number
  vagas_total: number
  vagas_disponiveis: number
  endereco_completo?: string
  cidade: string
  bairro: string
  lat?: number
  lng?: number
  regras_casa?: string
  fotos: string[]
  status: 'active' | 'cancelled' | 'completed'
  created_at: string
  host?: Profile
  tags?: string[]
  avaliacao_media?: number
  total_avaliacoes?: number
}

export interface EventCard {
  id: string
  titulo: string
  anfitriao: {
    nome: string
    foto: string
    avaliacao: number
    totalAvaliacoes: number
  }
  preco: number
  moeda: 'EUR'
  localizacao: {
    cidade: string
    bairro: string
    coordenadas?: [number, number]
  }
  data: string
  horario: string
  vagasDisponiveis: number
  vagasTotal: number
  imagem: string
  tags: string[]
  tipo_cozinha: string
}

export interface Booking {
  id: string
  event_id: string
  guest_id: string
  vagas_reservadas: number
  preco_total: number
  taxa_servico: number
  status: 'pending' | 'confirmed' | 'cancelled' | 'completed'
  stripe_payment_intent_id?: string
  created_at: string
  event?: Event
  guest?: Profile
}

export interface Review {
  id: string
  booking_id: string
  autor_id: string
  destinatario_id: string
  avaliacao: number
  comentario: string
  created_at: string
  autor?: Profile
}

export interface Message {
  id: string
  booking_id: string
  remetente_id: string
  conteudo: string
  created_at: string
  remetente?: Profile
}

export interface FilterOptions {
  cidade?: string
  data?: string
  tipo_cozinha?: string
  preco_min?: number
  preco_max?: number
  vagas_min?: number
}
