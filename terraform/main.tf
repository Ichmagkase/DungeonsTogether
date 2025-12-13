terraform {
  required_version = ">= 1.14.0"
  required_providers {
    google = {
      source  = "hashicorp/google"
      version = "6.8.0"
    }
  }
}

provider "google" {
  project = var.project
  region  = var.region
  zone    = var.zone
}

resource "google_cloud_run_v2_service" "default" {
  name                = "api-service"
  location            = var.region
  deletion_protection = false
  ingress             = "INGRESS_TRAFFIC_ALL"

  template {
    containers {
      image = "${var.region}-docker.pkg.dev/${var.project}/${var.container_repo}/api-server:v0"
    }
  }
}

resource "google_artifact_registry_repository" "dungeonstogether-repo" {
  location      = var.region
  repository_id = "dungeonstogether-repo"
  description   = "Docker image repository for backend service conatiners"
  format        = "DOCKER"
}

