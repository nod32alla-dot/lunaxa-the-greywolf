# Lunaxa: The Greywolf

A top-down 2D fantasy action RPG built with Phaser 3, TypeScript, Vite and Electron.

## Run locally
```bash
npm install
npm run dev
``

## Build Windows installers
On Windows 10/11 x64:
```bash
npm install
npm run dist:win
``
The NSIS installer and portable executable are written to `release/`.

## GitHub Actions
Open **Actions** → **Build Lunaxa for Windows** → **Run workflow** to create a Windows build artifact. Push a tag such as `v0.1.0` to publish a GitHub Release.

See [BUILD-WINDOWS.md](BUILD-WINDOWS.md) for details.
