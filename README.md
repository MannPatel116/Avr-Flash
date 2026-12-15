# AVR-Flash – product website

![AVR-Flash website on a PC and a phone](preview.png)

Static website for the AVR-Flash wireless AVR programmer: product page, app downloads (Windows, Android,
browser version) and the user manual. No framework and no build tools – it is ready for
**Vercel** (or any static host). The programmer firmware is not published on the website.

| Path | Content |
|---|---|
| `public/index.html` | Product page: features, app screenshots, hardware, downloads, supported chips, specifications, FAQ |
| `public/manual.html` | User manual (also printable / "Save as PDF") – reachable as `/manual` |
| `public/404.html` | Page for unknown addresses |
| `public/assets/` | CSS, JavaScript, pictures and icons |
| `public/assets/js/release.js` | Versions, sizes and SHA-256 of the downloads (written by `scripts/update-release.mjs`) |
| `public/assets/js/config.js` | Settings: GitHub repository and release of the Windows files |
| `public/downloads/` | Android app, browser version, `SHA256SUMS.txt` |
| `scripts/write-repo.mjs` | Vercel build step: finds the GitHub repository for the Windows download links |
| `scripts/update-release.mjs` | Copies the app files of a new release from the project's `firmware_bin` folder and updates `release.js` |
| `vercel.json` | Vercel settings (output folder `public`, `/manual`, download headers, caching) |
| `preview.png` | The picture above (only for this README, not part of the website) |

The two **Windows files** (about 116 MB and 105 MB) are larger than the 100 MB per file that GitHub
allows in a repository, so they cannot be part of the website files. They are attached to a
**GitHub Release** instead (up to 2 GB per file); the website links to them automatically.

## Publish the website (first time)

### 1. Put this folder on GitHub (GitHub Desktop)

1. Open **GitHub Desktop** → *File* → *Add local repository…* → choose this folder
   (`D:\Documents\Mann\Boot_Loader\github\Avr-Flash`) → *Add repository*.
2. Summary `Website`, then **Commit to main**.
3. **Publish repository**. Name it, e.g. `avr-flash`, and **untick "Keep this code private"** – visitors can
   only download release files from a public repository.

### 2. Attach the Windows files as a GitHub Release

1. On github.com open the repository → **Releases** → **Draft a new release**.
2. *Choose a tag*: type `v1.3.2` → *Create new tag*. Title: `AVR-Flash 1.3.2`.
3. Drag these two files into the release (up to 2 GB per file is allowed):
   * `D:\Documents\Mann\Boot_Loader\firmware_bin\AVR-Flash-Setup-1.3.2.exe`
   * `D:\Documents\Mann\Boot_Loader\firmware_bin\AVR-Flash-Portable-1.3.2.exe`
4. **Publish release**. Keep the file names exactly as they are – the website links to them by name.

### 3. Deploy on Vercel

1. Go to [vercel.com](https://vercel.com), sign in with GitHub.
2. **Add New… → Project** → *Import* the `avr-flash` repository.
3. Framework preset: **Other** (nothing else to set – `vercel.json` contains the build command and the
   output folder `public`). Click **Deploy**.
4. After a minute the site is live at `https://<project>.vercel.app`. Your own domain: *Project → Settings →
   Domains*.

Every later commit that you push with GitHub Desktop is deployed automatically.

During the build, `scripts/write-repo.mjs` reads the repository name from Vercel and the Windows buttons
point to `https://github.com/<you>/avr-flash/releases/latest/download/AVR-Flash-Setup-1.3.2.exe`. This
only works when the repository is **public**. To keep the website repository private, create a second,
public repository only for the releases and write it into `public/assets/js/config.js`
(`githubRepo: 'your-name/avr-flash-releases'`) – this setting wins over the detected repository. The same
setting is used when the website is hosted somewhere else.

## A new version later

1. Build the new app in the AVR-Flash project as usual (files in `firmware_bin`).
2. In this folder run:
   ```
   node scripts/update-release.mjs
   ```
   It copies the APK and the browser version into `public/downloads/`, and writes the new versions,
   sizes and SHA-256 checksums into `public/assets/js/release.js` and
   `public/downloads/SHA256SUMS.txt`. The pages show the new version numbers by themselves.
3. Commit and push with GitHub Desktop.
4. Create a new GitHub Release (e.g. tag `v1.3.3`) with the two new Windows `.exe` files.

## Preview on your PC

```
cd public
python -m http.server 8080
```

Then open <http://localhost:8080>. The Windows buttons only work once the GitHub repository is known
(Vercel, or `githubRepo` in `config.js`).

## Notes

* Light and dark design follow the visitor's system setting; the page works on phones, tablets and PCs.
* The download section highlights the right app for the visitor's device (Windows, Android, other).
* The browser version (`AVR-Flash.html`) is sent as a download: it has to be opened from the disk, because
  browsers block the connection to the programmer (`ws://`) from https pages.
* Pictures are WebP. The app screenshots were made from the real app (version 1.3.2) with a simulated
  ATmega328P.
