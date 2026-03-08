-- ============================================
-- GemeinsamEssen - Supabase Database Schema
-- ============================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "postgis"; -- For geolocation

-- ============================================
-- PROFILES (extends auth.users)
-- ============================================
CREATE TABLE profiles (
  id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
  tipo TEXT NOT NULL DEFAULT 'guest' CHECK (tipo IN ('guest', 'host', 'both')),
  nome_completo TEXT NOT NULL,
  avatar_url TEXT,
  telefone TEXT,
  bio TEXT,
  idiomas TEXT[] DEFAULT '{}',
  cidade TEXT,
  verificado BOOLEAN DEFAULT FALSE,
  stripe_account_id TEXT, -- For Stripe Connect (hosts)
  stripe_customer_id TEXT, -- For Stripe Checkout (guests)
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- RLS for profiles
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public profiles are viewable by everyone"
  ON profiles FOR SELECT USING (TRUE);

CREATE POLICY "Users can insert their own profile"
  ON profiles FOR INSERT WITH CHECK (auth.uid() = id);

CREATE POLICY "Users can update their own profile"
  ON profiles FOR UPDATE USING (auth.uid() = id);

-- ============================================
-- EVENTS
-- ============================================
CREATE TABLE events (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  host_id UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  titulo TEXT NOT NULL,
  descricao TEXT NOT NULL,
  tipo_cozinha TEXT NOT NULL,
  menu_detalhes TEXT,
  alergenos TEXT,
  vegetarisch BOOLEAN DEFAULT FALSE,
  vegan BOOLEAN DEFAULT FALSE,
  glutenfrei BOOLEAN DEFAULT FALSE,
  preco DECIMAL(10,2) NOT NULL CHECK (preco > 0),
  moeda TEXT DEFAULT 'EUR',
  data_evento DATE NOT NULL,
  horario_inicio TIME NOT NULL,
  duracao_horas DECIMAL(3,1) DEFAULT 3.0,
  vagas_total INTEGER NOT NULL CHECK (vagas_total > 0),
  vagas_disponiveis INTEGER NOT NULL CHECK (vagas_disponiveis >= 0),
  endereco_completo TEXT, -- Only visible to confirmed guests
  localizacao_aproximada GEOGRAPHY(POINT, 4326), -- For map display
  bairro TEXT,
  cidade TEXT NOT NULL,
  plz TEXT,
  regras_casa TEXT,
  fotos TEXT[] DEFAULT '{}',
  tags TEXT[] DEFAULT '{}',
  status TEXT DEFAULT 'active' CHECK (status IN ('active', 'cancelled', 'completed', 'draft')),
  cancelamento TEXT DEFAULT '48h' CHECK (cancelamento IN ('24h', '48h', '7d')),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- RLS for events
ALTER TABLE events ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Active events are viewable by everyone"
  ON events FOR SELECT USING (status = 'active' OR host_id = auth.uid());

CREATE POLICY "Hosts can insert their own events"
  ON events FOR INSERT WITH CHECK (auth.uid() = host_id);

CREATE POLICY "Hosts can update their own events"
  ON events FOR UPDATE USING (auth.uid() = host_id);

CREATE POLICY "Hosts can delete their own events"
  ON events FOR DELETE USING (auth.uid() = host_id);

-- ============================================
-- BOOKINGS
-- ============================================
CREATE TABLE bookings (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  event_id UUID REFERENCES events(id) ON DELETE CASCADE NOT NULL,
  guest_id UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  vagas_reservadas INTEGER NOT NULL CHECK (vagas_reservadas > 0),
  preco_por_pessoa DECIMAL(10,2) NOT NULL,
  preco_subtotal DECIMAL(10,2) NOT NULL,
  taxa_servico DECIMAL(10,2) NOT NULL,
  preco_total DECIMAL(10,2) NOT NULL,
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'confirmed', 'cancelled', 'completed')),
  stripe_payment_intent_id TEXT,
  stripe_checkout_session_id TEXT,
  notas TEXT, -- Guest notes (allergies, etc.)
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(event_id, guest_id)
);

-- RLS for bookings
ALTER TABLE bookings ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Guests can view their own bookings"
  ON bookings FOR SELECT USING (
    auth.uid() = guest_id OR
    auth.uid() = (SELECT host_id FROM events WHERE id = event_id)
  );

CREATE POLICY "Guests can create bookings"
  ON bookings FOR INSERT WITH CHECK (auth.uid() = guest_id);

CREATE POLICY "Guests and hosts can update bookings"
  ON bookings FOR UPDATE USING (
    auth.uid() = guest_id OR
    auth.uid() = (SELECT host_id FROM events WHERE id = event_id)
  );

-- ============================================
-- REVIEWS
-- ============================================
CREATE TABLE reviews (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  booking_id UUID REFERENCES bookings(id) ON DELETE CASCADE NOT NULL,
  autor_id UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  destinatario_id UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  event_id UUID REFERENCES events(id) ON DELETE CASCADE NOT NULL,
  avaliacao INTEGER NOT NULL CHECK (avaliacao BETWEEN 1 AND 5),
  comentario TEXT,
  tipo TEXT DEFAULT 'guest_to_host' CHECK (tipo IN ('guest_to_host', 'host_to_guest')),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- RLS for reviews
ALTER TABLE reviews ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Reviews are viewable by everyone"
  ON reviews FOR SELECT USING (TRUE);

CREATE POLICY "Users can create reviews for their bookings"
  ON reviews FOR INSERT WITH CHECK (auth.uid() = autor_id);

-- ============================================
-- MESSAGES (Chat)
-- ============================================
CREATE TABLE messages (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  booking_id UUID REFERENCES bookings(id) ON DELETE CASCADE NOT NULL,
  remetente_id UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  conteudo TEXT NOT NULL,
  lido BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- RLS for messages
ALTER TABLE messages ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Booking participants can view messages"
  ON messages FOR SELECT USING (
    auth.uid() = remetente_id OR
    auth.uid() = (SELECT guest_id FROM bookings WHERE id = booking_id) OR
    auth.uid() = (SELECT host_id FROM events WHERE id = (SELECT event_id FROM bookings WHERE id = booking_id))
  );

CREATE POLICY "Booking participants can send messages"
  ON messages FOR INSERT WITH CHECK (
    auth.uid() = remetente_id AND (
      auth.uid() = (SELECT guest_id FROM bookings WHERE id = booking_id) OR
      auth.uid() = (SELECT host_id FROM events WHERE id = (SELECT event_id FROM bookings WHERE id = booking_id))
    )
  );

-- ============================================
-- FUNCTIONS & TRIGGERS
-- ============================================

-- Auto-update updated_at
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_profiles_updated_at
  BEFORE UPDATE ON profiles
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

CREATE TRIGGER update_events_updated_at
  BEFORE UPDATE ON events
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

CREATE TRIGGER update_bookings_updated_at
  BEFORE UPDATE ON bookings
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- Auto-create profile on user signup
CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO profiles (id, nome_completo, tipo)
  VALUES (
    NEW.id,
    COALESCE(NEW.raw_user_meta_data->>'nome_completo', NEW.email),
    COALESCE(NEW.raw_user_meta_data->>'tipo', 'guest')
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION handle_new_user();

-- Update vagas_disponiveis when booking is confirmed
CREATE OR REPLACE FUNCTION update_event_spots()
RETURNS TRIGGER AS $$
BEGIN
  IF NEW.status = 'confirmed' AND OLD.status != 'confirmed' THEN
    UPDATE events
    SET vagas_disponiveis = vagas_disponiveis - NEW.vagas_reservadas
    WHERE id = NEW.event_id;
  ELSIF OLD.status = 'confirmed' AND NEW.status = 'cancelled' THEN
    UPDATE events
    SET vagas_disponiveis = vagas_disponiveis + OLD.vagas_reservadas
    WHERE id = OLD.event_id;
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER on_booking_status_change
  AFTER UPDATE ON bookings
  FOR EACH ROW EXECUTE FUNCTION update_event_spots();

-- ============================================
-- INDEXES
-- ============================================
CREATE INDEX idx_events_host_id ON events(host_id);
CREATE INDEX idx_events_cidade ON events(cidade);
CREATE INDEX idx_events_data_evento ON events(data_evento);
CREATE INDEX idx_events_status ON events(status);
CREATE INDEX idx_events_tipo_cozinha ON events(tipo_cozinha);
CREATE INDEX idx_bookings_event_id ON bookings(event_id);
CREATE INDEX idx_bookings_guest_id ON bookings(guest_id);
CREATE INDEX idx_reviews_destinatario_id ON reviews(destinatario_id);
CREATE INDEX idx_messages_booking_id ON messages(booking_id);
