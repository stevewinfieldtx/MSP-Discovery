-- MSP Discovery Engine - Supabase Schema
-- Run this in your Supabase SQL editor

-- Main MSP table
CREATE TABLE IF NOT EXISTS msps (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  domain TEXT,
  website TEXT,
  phone TEXT,
  address TEXT,
  city TEXT,
  state TEXT,
  country TEXT DEFAULT 'US',
  
  -- Classification
  category TEXT DEFAULT 'traditional_msp' CHECK (category IN (
    'traditional_msp', 'pe_subsidiary', 'datacenter_msp', 'copier_msp', 
    'telecom_msp', 'security_integrator_msp', 'var_evolved', 'accounting_msp'
  )),
  confidence TEXT DEFAULT 'medium' CHECK (confidence IN ('high', 'medium', 'low')),
  msp_confirmed BOOLEAN DEFAULT false,
  
  -- PE Ownership
  pe_parent TEXT,
  pe_sponsor TEXT,
  pe_acquisition_date TEXT,
  
  -- Enrichment
  employee_count INTEGER,
  revenue_estimate TEXT,
  tools_detected TEXT[], -- array of tool names found
  verticals TEXT[], -- healthcare, financial, legal, etc.
  
  -- Discovery metadata
  discovery_strategies INTEGER[], -- which strategies found this MSP
  discovery_sources TEXT[], -- specific source names
  first_discovered_at TIMESTAMPTZ DEFAULT NOW(),
  
  -- Dedup
  domain_normalized TEXT, -- lowercase, no www
  name_normalized TEXT, -- lowercase, trimmed
  dedup_hash TEXT, -- hash of normalized domain+name for fast matching
  is_duplicate BOOLEAN DEFAULT false,
  duplicate_of UUID REFERENCES msps(id),
  
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Discovery runs tracking
CREATE TABLE IF NOT EXISTS discovery_runs (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  strategy_id INTEGER NOT NULL,
  strategy_name TEXT NOT NULL,
  source_name TEXT NOT NULL,
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'running', 'complete', 'failed')),
  msps_found INTEGER DEFAULT 0,
  msps_new INTEGER DEFAULT 0, -- after dedup
  error_message TEXT,
  config JSONB, -- search params, keywords, etc.
  started_at TIMESTAMPTZ,
  completed_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Engagement tracking (per vendor client)
CREATE TABLE IF NOT EXISTS engagements (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  vendor_name TEXT NOT NULL,
  target_count INTEGER DEFAULT 12000,
  description TEXT,
  filters JSONB, -- revenue_min, categories, etc.
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Indexes for fast search
CREATE INDEX IF NOT EXISTS idx_msps_domain ON msps(domain_normalized);
CREATE INDEX IF NOT EXISTS idx_msps_dedup ON msps(dedup_hash);
CREATE INDEX IF NOT EXISTS idx_msps_category ON msps(category);
CREATE INDEX IF NOT EXISTS idx_msps_state ON msps(state);
CREATE INDEX IF NOT EXISTS idx_msps_pe_parent ON msps(pe_parent);
CREATE INDEX IF NOT EXISTS idx_msps_not_duplicate ON msps(is_duplicate) WHERE is_duplicate = false;
CREATE INDEX IF NOT EXISTS idx_runs_strategy ON discovery_runs(strategy_id);

-- Function to normalize and deduplicate on insert
CREATE OR REPLACE FUNCTION normalize_msp()
RETURNS TRIGGER AS $$
BEGIN
  NEW.domain_normalized := LOWER(TRIM(REPLACE(REPLACE(COALESCE(NEW.domain, ''), 'www.', ''), 'https://', '')));
  NEW.name_normalized := LOWER(TRIM(COALESCE(NEW.name, '')));
  NEW.dedup_hash := MD5(NEW.domain_normalized || '|' || NEW.name_normalized);
  NEW.updated_at := NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE OR REPLACE TRIGGER trg_normalize_msp
BEFORE INSERT OR UPDATE ON msps
FOR EACH ROW EXECUTE FUNCTION normalize_msp();

-- View for unique (non-duplicate) MSPs
CREATE OR REPLACE VIEW msps_unique AS
SELECT * FROM msps WHERE is_duplicate = false;

-- View for dashboard stats
CREATE OR REPLACE VIEW discovery_stats AS
SELECT 
  COUNT(*) FILTER (WHERE NOT is_duplicate) as total_unique,
  COUNT(*) FILTER (WHERE NOT is_duplicate AND category = 'traditional_msp') as traditional,
  COUNT(*) FILTER (WHERE NOT is_duplicate AND category = 'pe_subsidiary') as pe_subsidiary,
  COUNT(*) FILTER (WHERE NOT is_duplicate AND category = 'datacenter_msp') as datacenter,
  COUNT(*) FILTER (WHERE NOT is_duplicate AND category = 'copier_msp') as copier,
  COUNT(*) FILTER (WHERE NOT is_duplicate AND category = 'telecom_msp') as telecom,
  COUNT(*) FILTER (WHERE NOT is_duplicate AND confidence = 'high') as high_confidence,
  COUNT(*) FILTER (WHERE NOT is_duplicate AND confidence = 'medium') as medium_confidence,
  COUNT(DISTINCT pe_parent) FILTER (WHERE pe_parent IS NOT NULL AND NOT is_duplicate) as pe_platforms,
  COUNT(DISTINCT state) FILTER (WHERE NOT is_duplicate) as states_covered
FROM msps;
