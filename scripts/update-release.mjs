// Prepares the downloads of the website for a new release:
//   * copies the Android app, the browser version of the app and the firmware images from the
//     project's firmware_bin folder into public/downloads/
//   * writes public/assets/js/release.js (versions, file sizes, SHA-256) and
//     public/downloads/SHA256SUMS.txt
// The two Windows files (over 100 MB each) are NOT copied - attach them to a GitHub Release
// (see README.md). Their sizes and checksums are still read from firmware_bin.
//
// Usage (in this folder):  node scripts/update-release.mjs [path to firmware_bin]
// Default path: ../firmware_bin (this folder lives inside the AVR-Flash project).
import { createHash } from 'node:crypto';
import { copyFileSync, existsSync, mkdirSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const SITE = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const PUBLIC = join(SITE, 'public');
const BIN = resolve(process.argv[2] || join(SITE, '..', 'firmware_bin'));
const PROJECT = resolve(BIN, '..');

if (!existsSync(BIN)) {
  console.error('firmware_bin not found: ' + BIN);
  process.exit(1);
}

const sha256 = file => createHash('sha256').update(readFileSync(file)).digest('hex');
const pick = (re, what) => {
  const name = readdirSync(BIN).filter(n => re.test(n)).sort((a, b) => a.localeCompare(b, undefined, { numeric: true })).pop();
  if (!name) throw new Error('missing in firmware_bin: ' + what);
  return name;
};

const setup = pick(/^AVR-Flash-Setup-[\d.]+\.exe$/, 'Windows installer');
const portable = pick(/^AVR-Flash-Portable-[\d.]+\.exe$/, 'Windows portable');
const appVersion = setup.match(/([\d.]+)\.exe$/)[1].replace(/\.$/, '');

let firmwareVersion = '';
const cfg = join(PROJECT, 'ESP8266_AVR_Flash_WiFi', 'config.h');
if (existsSync(cfg)) {
  const m = readFileSync(cfg, 'utf8').match(/#define\s+FW_VERSION\s+"([^"]+)"/);
  if (m) firmwareVersion = m[1];
}
const oldRelease = join(PUBLIC, 'assets', 'js', 'release.js');
if (!firmwareVersion && existsSync(oldRelease)) {
  const m = readFileSync(oldRelease, 'utf8').match(/"firmwareVersion":\s*"([^"]+)"/);
  if (m) firmwareVersion = m[1];
}

// key -> [file in firmware_bin, path on the website (null = GitHub Release)]
const FILES = {
  windowsSetup: [setup, null],
  windowsPortable: [portable, null],
  android: ['AVR-Flash.apk', 'downloads/AVR-Flash.apk'],
  fwEsp8266: ['AVR-Flash_ESP8266_NodeMCU_0x0.bin', 'downloads/firmware/AVR-Flash_ESP8266_NodeMCU_0x0.bin'],
  fwEsp32App: ['AVR-Flash_WiFi_merged_0x0.bin', 'downloads/firmware/AVR-Flash_WiFi_merged_0x0.bin'],
  fwEsp32AppUpdate: ['AVR-Flash_WiFi_app_0x10000.bin', 'downloads/firmware/AVR-Flash_WiFi_app_0x10000.bin'],
  fwEsp32Web: ['ESP32_AVR_Programmer_merged_0x0.bin', 'downloads/firmware/ESP32_AVR_Programmer_merged_0x0.bin'],
  fwEsp32WebUpdate: ['ESP32_AVR_Programmer_app_0x10000.bin', 'downloads/firmware/ESP32_AVR_Programmer_app_0x10000.bin'],
};

const files = {};
const sums = [];
for (const [key, [name, path]] of Object.entries(FILES)) {
  const src = join(BIN, name);
  if (!existsSync(src)) throw new Error('missing in firmware_bin: ' + name);
  if (path) {
    mkdirSync(dirname(join(PUBLIC, path)), { recursive: true });
    copyFileSync(src, join(PUBLIC, path));
  }
  files[key] = { name, path, bytes: statSync(src).size, sha256: sha256(src) };
  sums.push(`${files[key].sha256}  ${name}`);
}

// browser version of the app: the single-file app (works from the disk in Chrome / Edge)
const browserSrc = join(PROJECT, 'app', 'index.html');
if (existsSync(browserSrc)) {
  copyFileSync(browserSrc, join(PUBLIC, 'downloads', 'AVR-Flash.html'));
  files.browser = { name: 'AVR-Flash.html', path: 'downloads/AVR-Flash.html', bytes: statSync(browserSrc).size, sha256: sha256(browserSrc) };
  sums.push(`${files.browser.sha256}  AVR-Flash.html`);
}

const release = { appVersion, firmwareVersion, date: new Date().toISOString().slice(0, 10), files };
writeFileSync(oldRelease,
  '// Written by scripts/update-release.mjs - versions, sizes and SHA-256 of the downloads.\n' +
  'window.AVRFLASH_RELEASE = ' + JSON.stringify(release, null, 2) + ';\n');
writeFileSync(join(PUBLIC, 'downloads', 'SHA256SUMS.txt'), sums.join('\n') + '\n');

console.log(`App ${appVersion}, firmware ${firmwareVersion || '?'}`);
for (const [key, f] of Object.entries(files)) {
  console.log(`  ${key.padEnd(17)} ${f.name.padEnd(38)} ${(f.bytes / 1024).toFixed(0).padStart(7)} KB  ${f.path ? 'website' : 'GitHub Release'}`);
}
console.log(`\nAttach to the GitHub Release: ${setup}, ${portable}`);
