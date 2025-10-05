import { app, BrowserWindow } from "electron";
import path from "path";
import { fileURLToPath } from "url";

// Needed when using ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.on("ready", () => {
  const mainWindow = new BrowserWindow({});
  const finalPath = path.join(app.getAppPath(), "/dist-react/index.html");
  mainWindow.loadFile(finalPath);
});
