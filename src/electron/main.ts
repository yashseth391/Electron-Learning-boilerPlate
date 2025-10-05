import { app, BrowserWindow } from "electron";
import path from "path";


// Needed when using ES modules
type test = string

app.on("ready", () => {
  const mainWindow = new BrowserWindow({});
  const finalPath = path.join(app.getAppPath(), "/dist-react/index.html");
  mainWindow.loadFile(finalPath);
});
