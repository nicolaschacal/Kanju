// Lo único que la página puede pedirle al programa: leer y guardar el archivo del avance, y entrar con la cuenta en el navegador
const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('KanjuPC', { lee: () => ipcRenderer.sendSync('avance-lee'), guarda: a => ipcRenderer.sendSync('avance-guarda', a), entra: p => ipcRenderer.invoke('entra', p) });
