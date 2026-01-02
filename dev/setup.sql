CREATE TABLE users (
  user_id VARCHAR(255) PRIMARY KEY, 
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE campaign (
  campaign_id UUID DEFAULT uuidv7() PRIMARY KEY, 
  campaign_name VARCHAR(255), 
  campaign_description VARCHAR(255), 
  last_session VARCHAR(255) DEFAULT '', 
  campaign_status VARCHAR(255) DEFAULT 'inactive', 
  campaign_owner_id VARCHAR(255)
);
