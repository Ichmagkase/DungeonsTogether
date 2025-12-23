package endpoints

import "net/http"

type CreateCampaignHandler struct{}

func (h *CreateCampaignHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	// Handler logic here
	w.Write([]byte("Add Create Campaign Handler"))
}
