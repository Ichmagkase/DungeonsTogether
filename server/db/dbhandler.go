package database

func MakeQuery() {
	conn, err := connect()
	if err != nil {
		panic(err)
	}

	query(conn, CreateTableCampaign)
}
