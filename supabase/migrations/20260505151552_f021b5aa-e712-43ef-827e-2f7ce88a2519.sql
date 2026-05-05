CREATE TABLE public.rsvps (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  attending TEXT NOT NULL,
  starter TEXT,
  main TEXT,
  dessert TEXT,
  dietary TEXT,
  parking TEXT,
  message TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

ALTER TABLE public.rsvps ENABLE ROW LEVEL SECURITY;

-- Anyone (including unauthenticated guests) can submit an RSVP
CREATE POLICY "Anyone can submit an RSVP"
ON public.rsvps
FOR INSERT
WITH CHECK (true);

-- No one can read RSVPs via the public API (view via Cloud backend instead)
CREATE POLICY "No public read access to RSVPs"
ON public.rsvps
FOR SELECT
USING (false);