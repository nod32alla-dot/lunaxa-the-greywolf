# Windows build and release

The GitHub Actions workflow builds a Windows NSIS installer and portable executable on a Windows runner.

## Run a build
1. Ensure the complete project source is present in the repository root (including `package.json`, `src/main.ts`, `electron/main.cjs`, and `tools-check.cjs`).
2. Open **Actions → Build Lunaxa for Windows → Run workflow**.
3. Download the generated ZIP from the run's **Artifacts** section.

## Publish a release
Push a version tag such as `v0.1.0`. The workflow builds the installer and attaches the executable files to a GitHub Release.

## Local build
On Windows 10/11 x64 with Node.js 22:
```powershell
npm install
node tools-check.cjs
npm run dist:win
```
Output files are written to `release/`.

The installer is unsigned unless a Windows code-signing certificate is configured. Windows SmartScreen may show a publisher warning. A successful Actions run and a tested installation are required before calling the executable a verified release.
