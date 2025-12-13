variable "project" {
  type = string
}
variable "container_repo" {
  type = string
}

variable "region" {
  type    = string
  default = "us-east4"
}

variable "zone" {
  type    = string
  default = "us-east4-c"
}
