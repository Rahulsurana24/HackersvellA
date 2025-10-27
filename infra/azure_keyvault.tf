# Sample terraform snippet for Azure Key Vault (example)
provider "azurerm" {
  features {}
}

resource "azurerm_key_vault" "hv_vault" {
  name                = var.vault_name
  location            = var.location
  resource_group_name = var.resource_group_name
  sku_name            = "standard"
}
