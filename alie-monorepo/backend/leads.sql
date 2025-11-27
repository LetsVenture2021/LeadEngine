CREATE TABLE leads(
  id TEXT PRIMARY KEY,
  owner_first TEXT,
  owner_last TEXT,
  address TEXT,
  city TEXT,
  state TEXT,
  zip TEXT,
  lien_amount NUMERIC,
  mls_amount NUMERIC,
  touches INT,
  skip INT,
  notes TEXT,
  enriched JSONB,
  scores JSONB,
  stage TEXT
);
