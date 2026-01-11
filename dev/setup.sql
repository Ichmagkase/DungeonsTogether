CREATE TABLE users (
  user_id VARCHAR(255) PRIMARY KEY, 
  display_name VARCHAR(255), 
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE campaign (
  campaign_id UUID DEFAULT uuidv7() PRIMARY KEY, 
  campaign_name VARCHAR(255), 
  campaign_description VARCHAR(511), 
  last_session VARCHAR(255) DEFAULT '', 
  campaign_status VARCHAR(255) DEFAULT 'inactive', 
  campaign_owner_id VARCHAR(255)
);

CREATE TABLE campaign_invites (
  invite_code VARCHAR(255) PRIMARY KEY,
  expires_at TIMESTAMPTZ NOT NULL,
  campaign_id UUID NOT NULL REFERENCES campaign(campaign_id)
);

CREATE TABLE campaign_members (
  user_id VARCHAR(255) REFERENCES users(user_id),
  campaign_id UUID REFERENCES campaign(campaign_id),
  status VARCHAR(255) DEFAULT 'member',
  PRIMARY KEY (user_id, campaign_id)
);

CREATE TABLE campaign_rulesets (
  campaign_id UUID PRIMARY KEY REFERENCES campaign(campaign_id) ON DELETE CASCADE,
  stat_schema JSONB NOT NULL DEFAULT '[{"statName": "Health", "statDefaultValue": "0"}, 
                                       {"statName": "Stamina", "statDefaultValue": "0"}, 
                                       {"statName": "Mana", "statDefaultValue": "0"}]'::JSONB,
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE characters (
  character_id UUID DEFAULT uuidv7() PRIMARY KEY,
  campaign_id UUID REFERENCES campaign(campaign_id),
  character_owner VARCHAR(255) REFERENCES users(user_id) ON DELETE CASCADE,
  character_name VARCHAR(255),
  character_bio VARCHAR(511) DEFAULT 'No bio yet!',
  is_in_party BOOLEAN,
  is_character_npc BOOLEAN,
  is_character_beast BOOLEAN,
  is_character_private BOOLEAN
)
