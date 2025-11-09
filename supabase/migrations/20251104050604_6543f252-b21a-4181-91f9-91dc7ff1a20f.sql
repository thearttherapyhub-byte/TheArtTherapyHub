-- Create messages table
CREATE TABLE public.messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  from_user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
  to_user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
  subject TEXT NOT NULL,
  body TEXT NOT NULL,
  read_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Create badges table
CREATE TABLE public.badges (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  code TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  description TEXT NOT NULL,
  icon TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Create user_badges table
CREATE TABLE public.user_badges (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
  badge_id UUID REFERENCES public.badges(id) ON DELETE CASCADE NOT NULL,
  earned_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE(user_id, badge_id)
);

-- Create notifications table
CREATE TABLE public.notifications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
  type TEXT NOT NULL,
  title TEXT NOT NULL,
  message TEXT NOT NULL,
  link TEXT,
  read_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.badges ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_badges ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.notifications ENABLE ROW LEVEL SECURITY;

-- RLS Policies for messages
CREATE POLICY "Users can view messages they sent or received"
  ON public.messages FOR SELECT
  USING (auth.uid() = from_user_id OR auth.uid() = to_user_id);

CREATE POLICY "Users can send messages"
  ON public.messages FOR INSERT
  WITH CHECK (auth.uid() = from_user_id);

CREATE POLICY "Users can update messages they received"
  ON public.messages FOR UPDATE
  USING (auth.uid() = to_user_id);

-- RLS Policies for badges
CREATE POLICY "Badges viewable by everyone"
  ON public.badges FOR SELECT
  USING (true);

CREATE POLICY "Admins can manage badges"
  ON public.badges FOR ALL
  USING (public.has_role(auth.uid(), 'admin'));

-- RLS Policies for user_badges
CREATE POLICY "User badges viewable by everyone"
  ON public.user_badges FOR SELECT
  USING (true);

CREATE POLICY "System can award badges"
  ON public.user_badges FOR INSERT
  WITH CHECK (true);

-- RLS Policies for notifications
CREATE POLICY "Users can view own notifications"
  ON public.notifications FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can update own notifications"
  ON public.notifications FOR UPDATE
  USING (auth.uid() = user_id);

CREATE POLICY "System can create notifications"
  ON public.notifications FOR INSERT
  WITH CHECK (true);

-- Function to award badge
CREATE OR REPLACE FUNCTION public.award_badge(_user_id UUID, _badge_code TEXT)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  _badge_id UUID;
BEGIN
  -- Get badge ID
  SELECT id INTO _badge_id FROM public.badges WHERE code = _badge_code;
  
  IF _badge_id IS NULL THEN
    RETURN;
  END IF;
  
  -- Insert if not exists
  INSERT INTO public.user_badges (user_id, badge_id)
  VALUES (_user_id, _badge_id)
  ON CONFLICT (user_id, badge_id) DO NOTHING;
  
  -- Create notification if newly awarded
  IF FOUND THEN
    INSERT INTO public.notifications (user_id, type, title, message, link)
    SELECT _user_id, 'badge', 'New Badge Earned!', 
           'You earned the "' || name || '" badge!', 
           '/dashboard'
    FROM public.badges WHERE id = _badge_id;
  END IF;
END;
$$;

-- Function to check badge criteria and auto-award
CREATE OR REPLACE FUNCTION public.check_and_award_badges(_user_id UUID)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  _download_count INT;
  _comment_count INT;
  _like_count INT;
BEGIN
  -- Count user activities
  SELECT COUNT(*) INTO _download_count
  FROM public.activity_logs
  WHERE user_id = _user_id AND action = 'resource_download';
  
  SELECT COUNT(*) INTO _comment_count
  FROM public.comments
  WHERE user_id = _user_id;
  
  SELECT COUNT(*) INTO _like_count
  FROM public.likes
  WHERE user_id = _user_id;
  
  -- Award badges based on criteria
  IF _download_count >= 1 THEN
    PERFORM public.award_badge(_user_id, 'first_download');
  END IF;
  
  IF _download_count >= 5 THEN
    PERFORM public.award_badge(_user_id, 'five_downloads');
  END IF;
  
  IF _download_count >= 10 THEN
    PERFORM public.award_badge(_user_id, 'ten_downloads');
  END IF;
  
  IF _comment_count >= 1 THEN
    PERFORM public.award_badge(_user_id, 'first_comment');
  END IF;
  
  IF _comment_count >= 5 THEN
    PERFORM public.award_badge(_user_id, 'community_helper');
  END IF;
  
  IF _like_count >= 10 THEN
    PERFORM public.award_badge(_user_id, 'resource_curator');
  END IF;
END;
$$;

-- Trigger to check badges after activity
CREATE OR REPLACE FUNCTION public.trigger_badge_check()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  -- Defer badge check to avoid blocking the main operation
  PERFORM public.check_and_award_badges(NEW.user_id);
  RETURN NEW;
END;
$$;

CREATE TRIGGER check_badges_after_download
  AFTER INSERT ON public.activity_logs
  FOR EACH ROW
  WHEN (NEW.action = 'resource_download')
  EXECUTE FUNCTION public.trigger_badge_check();

CREATE TRIGGER check_badges_after_comment
  AFTER INSERT ON public.comments
  FOR EACH ROW
  EXECUTE FUNCTION public.trigger_badge_check();

CREATE TRIGGER check_badges_after_like
  AFTER INSERT ON public.likes
  FOR EACH ROW
  EXECUTE FUNCTION public.trigger_badge_check();

-- Enable realtime for messages and notifications
ALTER PUBLICATION supabase_realtime ADD TABLE public.messages;
ALTER PUBLICATION supabase_realtime ADD TABLE public.notifications;

-- Insert default badges
INSERT INTO public.badges (code, name, description, icon) VALUES
('first_download', 'First Download', 'Downloaded your first resource', '📥'),
('five_downloads', 'Resource Explorer', 'Downloaded 5 resources', '🔍'),
('ten_downloads', 'Knowledge Seeker', 'Downloaded 10 resources', '📚'),
('first_comment', 'First Voice', 'Posted your first comment', '💬'),
('community_helper', 'Community Helper', 'Posted 5 helpful comments', '🤝'),
('resource_curator', 'Resource Curator', 'Liked 10 resources', '❤️');