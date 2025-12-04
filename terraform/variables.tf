variable "location" {
  description = "The Azure region where resources will be created"
  type        = string
  default     = "eastus2"
}

variable "resource_group_name" {
  description = "The name of the resource group"
  type        = string
  default     = "church-app-rg"
}

variable "app_name" {
  description = "The name of the static web app"
  type        = string
  default     = "church-app-web"
}
