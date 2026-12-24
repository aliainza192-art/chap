# PrintSaver for Windows

The Windows desktop version wraps the existing PrintSaver React application in Electron. Image processing remains local in the app; no separate server is needed for the image-cleaning workflow.

## Build the installer locally

Requirements: Windows 10/11, Node.js 22, and npm.

```powershell
npm install
npm run dist:win
```

The installer is written to `release/PrintSaver-Setup-<version>-x64.exe`.

## Download a build from GitHub

Open the repository's **Actions** tab, select **Build PrintSaver for Windows**, open the latest successful run, and download the **PrintSaver-Windows-Setup** artifact. The workflow can also be started manually with **Run workflow**.

The installer uses NSIS, creates Start Menu and optional Desktop shortcuts, and lets the user choose the installation directory.
