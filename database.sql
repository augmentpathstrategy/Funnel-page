-- Execute this in your Supabase SQL Editor

-- 1. Create the Leads table (for both Chat Widget and Contact Form)
CREATE TABLE public.leads (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  source TEXT NOT NULL, -- e.g., 'AI Chat Widget' or 'Contact Form'
  name TEXT,
  email TEXT,
  phone TEXT,
  message TEXT,
  chat_history TEXT, -- Only for AI Chat Widget leads
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 2. Create the Call Logs table (for Vapi inbound calls)
CREATE TABLE public.call_logs (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  call_id TEXT NOT NULL,
  started_at TIMESTAMP WITH TIME ZONE NOT NULL,
  duration_seconds NUMERIC,
  cost NUMERIC,
  ended_reason TEXT,
  summary TEXT,
  success_evaluation TEXT, -- E.g., 'true' or 'false'
  transcript TEXT,
  recording_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 3. Set up Row Level Security (RLS) to allow public inserts (from your n8n webhook) but restrict reads
ALTER TABLE public.leads ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.call_logs ENABLE ROW LEVEL SECURITY;

-- Allow anonymous inserts (so your n8n webhook can easily add data)
CREATE POLICY "Enable insert for anonymous users" ON public.leads FOR INSERT WITH CHECK (true);
CREATE POLICY "Enable insert for anonymous users" ON public.call_logs FOR INSERT WITH CHECK (true);

-- Allow anonymous reads for the frontend dashboard (since we have a PIN barrier on the app side)
-- Note: In a production enterprise app, you'd use Supabase Auth, but this works for a simple PIN dashboard
CREATE POLICY "Enable read access for all users" ON public.leads FOR SELECT USING (true);
CREATE POLICY "Enable read access for all users" ON public.call_logs FOR SELECT USING (true);
