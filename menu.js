const { Menu, shell, BrowserWindow } = require('electron');


const template = [
  {
    label: 'File',
    submenu: [
      {
        label: 'Open',
        accelerator: 'CommandOrControl+O',
click() {
  const window = BrowserWindow.getFocusedWindow();
  if (window) { 
    window.webContents.send('editor-event', 'toggle-bold');
  }
}
      },
      {
        label: 'Save',
        accelerator: 'CommandOrControl+S',
        click() {
          const window = BrowserWindow.getFocusedWindow();
          if (window) window.webContents.send('editor-event', 'save');
        }
      },
      { type: 'separator' },
      { label: 'Exit', accelerator: 'Alt+F4', role: 'quit' }
    ]
  },
  {
    label: 'Format',
    submenu: [
      {
        label: 'Toggle Bold',
        accelerator: 'Ctrl+B',
        click() {
          const window = BrowserWindow.getFocusedWindow();
          if (window) window.webContents.send('editor-event', 'toggle-bold');
        }
      }
    ]
  },
  {
    label: 'Help',
    role: 'help',
    submenu: [
      {
        label: 'About Editor Component',
        click() { shell.openExternal('https://simplemde.com/'); }
      }
    ]
  }
];


if (true) {
  template.push({
    label: 'Debugging',
    submenu: [
      { label: 'Dev Tools', role: 'toggleDevTools' },
      { type: 'separator' },
      { role: 'reload', accelerator: 'Alt+R' }
    ]
  });
}


module.exports = Menu.buildFromTemplate(template);