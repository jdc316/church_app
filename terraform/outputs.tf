output "default_host_name" {
  description = "The default hostname of the static web app"
  value       = azurerm_static_web_app.web.default_host_name
}

output "deployment_token" {
  description = "The deployment token for the static web app"
  value       = azurerm_static_web_app.web.api_key
  sensitive   = true
}
