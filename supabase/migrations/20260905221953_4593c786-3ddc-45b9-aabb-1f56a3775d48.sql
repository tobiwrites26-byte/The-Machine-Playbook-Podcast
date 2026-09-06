CREATE TABLE public.guest_pitches (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  message TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);
GRANT INSERT ON public.guest_pitches TO anon;
GRANT INSERT ON public.guest_pitches TO authenticated;
GRANT ALL ON public.guest_pitches TO service_role;
ALTER TABLE public.guest_pitches ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can submit a guest pitch" ON public.guest_pitches FOR INSERT TO anon, authenticated WITH CHECK (email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$');
