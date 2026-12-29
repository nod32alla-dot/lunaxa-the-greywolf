# Lunaxa: The Greywolf

A top-down 2D fantasy action RPG built with Phaser 3, TypeScript, Vite and Electron.

## Complete the source upload

Upload `Lunaxa-The-Greywolf-Source.zip` to the repository root using **Add file → Upload files**. The Windows workflow automatically expands this archive before building.

## Build Windows installers

After uploading the source archive, open **Actions → Build Lunaxa for Windows → Run workflow**. The workflow builds the NSIS installer and portable executable on a Windows runner.

The generated files are available under the run's **Artifacts** section. Pushing a version tag such as `v0.1.0` also publishes a GitHub Release.

## Local development

On Windows 10/11 x64 with Node.js 22:
```powershell
npm install
npm run dev
``

See [BUILD-WINDOWS.md](BUILD-WINDOWS.md) for build and release details.
