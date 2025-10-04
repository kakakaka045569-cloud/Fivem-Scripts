-- Mostra sempre la NUI del logo
CreateThread(function()
    SetNuiFocus(false, false)
    SendNUIMessage({ action = "showLogo" })
end)
