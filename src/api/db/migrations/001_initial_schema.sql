-- Create leads table
CREATE TABLE IF NOT EXISTS leads (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email VARCHAR(255) UNIQUE NOT NULL,
  name VARCHAR(255) NOT NULL,
  whatsapp VARCHAR(20) NOT NULL,
  variant VARCHAR(50) DEFAULT 'default',
  status VARCHAR(50) DEFAULT 'pending', -- pending, converted, payment_failed, refunded
  stripe_session_id VARCHAR(255),
  error_message TEXT,
  created_at TIMESTAMP NOT NULL,
  converted_at TIMESTAMP,
  refunded_at TIMESTAMP,

  CONSTRAINT email_format CHECK (email ~* '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}$')
);

CREATE INDEX idx_leads_email ON leads(email);
CREATE INDEX idx_leads_status ON leads(status);
CREATE INDEX idx_leads_created_at ON leads(created_at);

-- Create conversions table
CREATE TABLE IF NOT EXISTS conversions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  lead_id UUID NOT NULL REFERENCES leads(id) ON DELETE CASCADE,
  amount DECIMAL(10, 2) NOT NULL,
  currency VARCHAR(3) DEFAULT 'BRL',
  stripe_session_id VARCHAR(255),
  stripe_payment_intent_id VARCHAR(255),
  created_at TIMESTAMP NOT NULL,

  CONSTRAINT amount_positive CHECK (amount > 0)
);

CREATE INDEX idx_conversions_lead_id ON conversions(lead_id);
CREATE INDEX idx_conversions_created_at ON conversions(created_at);

-- Create analytics_events table
CREATE TABLE IF NOT EXISTS analytics_events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  event_name VARCHAR(100) NOT NULL,
  lead_id UUID REFERENCES leads(id) ON DELETE SET NULL,
  event_data JSONB,
  user_ip VARCHAR(45),
  user_agent TEXT,
  created_at TIMESTAMP NOT NULL
);

CREATE INDEX idx_analytics_events_event_name ON analytics_events(event_name);
CREATE INDEX idx_analytics_events_lead_id ON analytics_events(lead_id);
CREATE INDEX idx_analytics_events_created_at ON analytics_events(created_at);

-- Create refunds table
CREATE TABLE IF NOT EXISTS refunds (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  lead_id UUID NOT NULL REFERENCES leads(id) ON DELETE CASCADE,
  conversion_id UUID REFERENCES conversions(id),
  amount DECIMAL(10, 2) NOT NULL,
  reason VARCHAR(255),
  stripe_refund_id VARCHAR(255),
  status VARCHAR(50) DEFAULT 'pending', -- pending, succeeded, failed
  created_at TIMESTAMP NOT NULL,
  processed_at TIMESTAMP
);

CREATE INDEX idx_refunds_lead_id ON refunds(lead_id);
CREATE INDEX idx_refunds_status ON refunds(status);

-- Create A/B test variants table
CREATE TABLE IF NOT EXISTS ab_test_variants (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(100) NOT NULL UNIQUE,
  headline TEXT,
  cta_text VARCHAR(255),
  form_layout VARCHAR(50),
  description TEXT,
  created_at TIMESTAMP NOT NULL,
  active BOOLEAN DEFAULT true
);

-- Create A/B test results table
CREATE TABLE IF NOT EXISTS ab_test_results (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  variant_id UUID NOT NULL REFERENCES ab_test_variants(id),
  lead_id UUID REFERENCES leads(id),
  conversion BOOLEAN DEFAULT false,
  revenue DECIMAL(10, 2),
  created_at TIMESTAMP NOT NULL
);

CREATE INDEX idx_ab_test_results_variant_id ON ab_test_results(variant_id);
CREATE INDEX idx_ab_test_results_created_at ON ab_test_results(created_at);

-- Create email_queue table for async email processing
CREATE TABLE IF NOT EXISTS email_queue (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  lead_id UUID NOT NULL REFERENCES leads(id) ON DELETE CASCADE,
  email_type VARCHAR(50) NOT NULL, -- welcome, confirmation, follow_up, upsell
  recipient_email VARCHAR(255) NOT NULL,
  status VARCHAR(50) DEFAULT 'pending', -- pending, sent, failed
  retry_count INTEGER DEFAULT 0,
  max_retries INTEGER DEFAULT 3,
  error_message TEXT,
  created_at TIMESTAMP NOT NULL,
  sent_at TIMESTAMP
);

CREATE INDEX idx_email_queue_status ON email_queue(status);
CREATE INDEX idx_email_queue_lead_id ON email_queue(lead_id);
