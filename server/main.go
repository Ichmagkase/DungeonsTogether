package main

import (
	"fmt"

	"dungeonstogether.com/api"
)

//
// type server struct {
// 	addr string
// }
//
// func (s *server) ServeHTTP(w http.ResponseWriter, r *http.Request) {
// 	w.Write([]byte("Hello from the server"))
// }
//

func main() {
	api.InitializeServer()
	fmt.Println("Created")
	// s := &server{addr: ":8080"}
	// if err := http.ListenAndServe(s.addr, s); err != nil {
	// 	log.Fatal(err)
	// }
	// log.Fatal(http.ListenAndServe(s.addr, s))
}
