package endpoints

import (
	"context"
	"log"
	"net/http"

	"dungeonstogether.com/internal/domain"
)

type GetStatSpreadSchemaHandler struct {
	Repo domain.CampaignRepository
}

func (h *GetStatSpreadSchemaHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	campaignID := r.PathValue("campaignID")
	schema, err := h.Repo.GetStatSpreadByCampaign(context.Background(), campaignID)
	if err != nil {
		log.Println(err)
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	if _, err = w.Write(schema); err != nil {
		log.Println(err)
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
}
