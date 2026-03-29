const { app, BrowserWindow, ipcMain } = require("electron")
const path = require("path")

require("./ipc/product.ipc")
require("./ipc/vendor.ipc")
require("./ipc/cashier.ipc")

function createWindow() {
    const win = new BrowserWindow({
        width: 1280,
        height: 720,
        webPreferences: {
            preload: path.join(__dirname, "preload.js"),
            contextIsolation: true,
            nodeIntegration: false
        }
    })

    win.loadURL("http://localhost:5173")

}

app.whenReady().then(createWindow)