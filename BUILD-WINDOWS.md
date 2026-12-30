# Windows build and release

## Automatic Windows build

The repository includes `.github/workflows/windows-release.yml`.

- Run it from **GitHub → Actions → Build Lunaxa for Windows → Run workflow** to create a Windows installer and portable executable.
- Or push a version tag such as `v0.1.1` to build and publish a GitHub Release automatically.
- The workflow runs on `windows-latest`, installs Node.js 22 and project dependencies, runs the source checker and TypeScript type-check, then packages both NSIS installer and portable executable with Electron Builder.
- Download manual-run outputs from the workflow run's **Artifacts** section. Tag-triggered outputs are attached to the GitHub Release.

## Local Windows build

1. Install Node.js 22 LTS or newer on Windows 10/11 64-bit.
2. Extract the project folder and open PowerShell inside it.
3. Run `npm install`.
4. Run `npm run check`.
5. Run `npm run dist:win`.
6. Find the installer and portable executable in `release/`.

## Important

A successful workflow run is required before treating the generated `.exe` as a verified release. Builds are unsigned unless a Windows code-signing certificate is configured. Windows SmartScreen may therefore display a publisher warning.

The installer is built on GitHub-hosted Windows infrastructure; this avoids trying to cross-package Electron from a Linux development environment.
