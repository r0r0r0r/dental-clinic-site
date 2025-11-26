/*
  # Lumina Dental Studio - Appointments System

  ## Overview
  Complete booking system for dental clinic with real-time availability management.

  ## New Tables
  
  ### `appointments`
  Stores all patient appointment bookings
  - `id` (uuid, primary key) - Unique appointment identifier
  - `patient_name` (text) - Patient's full name
  - `patient_email` (text) - Contact email
  - `patient_phone` (text) - Contact phone number
  - `service_type` (text) - Type of service requested
  - `appointment_date` (date) - Date of appointment
  - `appointment_time` (time) - Time slot
  - `duration_minutes` (integer) - Length of appointment
  - `has_insurance` (boolean) - Whether patient has insurance
  - `insurance_card_url` (text, nullable) - URL to uploaded insurance card image
  - `status` (text) - Appointment status (pending, confirmed, completed, cancelled)
  - `created_at` (timestamptz) - When booking was made

  ### `availability_blocks`
  Defines when the clinic is available for appointments
  - `id` (uuid, primary key) - Unique block identifier
  - `day_of_week` (integer) - 0-6 (Sunday-Saturday)
  - `start_time` (time) - Block start time
  - `end_time` (time) - Block end time
  - `is_active` (boolean) - Whether this block is currently active

  ### `blocked_dates`
  Holiday and closure dates
  - `id` (uuid, primary key) - Unique identifier
  - `blocked_date` (date) - Date that is unavailable
  - `reason` (text) - Why this date is blocked

  ## Security
  - RLS enabled on all tables
  - Public can insert appointments (booking system)
  - Public can read availability and blocked dates
  - Only authenticated staff can modify availability

  ## Indexes
  - Appointment lookup by date and time
  - Availability lookup by day of week
*/

-- Create appointments table
CREATE TABLE IF NOT EXISTS appointments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  patient_name text NOT NULL,
  patient_email text NOT NULL,
  patient_phone text NOT NULL,
  service_type text NOT NULL,
  appointment_date date NOT NULL,
  appointment_time time NOT NULL,
  duration_minutes integer NOT NULL,
  has_insurance boolean DEFAULT false,
  insurance_card_url text,
  status text DEFAULT 'pending',
  created_at timestamptz DEFAULT now()
);

-- Create availability blocks table
CREATE TABLE IF NOT EXISTS availability_blocks (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  day_of_week integer NOT NULL CHECK (day_of_week >= 0 AND day_of_week <= 6),
  start_time time NOT NULL,
  end_time time NOT NULL,
  is_active boolean DEFAULT true
);

-- Create blocked dates table
CREATE TABLE IF NOT EXISTS blocked_dates (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  blocked_date date NOT NULL UNIQUE,
  reason text NOT NULL
);

-- Create indexes
CREATE INDEX IF NOT EXISTS idx_appointments_date_time ON appointments(appointment_date, appointment_time);
CREATE INDEX IF NOT EXISTS idx_availability_day ON availability_blocks(day_of_week, is_active);
CREATE INDEX IF NOT EXISTS idx_blocked_dates ON blocked_dates(blocked_date);

-- Enable RLS
ALTER TABLE appointments ENABLE ROW LEVEL SECURITY;
ALTER TABLE availability_blocks ENABLE ROW LEVEL SECURITY;
ALTER TABLE blocked_dates ENABLE ROW LEVEL SECURITY;

-- Appointments policies (public can book, but not view others' appointments)
CREATE POLICY "Anyone can create appointments"
  ON appointments FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Staff can view all appointments"
  ON appointments FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Staff can update appointments"
  ON appointments FOR UPDATE
  TO authenticated
  USING (true);

-- Availability blocks policies (public read, staff manage)
CREATE POLICY "Anyone can view availability"
  ON availability_blocks FOR SELECT
  TO anon
  USING (is_active = true);

CREATE POLICY "Staff can manage availability"
  ON availability_blocks FOR ALL
  TO authenticated
  USING (true);

-- Blocked dates policies (public read, staff manage)
CREATE POLICY "Anyone can view blocked dates"
  ON blocked_dates FOR SELECT
  TO anon
  USING (true);

CREATE POLICY "Staff can manage blocked dates"
  ON blocked_dates FOR ALL
  TO authenticated
  USING (true);

-- Insert default availability (Monday-Friday, 9 AM - 5 PM)
INSERT INTO availability_blocks (day_of_week, start_time, end_time) VALUES
  (1, '09:00', '17:00'),
  (2, '09:00', '17:00'),
  (3, '09:00', '17:00'),
  (4, '09:00', '17:00'),
  (5, '09:00', '17:00')
ON CONFLICT DO NOTHING;