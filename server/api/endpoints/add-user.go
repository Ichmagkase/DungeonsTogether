package endpoints

import "net/http"

type AddUserHandler struct{}

func (h *AddUserHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	w.Write([]byte("Add User Handler"))
}
