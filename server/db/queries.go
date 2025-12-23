package database

var CreateTableCampaign string = `
	CREATE TABLE campaign (
		id uuid DEFAULT uuidv7() PRIMARY KEY,
		owner_id VARCHAR(255),
		name VARCHAR(255)
	);`

var CreateTableUser string = `
	CREATE TABLE user (
		id uuid,
	)
	`
