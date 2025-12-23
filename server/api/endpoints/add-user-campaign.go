package endpoints

import "net/http"

type AddUserCampaignHandler struct{}

func (h *AddUserCampaignHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	// Handler logic here
	w.Write([]byte("Add User Campaign Handler"))
}
