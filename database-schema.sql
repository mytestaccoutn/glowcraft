-- GlowCraft Supabase Database Schema
-- Copy and paste this entire file into Supabase SQL Editor

-- ============================================
-- SERVICES TABLE
-- ============================================
CREATE TABLE services (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(255) NOT NULL,
  description TEXT NOT NULL,
  category VARCHAR(100) NOT NULL,
  price DECIMAL(10, 2) NOT NULL,
  duration INTEGER NOT NULL COMMENT 'Duration in minutes',
  icon VARCHAR(10) DEFAULT '✨',
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Create index for faster queries
CREATE INDEX idx_services_category ON services(category);
CREATE INDEX idx_services_is_active ON services(is_active);

-- Enable RLS
ALTER TABLE services ENABLE ROW LEVEL SECURITY;

-- Policy: Allow public to read active services
CREATE POLICY "Allow public to select active services" ON services
FOR SELECT USING (is_active = true);

-- Policy: Allow authenticated users to manage services
CREATE POLICY "Allow authenticated users to manage services" ON services
USING (auth.role() = 'authenticated');

-- ============================================
-- APPOINTMENTS TABLE
-- ============================================
CREATE TABLE appointments (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  phone VARCHAR(20) NOT NULL,
  service_id UUID NOT NULL REFERENCES services(id) ON DELETE RESTRICT,
  appointment_date DATE NOT NULL,
  appointment_time TIME NOT NULL,
  notes TEXT DEFAULT '',
  status VARCHAR(50) DEFAULT 'confirmed' COMMENT 'confirmed, completed, cancelled',
  created_at TIMESTAMP DEFAULT NOW(),
  UNIQUE(service_id, appointment_date, appointment_time) COMMENT 'Prevent double booking'
);

-- Create indexes
CREATE INDEX idx_appointments_service_id ON appointments(service_id);
CREATE INDEX idx_appointments_date ON appointments(appointment_date);
CREATE INDEX idx_appointments_status ON appointments(status);
CREATE INDEX idx_appointments_email ON appointments(email);

-- Enable RLS
ALTER TABLE appointments ENABLE ROW LEVEL SECURITY;

-- Policy: Allow anyone to insert appointments
CREATE POLICY "Allow public to insert appointments" ON appointments
FOR INSERT WITH CHECK (true);

-- Policy: Allow authenticated users to view all appointments
CREATE POLICY "Allow authenticated users to view appointments" ON appointments
FOR SELECT USING (auth.role() = 'authenticated');

-- ============================================
-- CONTACT_MESSAGES TABLE
-- ============================================
CREATE TABLE contact_messages (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  subject VARCHAR(255) NOT NULL,
  message TEXT NOT NULL,
  read BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Create indexes
CREATE INDEX idx_contact_messages_email ON contact_messages(email);
CREATE INDEX idx_contact_messages_created_at ON contact_messages(created_at);

-- Enable RLS
ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;

-- Policy: Allow public to submit messages
CREATE POLICY "Allow public to insert contact messages" ON contact_messages
FOR INSERT WITH CHECK (true);

-- Policy: Allow authenticated users to view all messages
CREATE POLICY "Allow authenticated users to view contact messages" ON contact_messages
FOR SELECT USING (auth.role() = 'authenticated');

-- ============================================
-- SAMPLE DATA
-- ============================================

-- Sample Services
INSERT INTO services (name, description, category, price, duration, icon) VALUES
('Haircut', 'Professional haircut with personalized styling consultation', 'Hair', 45.00, 30, '✂️'),
('Hair Color', 'Full color treatment with glossing and shine', 'Hair', 75.00, 60, '🎨'),
('Highlights', 'Partial highlights with balayage technique', 'Hair', 85.00, 75, '✨'),
('Blow Out', 'Professional blow dry and styling', 'Hair', 35.00, 30, '💨'),
('Classic Facial', 'Deep cleansing and hydrating facial treatment', 'Skin', 60.00, 45, '🧖'),
('Chemical Peel', 'Advanced chemical peel for skin renewal', 'Skin', 85.00, 60, '🧪'),
('Microdermabrasion', 'Mechanical exfoliation for smooth skin', 'Skin', 80.00, 45, '✨'),
('Swedish Massage', 'Classic relaxation massage technique', 'Spa', 80.00, 60, '💆'),
('Hot Stone Massage', 'Therapeutic massage with heated stones', 'Spa', 95.00, 75, '🔥'),
('Aromatherapy', 'Relaxing massage with essential oils', 'Spa', 85.00, 60, '🌿'),
('Bridal Hair & Makeup', 'Complete bridal beauty package', 'Bridal', 150.00, 120, '💍'),
('Bridal Trial', 'Practice session for wedding day look', 'Bridal', 100.00, 90, '👰'),
('Manicure', 'Full manicure with polish', 'Nails', 25.00, 30, '💅'),
('Pedicure', 'Full pedicure with polish', 'Nails', 35.00, 45, '🦶'),
('Nail Art', 'Custom nail art design', 'Nails', 45.00, 45, '🎨');

-- ============================================
-- VIEWS (Optional - for easier querying)
-- ============================================

-- View for appointment details with service info
CREATE VIEW appointments_with_services AS
SELECT 
  a.id,
  a.name,
  a.email,
  a.phone,
  a.appointment_date,
  a.appointment_time,
  a.status,
  a.notes,
  a.created_at,
  s.id as service_id,
  s.name as service_name,
  s.price,
  s.duration,
  s.category
FROM appointments a
JOIN services s ON a.service_id = s.id
ORDER BY a.appointment_date DESC;

-- ============================================
-- FUNCTIONS (Optional - for automation)
-- ============================================

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_services_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger to automatically update updated_at
CREATE TRIGGER trigger_services_updated_at
BEFORE UPDATE ON services
FOR EACH ROW
EXECUTE FUNCTION update_services_updated_at();

-- ============================================
-- NOTES
-- ============================================
-- 
-- 1. AUTHENTICATION SETUP:
--    - Go to Authentication → Providers in Supabase
--    - Enable "Email" provider
--    - Disable email confirmation (optional, for faster signup)
--
-- 2. CREATE ADMIN USER:
--    - Go to Authentication → Users
--    - Click "Add user"
--    - Enter admin email and password
--    - This user can log into the admin dashboard
--
-- 3. ENVIRONMENT VARIABLES:
--    After creating tables and admin user:
--    - Copy Project URL (from Settings → API)
--    - Copy Anon Key (from Settings → API → Project API keys)
--    - Add to .env file: SUPABASE_URL and SUPABASE_ANON_KEY
--
-- 4. ROW LEVEL SECURITY (RLS):
--    - RLS is enabled on all tables
--    - Policies allow public read/write where needed
--    - Authenticated users can manage services and view appointments
--
-- 5. TIMEZONE:
--    - All timestamps are in UTC
--    - Adjust frontend display as needed for local timezone
--
-- ============================================
