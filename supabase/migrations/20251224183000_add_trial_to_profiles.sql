-- Add trial fields to profiles for 7-day free trial
ALTER TABLE public.profiles
ADD COLUMN IF NOT EXISTS trial_expires_at TIMESTAMP WITH TIME ZONE,
ADD COLUMN IF NOT EXISTS trial_used BOOLEAN NOT NULL DEFAULT false;
