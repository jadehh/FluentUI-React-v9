const { contextBridge, ipcRenderer } = require('electron');

// 在渲染进程的 window 对象上暴露一个安全的 API
contextBridge.exposeInMainWorld('electron', {
  // 窗口控制方法
  minimize: () => ipcRenderer.invoke('window-minimize'),
  maximizeRestore: () => ipcRenderer.invoke('window-maximize-restore'),
  close: () => ipcRenderer.invoke('window-close'),
  isMaximized: () => ipcRenderer.invoke('window-is-maximized'),
  
  // 可以添加其他需要的 API 方法
  getVersion: () => ipcRenderer.invoke('get-version')
});
