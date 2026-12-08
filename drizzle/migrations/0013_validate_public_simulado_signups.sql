DROP POLICY "Anyone can sign up" ON public.simulado_signups;

CREATE POLICY "Anyone can sign up"
ON public.simulado_signups
FOR INSERT
TO anon, authenticated
WITH CHECK (
  char_length(btrim(full_name)) BETWEEN 2 AND 120
  AND char_length(email) BETWEEN 5 AND 254
  AND email = btrim(lower(email))
  AND email ~* '^[^@[:space:]]+@[^@[:space:]]+\.[^@[:space:]]+$'
  AND participant_type IN ('residente', 'anestesista')
);