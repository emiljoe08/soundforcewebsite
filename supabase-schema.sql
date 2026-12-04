-- Run this in your Supabase SQL Editor

-- 1. BOOKINGS TABLE
CREATE TABLE bookings (
  id TEXT PRIMARY KEY,
  customer TEXT NOT NULL,
  car TEXT NOT NULL,
  service TEXT NOT NULL,
  date TEXT NOT NULL,
  time TEXT NOT NULL,
  status TEXT NOT NULL,
  phone TEXT NOT NULL
);

-- Insert Mock Data
INSERT INTO bookings (id, customer, car, service, date, time, status, phone) VALUES
('BK001', 'Rahul Menon', 'Toyota Fortuner 2022', 'Bespoke sound system', '2026-07-05', '10:00 AM', 'pending', '+91 98765 43210'),
('BK002', 'Arun Thomas', 'Honda City 2021', 'Signature audio package', '2026-07-05', '01:00 PM', 'confirmed', '+91 91234 56789'),
('BK003', 'Sijo Varghese', 'Hyundai Creta 2023', 'DSP tuning', '2026-07-06', '11:00 AM', 'confirmed', '+91 99887 76655'),
('BK004', 'Mathew Philip', 'Kia Seltos 2022', 'Sound deadening', '2026-07-07', '09:00 AM', 'pending', '+91 97654 32109'),
('BK005', 'Bibin Jose', 'Maruti Swift 2020', 'Signature audio package', '2026-07-08', '02:00 PM', 'cancelled', '+91 96321 44455');

-- 2. JOBS TABLE
CREATE TABLE jobs (
  id TEXT PRIMARY KEY,
  bookingId TEXT NOT NULL,
  customer TEXT NOT NULL,
  car TEXT NOT NULL,
  service TEXT NOT NULL,
  status TEXT NOT NULL,
  assignee TEXT NOT NULL,
  startDate TEXT NOT NULL,
  notes TEXT,
  parts TEXT[],
  labour NUMERIC
);

-- Insert Mock Data
INSERT INTO jobs (id, bookingId, customer, car, service, status, assignee, startDate, notes, parts, labour) VALUES
('JB001', 'BK001', 'Rahul Menon', 'Toyota Fortuner 2022', 'Bespoke sound system', 'in_progress', 'Aromal', '2026-07-05', 'Customer wants Alpine head unit. Check stock before start.', ARRAY['Alpine iLX-W650', 'JL Audio C3-650'], 2400),
('JB002', 'BK002', 'Arun Thomas', 'Honda City 2021', 'Signature audio package', 'pending', 'Rajan', '2026-07-05', 'Entry package. Customer approved on WhatsApp.', ARRAY['Sony XAV-AX1000', 'Pioneer TS-G1320F'], 1200),
('JB003', 'BK003', 'Sijo Varghese', 'Hyundai Creta 2023', 'DSP tuning', 'done', 'Aromal', '2026-07-03', 'DSP recalibration after speaker swap. RTA done, customer happy.', ARRAY['Audison Bit One'], 800);

-- 3. CUSTOMERS TABLE
CREATE TABLE customers (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  phone TEXT NOT NULL,
  car TEXT NOT NULL,
  visits INTEGER NOT NULL,
  lastVisit TEXT NOT NULL,
  totalSpend NUMERIC NOT NULL
);

-- Insert Mock Data
INSERT INTO customers (id, name, phone, car, visits, lastVisit, totalSpend) VALUES
('C001', 'Rahul Menon', '+91 98765 43210', 'Toyota Fortuner 2022', 3, '2026-07-05', 28500),
('C002', 'Arun Thomas', '+91 91234 56789', 'Honda City 2021', 1, '2026-07-05', 8200),
('C003', 'Sijo Varghese', '+91 99887 76655', 'Hyundai Creta 2023', 2, '2026-07-03', 14600),
('C004', 'Mathew Philip', '+91 97654 32109', 'Kia Seltos 2022', 1, '2026-07-07', 6500);

-- Enable RLS (Optional, can be configured later)
ALTER TABLE bookings ENABLE ROW LEVEL SECURITY;
ALTER TABLE jobs ENABLE ROW LEVEL SECURITY;
ALTER TABLE customers ENABLE ROW LEVEL SECURITY;

-- Create policies to allow all access for authenticated users
CREATE POLICY "Allow full access to authenticated users on bookings" ON bookings FOR ALL TO authenticated USING (true);
CREATE POLICY "Allow full access to authenticated users on jobs" ON jobs FOR ALL TO authenticated USING (true);
CREATE POLICY "Allow full access to authenticated users on customers" ON customers FOR ALL TO authenticated USING (true);
