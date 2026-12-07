import { app, BrowserWindow, ipcMain } from 'electron';
import path from 'node:path';
import started from 'electron-squirrel-startup';
import fs from 'node:fs';
import { Channels, AppFiles } from './constants';
import { appSetUp, getAppMainDir } from './data_handling/node_handler';
import { GameNode } from './game_data/game';

// Handle creating/removing shortcuts on Windows when installing/uninstalling.
if (started) {
  app.quit();
}

let mainWindow;
const createWindow = () => {
  // Create the browser window.
  mainWindow = new BrowserWindow({
    width: 800,
    height: 600,
    webPreferences: {
      preload: path.join(__dirname, 'preload.cjs'),
      nodeIntegration: true,
      contextIsolation: true,
    },
    autoHideMenuBar: true,
  });

  // and load the index.html of the app.
  if (MAIN_WINDOW_VITE_DEV_SERVER_URL) {
    mainWindow.loadURL(MAIN_WINDOW_VITE_DEV_SERVER_URL);
  } else {
    mainWindow.loadFile(
      path.join(__dirname, `../renderer/${MAIN_WINDOW_VITE_NAME}/index.html`),
    );
  }

  // Open the DevTools.
  // mainWindow.webContents.openDevTools();
};

// This method will be called when Electron has finished
// initialization and is ready to create browser windows.
// Some APIs can only be used after this event occurs.
app.whenReady().then(() => {

  appSetUp();

  createWindow();

  // On OS X it's common to re-create a window in the app when the
  // dock icon is clicked and there are no other windows open.
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

// Quit when all windows are closed, except on macOS. There, it's common
// for applications and their menu bar to stay active until the user quits
// explicitly with Cmd + Q.
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

ipcMain.handle(Channels.ReadGames, async function(_event) {
  const gamesDir = getAppMainDir(AppFiles.Games);
  const gamesFiles = fs.readdirSync(gamesDir).filter(f => f.endsWith('.json'));

  let games: GameNode[] = [];
  gamesFiles.map(gf => {
    const fullPath = path.join(gamesDir, gf);
    const data: GameNode = JSON.parse(fs.readFileSync(fullPath, 'utf-8'));
    games.push(data);
  });
  return games;
});

interface SaveGamePayload {
  path: string,
  name: string,
  players: string,
  characters: string,
}

ipcMain.handle(Channels.SaveGame, async (_event, payload: SaveGamePayload) => {
  try {
    const { path: filePath, ...game } = payload;
    let f = "";
    if (!(filePath.length > 0) || filePath === undefined) {
      f = path.join(getAppMainDir(AppFiles.Games), game.name + ".json");
      console.log(f);
    } else {
      f = filePath;
    }
    fs.writeFileSync(f, JSON.stringify(game), "utf-8");
    return { ok: true };
  } catch (err) {
    return { ok: false, error: (err as Error).message };
  }
});

interface DeleteGamePayload {
  path: string,
  name: string,
}

ipcMain.handle(Channels.DeleteGame, (_event, deletePayload: DeleteGamePayload) => {
  try {
    const payPath = deletePayload.path;
    const payName = deletePayload.name;
    let filePath = "";
    if (!(payPath.length > 0) || path === undefined) {
      filePath = path.join(getAppMainDir(AppFiles.Games), payName + ".json");
      console.log(filePath);
    } else {
      filePath = payPath;
    }
    fs.rmSync(filePath, {force: true});
    return { ok: true };
  } catch (err) {
    return { ok: false, error: (err as Error).message };
  }
});