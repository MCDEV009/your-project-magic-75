CREATE TABLE public.ai_tutor_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL,
  subject text NOT NULL DEFAULT 'umumiy',
  role text NOT NULL CHECK (role IN ('user','assistant')),
  content text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX ai_tutor_messages_user_idx ON public.ai_tutor_messages (user_id, subject, created_at);
GRANT SELECT, INSERT ON public.ai_tutor_messages TO authenticated;
GRANT ALL ON public.ai_tutor_messages TO service_role;
ALTER TABLE public.ai_tutor_messages ENABLE ROW LEVEL SECURITY;
CREATE POLICY "own tutor read" ON public.ai_tutor_messages FOR SELECT TO authenticated USING (auth.uid() = user_id);
CREATE POLICY "own tutor insert" ON public.ai_tutor_messages FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);

CREATE TABLE public.ai_study_plans (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL,
  subject text,
  plan jsonb NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX ai_study_plans_user_idx ON public.ai_study_plans (user_id, created_at DESC);
GRANT SELECT, INSERT ON public.ai_study_plans TO authenticated;
GRANT ALL ON public.ai_study_plans TO service_role;
ALTER TABLE public.ai_study_plans ENABLE ROW LEVEL SECURITY;
CREATE POLICY "own plans read" ON public.ai_study_plans FOR SELECT TO authenticated USING (auth.uid() = user_id);
CREATE POLICY "own plans insert" ON public.ai_study_plans FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);

CREATE TABLE public.ai_mistake_explanations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL,
  question_id uuid NOT NULL,
  attempt_id uuid NOT NULL,
  explanation jsonb NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (user_id, question_id, attempt_id)
);
GRANT SELECT, INSERT ON public.ai_mistake_explanations TO authenticated;
GRANT ALL ON public.ai_mistake_explanations TO service_role;
ALTER TABLE public.ai_mistake_explanations ENABLE ROW LEVEL SECURITY;
CREATE POLICY "own explanations read" ON public.ai_mistake_explanations FOR SELECT TO authenticated USING (auth.uid() = user_id);
CREATE POLICY "own explanations insert" ON public.ai_mistake_explanations FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);

CREATE TABLE public.ai_usage (
  user_id uuid NOT NULL,
  day date NOT NULL DEFAULT ((now() AT TIME ZONE 'Asia/Tashkent')::date),
  tool text NOT NULL,
  count integer NOT NULL DEFAULT 0,
  PRIMARY KEY (user_id, day, tool)
);
GRANT SELECT ON public.ai_usage TO authenticated;
GRANT ALL ON public.ai_usage TO service_role;
ALTER TABLE public.ai_usage ENABLE ROW LEVEL SECURITY;
CREATE POLICY "own usage read" ON public.ai_usage FOR SELECT TO authenticated USING (auth.uid() = user_id);

CREATE OR REPLACE FUNCTION public.bump_ai_usage(_user_id uuid, _tool text, _day date)
RETURNS integer LANGUAGE sql SECURITY DEFINER SET search_path = public AS $$
  INSERT INTO public.ai_usage (user_id, day, tool, count) VALUES (_user_id, _day, _tool, 1)
  ON CONFLICT (user_id, day, tool) DO UPDATE SET count = public.ai_usage.count + 1
  RETURNING count;
$$;
REVOKE ALL ON FUNCTION public.bump_ai_usage(uuid, text, date) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.bump_ai_usage(uuid, text, date) TO service_role;