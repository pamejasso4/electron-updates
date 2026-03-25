const { app, BrowserWindow, Menu, ipcMain, globalShortcut, dialog } = require('electron');
const menu = require('./menu');
const fs = require('fs'); 
const { autoUpdater } = require('electron-updater');


let window;

app.on('ready', () => {
  window = new BrowserWindow({
    width: 800, height: 600,
    webPreferences: { 
        nodeIntegration: true, 
        contextIsolation: false 
    }
  });

  window.loadFile('index.html');
  autoUpdater.checkForUpdatesAndNotify();
  Menu.setApplicationMenu(menu);

  globalShortcut.register('CommandOrControl+S', () => {
    console.log('Saving the file'); 
    if (window) window.webContents.send('editor-event', 'save');
  });

  
  globalShortcut.register('CommandOrControl+O', () => {
    const options = {
      title: 'Pick a markdown file',
      filters: [
        { name: 'Markdown files', extensions: ['md'] },
        { name: 'Text files', extensions: ['txt'] }
      ]
    };

    dialog.showOpenDialog(window, options).then(result => {
      if (!result.canceled && result.filePaths.length > 0) {
        const filePath = result.filePaths[0];
        const content = fs.readFileSync(filePath).toString();
        
        window.webContents.send('editor-event', 'load', content);
        console.log(`Loaded file: ${filePath}`);
      }
    }).catch(err => {
      console.log(err);
    });
  });
});

ipcMain.on('save', (event, arg) => {
  const options = {
    title: 'Save markdown file',
    filters: [{ name: 'Markdown Files', extensions: ['md'] }]
  };

  dialog.showSaveDialog(window, options).then(result => {
    if (!result.canceled && result.filePath) {
      fs.writeFileSync(result.filePath, arg);
      console.log(`File saved: ${result.filePath}`);
    }
  }).catch(err => {
    console.log(err);
  });
});

ipcMain.on('editor-reply', (event, arg) => {
  console.log(`Received reply from web page: ${arg}`);
});
