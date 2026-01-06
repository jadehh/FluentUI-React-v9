const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');

function createWindow() {
  const win = new BrowserWindow({
    width: 1200,
    height: 800,
    icon: path.join(__dirname, 'dist', 'vite.svg'),
    backgroundColor: '#ffffff',
    show: false, // 先不显示窗口，加载完成后再显示
    transparent: false, // 不透明背景
    frame: false, // 隐藏默认标题栏
    vibrancy: 'acrylic', // 启用 Windows 10/11 的丙烯酸效果（如果支持）
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      preload: path.join(__dirname, 'preload.js'), // 预加载脚本
    },
  });

  // 打开 DevTools 以方便调试
  win.webContents.openDevTools();

  if (process.env.NODE_ENV === 'development') {
    win.loadURL('http://localhost:5173');
  } else {
    win.loadFile(path.join(__dirname, 'dist', 'index.html'));
  }

  // 窗口控制事件
  ipcMain.handle('window-minimize', () => {
    console.log('Window minimize request');
    win.minimize();
  });

  ipcMain.handle('window-maximize-restore', () => {
    console.log('Window maximize/restore request');
    if (win.isMaximized()) {
      win.unmaximize();
    } else {
      win.maximize();
    }
  });

  ipcMain.handle('window-close', () => {
    console.log('Window close request');
    win.close();
  });

  ipcMain.handle('window-is-maximized', () => {
    const isMax = win.isMaximized();
    console.log('Window maximized check, result:', isMax);
    return isMax;
  });

  // 等待内容加载完成后显示窗口，防止白屏或白边
  win.webContents.on('did-finish-load', () => {
    console.log('Page loaded, showing window');
    win.show();
  });
}

app.whenReady().then(() => {
  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});