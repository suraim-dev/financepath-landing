ALTER TABLE profiles
ADD COLUMN notify_weekly_progress BOOLEAN DEFAULT true,
ADD COLUMN notify_step_reminders BOOLEAN DEFAULT true,
ADD COLUMN notify_financial_tips BOOLEAN DEFAULT true;