# AVR-Flash website – maintenance notes

The product website **https://avr-flash.vercel.app** is built from this repository.
The user manual and guide for the device is the [README](README.md).

![The website on a PC and a phone](preview.png)

## What is where

| Path | Content |
|---|---|
| `README.md` | Device user manual and guide (the start page of the repository on GitHub) |
| `public/index.html` | Product page: features, app screenshots, hardware, downloads, supported chips, specifications, FAQ |
| `public/manual.html` | User manual (printable / "Save as PDF") – also reachable as `/manual` |
| `public/404.html` | Page for unknown addresses |
| `public/assets/` | CSS, JavaScript, pictures and icons |
| `public/assets/js/release.js` | Versions, sizes and SHA-256 of the downloads (written by `scripts/update-release.mjs`) |
| `public/assets/js/config.js` | GitHub repository and release that hold the Windows files (`MannPatel116/Avr-Flash`, `latest`) |
| `public/downloads/` | Android app (`AVR-Flash.apk`) and `SHA256SUMS.txt` |
| `scripts/update-release.mjs` | Copies the APK of a new release from the project's `firmware_bin` folder and updates `release.js` |
| `scripts/write-repo.mjs` | Vercel build step: detects the GitHub repository (used only when `githubRepo` in `config.js` is empty) |
| `vercel.json` | Vercel settings: output folder `public`, `/manual`, download headers, caching |
| `preview.png` | The website picture above (not part of the website) |

The programmer firmware is not published on the website.

## How it is published

- **Vercel** builds the site from this repository (framework preset *Other*; `vercel.json` sets the build
  command and the output folder `public`). Every push to `main` is deployed automatically.
- The two **Windows files** (about 116 MB and 105 MB) are attached to a **GitHub Release** (now `v1.3.2`).
  They cannot be committed: `git push` refuses files over 100 MB and the "Add file → Upload files" page
  refuses files over 25 MB (`.gitignore` keeps `*.exe` out). A release accepts up to 2 GB per file.
- The Windows download buttons point to
  `https://github.com/MannPatel116/Avr-Flash/releases/latest/download/<file name>`. This works only while
  the repository is **public** and the newest release contains files with exactly those names.

## A new version

1. Build the new app in the AVR-Flash project as usual (files in `firmware_bin`).
2. In this folder run:
   ```
   node scripts/update-release.mjs
   ```
   It copies the APK into `public/downloads/` and writes the new versions, sizes and SHA-256 checksums
   into `public/assets/js/release.js` and `public/downloads/SHA256SUMS.txt`. The website shows the new
   version numbers and file names by itself.
3. In `README.md`, update the version numbers and the two Windows download links (search for `1.3.2`).
4. Commit and push with GitHub Desktop.
5. On github.com: **Releases → Draft a new release**, tag for example `v1.3.3`, attach the two new `.exe`
   files from `firmware_bin` (keep their names) and click **Publish release** (not "Save draft").

## Preview on your PC

```
cd public
python -m http.server 8080
```

Then open <http://localhost:8080>.

## Notes

- Light and dark design follow the visitor's system setting; the pages work on phones (from 320 px wide),
  tablets and PCs.
- The download section shows the visitor's own system first (Windows or Android).
- Pictures are WebP. The app screenshots were made from the real app (version 1.3.2) with a simulated
  ATmega328P.
