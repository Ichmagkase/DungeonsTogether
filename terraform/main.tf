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
  depends_on          = [google_artifact_registry_repository.dungeonstogether-repo, google_secret_manager_secret_iam_member.secret_access]

  template {
    service_account = google_service_account.cloud_run_sa.email
    scaling {
      max_instance_count = 3
    }

    containers {
      image = "${var.region}-docker.pkg.dev/${var.project}/${var.container_repo}/api-server:v1"
      env {
        name = "DATABASE_URL"
        value_source {
          secret_key_ref {
            secret  = google_secret_manager_secret.db_conn_string.secret_id
            version = "latest"
          }
        }
      }
      env {
        name  = "SERVER_PORT"
        value = ":8080"
      }
      resources {
        limits = {
          cpu    = "2"
          memory = "1024Mi"
        }
      }
    }
  }
}

resource "google_cloud_run_service_iam_member" "public_access" {
  service  = google_cloud_run_v2_service.default.name
  location = google_cloud_run_v2_service.default.location
  role     = "roles/run.invoker"
  member   = "allUsers"
}

resource "google_artifact_registry_repository" "dungeonstogether-repo" {
  location      = var.region
  repository_id = "dungeonstogether-repo"
  description   = "Docker image repository for backend service conatiners"
  format        = "DOCKER"
}

resource "google_secret_manager_secret" "db_conn_string" {
  secret_id = "db_conn_string"
  replication {
    auto {}
  }
}

resource "google_service_account" "cloud_run_sa" {
  account_id   = "svc-dungeons-together-runtime"
  display_name = "Cloud Run Runtime Identity"
}

resource "google_secret_manager_secret_iam_member" "secret_access" {
  project   = var.project
  secret_id = google_secret_manager_secret.db_conn_string.id
  role      = "roles/secretmanager.secretAccessor"
  member    = "serviceAccount:${google_service_account.cloud_run_sa.email}"
}
