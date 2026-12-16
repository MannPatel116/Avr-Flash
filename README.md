<div align="center">

<img src="public/assets/img/og-image.png" alt="AVR-Flash – program AVR and ESP chips over WiFi with the Windows and Android app" width="100%">

# AVR-Flash – user manual & guide

**Wireless programmer for AVR microcontrollers and ESP8266 / ESP32 chips, with a free app for Windows and Android.**<br>
Burn bootloaders, write flash and EEPROM, set fuses and lock bits, flash ESP firmware – from your PC or phone,<br>
without a USBasp, drivers or a cable to the computer.

[![Latest release](https://img.shields.io/github/v/release/MannPatel116/Avr-Flash?label=release&color=2563eb)](https://github.com/MannPatel116/Avr-Flash/releases/latest) [![Windows 10 / 11](https://img.shields.io/badge/Windows-10%20%2F%2011-0078D4)](#download) [![Android 6.0+](https://img.shields.io/badge/Android-6.0%2B-3DDC84)](#download) [![80 AVR chips](https://img.shields.io/badge/AVR%20chips-80-7c3aed)](#16-supported-chips) [![ESP chips](https://img.shields.io/badge/ESP%20chips-ESP8266%20%C2%B7%20ESP32%20family-e7352c)](#13-program-esp-chips)

[**Website**](https://avr-flash.vercel.app) · [**Download**](#download) · [**Quick start**](#quick-start) · [**User manual**](#user-manual) · [**Troubleshooting**](#18-troubleshooting)

</div>

---

## Download

| System | Download | Note |
|---|---|---|
| **Windows 10 / 11** (64-bit) | [**Installer** – AVR-Flash-Setup-1.4.0.exe](https://github.com/MannPatel116/Avr-Flash/releases/latest/download/AVR-Flash-Setup-1.4.0.exe) (116 MB)<br>[Portable – no installation](https://github.com/MannPatel116/Avr-Flash/releases/latest/download/AVR-Flash-Portable-1.4.0.exe) (105 MB) | No administrator rights needed |
| **Android 6.0 or newer** | [**AVR-Flash.apk**](https://avr-flash.vercel.app/downloads/AVR-Flash.apk) (157 KB) | WiFi only – no Bluetooth or location permission |

App **1.4.0** · programmer firmware **1.2.0** · all versions: [Releases](https://github.com/MannPatel116/Avr-Flash/releases) · SHA-256 checksums: [SHA256SUMS.txt](public/downloads/SHA256SUMS.txt)

## What it does

- **Flash and EEPROM** – write, verify and read (.hex, .bin, .eep)
- **Fuses and lock bits** – presets, decoded summary and a bit editor for every chip family; settings that would lock out ISP must be confirmed
- **Burn a bootloader** in one step, like "Burn Bootloader" in the Arduino IDE – Optiboot for the ATmega328P is built in
- **Serial bootloader mode** – upload sketches through Optiboot, like the Arduino IDE
- **Stand-alone START button** – burn chip after chip without phone or PC; green LED = OK, red LED = error
- **Rescue clock** – revive a chip that was set to an external clock by mistake
- **ESP chips** – flash ESP8266, ESP32, ESP32-S2 / S3 / C2 / C3 / C5 / C6 / C61 / H2 / P4 firmware (.bin) through their ROM bootloader, like esptool: detect, write, MD5 verify, erase
- **80 AVR chips** – ATmega, ATtiny, AT90USB and AT90CAN, detected automatically by their signature
- **2 MB file library** on the programmer – works offline, no internet, no drivers, no COM ports

## Quick start

1. **Install the app** – [Windows or Android](#download).
2. **Power the programmer** from a USB charger or a PC (USB-C).
3. **Join its WiFi** `AVR-Flash-XXXX` with your PC or phone – password `12345678`.
4. **Open the app.** It finds the programmer by itself (or type `192.168.4.1`) – connect.
5. **Wire the chip** with six wires: GND, +3V3, RTS → RESET, CLK → SCK, MISO, MOSI ([details](#6-connect-a-chip)).
6. **Device › Detect** shows the chip, its fuses and lock bits. Now [burn a bootloader](#8-burn-a-bootloader) or [upload a program](#9-upload-a-program).

<p align="center">
  <img src="public/assets/img/app-pc-program.webp" alt="AVR-Flash on Windows: the Program page with the live console" width="68%">
  &nbsp;
  <img src="public/assets/img/app-phone-burn.webp" alt="AVR-Flash on Android: the Bootloader page" width="22%">
</p>

---

## User manual

1. [Overview](#1-overview)
2. [Safety notes](#2-safety-notes)
3. [The programmer](#3-the-programmer)
4. [Install the app](#4-install-the-app)
5. [First connection](#5-first-connection)
6. [Connect a chip](#6-connect-a-chip)
7. [The app](#7-the-app)
8. [Burn a bootloader](#8-burn-a-bootloader)
9. [Upload a program](#9-upload-a-program)
10. [Fuses & lock bits](#10-fuses--lock-bits)
11. [Stand-alone START button](#11-stand-alone-start-button)
12. [Serial bootloader mode](#12-serial-bootloader-mode)
13. [Program ESP chips](#13-program-esp-chips)
14. [Rescue a chip](#14-rescue-a-chip)
15. [Bit clock guide](#15-bit-clock-guide)
16. [Supported chips](#16-supported-chips)
17. [Firmware update](#17-firmware-update)
18. [Troubleshooting](#18-troubleshooting)
19. [Specifications](#19-specifications)

The same manual is on the website, printable or as PDF: [avr-flash.vercel.app/manual](https://avr-flash.vercel.app/manual)

## 1. Overview

AVR-Flash is a wireless in-system programmer (ISP) for AVR microcontrollers that also flashes ESP8266 and ESP32-family chips through their serial ROM bootloader. It consists of the **programmer board** and the free **AVR-Flash app** for Windows and Android. The app connects to the programmer over WiFi and offers everything you know from AVRDUDE / AVRDUDESS – see [What it does](#what-it-does).

**You need:** the AVR-Flash programmer, a USB-C cable with a 5 V USB charger or a PC USB port, a Windows 10/11 PC or an Android phone/tablet (Android 6.0 or newer), the chip to program and six jumper wires (or an ISP cable).

## 2. Safety notes

> [!WARNING]
> **3.3 V signals.** The programmer's signal pins work with 3.3 V. Power the chip from the programmer's +3V3 pin while programming, or put a level-shifter module between the programmer and a 5 V board.

- Connect or change the wiring only while the programmer and the target are switched off.
- Connect the grounds (GND) of the programmer and the target in every setup.
- If the target has its own power supply, do **not** also connect +3V3.
- The fuse bits **RSTDISBL** and **DWEN** switch off ISP programming. The app asks you to type `YES` before it writes them – afterwards only a high-voltage programmer can restore the chip.
- Protect the chips from static electricity; touch a grounded surface before handling them.

## 3. The programmer

The programmer has a 10-pin header for the target, a result LED, a START button and a USB-C socket for power. The app shows the same picture under **Settings › Wiring**.

<p align="center"><img src="public/assets/img/board-pinout.webp" alt="The AVR-Flash programmer and its 10-pin header: +5V, GND, +3V3, RTS, CLK, MISO, MOSI, TX, RX, XTAL" width="440"></p>

| Pin | Function | Connect to the AVR | Connect to an ESP |
|---|---|---|---|
| **+5V** | 5 V from USB | Only to supply a 5 V chip behind a level shifter | 5V / VIN of a dev board |
| **GND** | Ground | GND | GND |
| **+3V3** | 3.3 V supply for the chip | VCC and AVCC | 3V3 of a bare module |
| **RTS** | Reset of the chip | RESET | EN (CHIP_PU / RST) |
| **CLK** | ISP clock | SCK | BOOT (GPIO0, GPIO9 …) |
| **MISO** | ISP data from the chip | MISO | – |
| **MOSI** | ISP data to the chip | MOSI | – |
| **TX** | Serial data to the chip (bootloader mode) | RXD | RXD0 |
| **RX** | Serial data from the chip (bootloader mode) | TXD | TXD0 |
| **XTAL** | Rescue clock (only for a chip set to an external clock) | XTAL1 – only while rescuing | – |

### LEDs

| LED | State | Meaning |
|---|---|---|
| 🔵 **Status** (blue) | On | Network ready: joined your router, or a PC / phone is connected to its own WiFi |
| | Off | No network connection |
| | Slow blink | Connecting to your router after power-up (up to 15 s) |
| | Fast blink | A programming job is running |
| 🟢 🔴 **Result** | Green blinking | A job is running |
| | Green | The last job finished OK |
| | Red | The last job failed (see the app's console) |

At power-up both result colours light for 0.4 s as a lamp test.

### Buttons

- **START** (next to the USB socket) runs the saved job – a bootloader burn or an ESP write – see [Stand-alone START button](#11-stand-alone-start-button).
- The other button next to the USB socket restarts the programmer.
- Do not hold START while you plug in the power: the programmer would start in its firmware-update mode. Unplug and plug in again to leave it.

## 4. Install the app

### Windows 10 / 11

1. Download the **installer** ([AVR-Flash-Setup-1.4.0.exe](https://github.com/MannPatel116/Avr-Flash/releases/latest/download/AVR-Flash-Setup-1.4.0.exe)) and run it. It installs AVR-Flash for your user with a desktop and Start-menu shortcut – no administrator rights needed. The **portable** file ([AVR-Flash-Portable-1.4.0.exe](https://github.com/MannPatel116/Avr-Flash/releases/latest/download/AVR-Flash-Portable-1.4.0.exe)) starts without installing (a few seconds slower to start).
2. The program is not code-signed. If SmartScreen shows "Windows protected your PC", click **More info** → **Run anyway**.
3. When Windows asks whether AVR-Flash may use the network, allow **private networks** – the network search needs it.

A newer version installs over the old one; close a running AVR-Flash first. Files you read from a chip are saved with a normal **Save as** dialog.

### Android 6.0 or newer

1. Download [**AVR-Flash.apk**](https://avr-flash.vercel.app/downloads/AVR-Flash.apk) on the phone (or copy it there by cable, Google Drive or e-mail).
2. Tap the file and choose **Install**. Android asks once to allow **Install unknown apps** for the browser or file manager you used.
3. Play Protect may show a note because the app is not from the Play Store – choose **Install anyway**.

The app needs no Bluetooth or location permission. Files you read from a chip are saved in `Download/AVR-Flash`.

## 5. First connection

<p align="center">
  <img src="public/assets/img/app-phone-connect.webp" alt="Connect screen with the programmer found by the network search" width="200">
  &nbsp;
  <img src="public/assets/img/app-phone-device.webp" alt="Connected: the Device page after Detect" width="200">
  &nbsp;
  <img src="public/assets/img/app-phone-device-dark.webp" alt="The Device page in the dark theme" width="200">
</p>

1. **Power the programmer** from a USB charger or a PC. The first time, it opens its own WiFi network `AVR-Flash-XXXX` (XXXX is different on every programmer).
2. **Join that WiFi** with your PC or phone. Password: `12345678`. Android may say the network has no internet – stay connected.
3. **Open the app.** The Windows and Android app search the network and list AVR-Flash – click it. Or type the address `192.168.4.1` and press **Connect**.
4. **Optional – use your router:** open **Settings** (gear icon) › **WiFi network**, enter your router's name and password and press **Save & reboot**. The programmer restarts and joins the router. If that fails within 15 s, it opens its own WiFi again.
5. Put the PC / phone back on the router. **Search this network** finds the programmer; you can also type `avr-flash.local` or its IP address. The app remembers the last address.

> [!TIP]
> Reserve the programmer's IP address in your router (DHCP reservation), so the address never changes.

- **One app at a time:** a second app sees "AVR-Flash is in use" and can **Take over**. A job that is running continues.
- The WiFi button in the top bar shows the connection; tap it to disconnect. If the link is lost, the app returns to the connect screen.
- Anybody in the same WiFi can connect – protect the network with a good WiFi password.

## 6. Connect a chip

ISP programming needs six connections. Most AVR boards have a standard 6-pin ISP (ICSP) header; for a bare chip, look up the pins in its datasheet.

| Programmer pin | AVR signal | 6-pin ISP header |
|---|---|---|
| **MISO** | MISO | pin 1 |
| **+3V3** | VCC | pin 2 – only if the programmer powers the target |
| **CLK** | SCK | pin 3 |
| **MOSI** | MOSI | pin 4 |
| **RTS** | RESET | pin 5 |
| **GND** | GND | pin 6 |

**Example – ATmega328P and Arduino Uno / Nano:**

| Programmer pin | ATmega328P (DIP-28) | Arduino Uno / Nano |
|---|---|---|
| **RTS** | pin 1 – RESET | RESET |
| **CLK** | pin 19 – SCK | D13 |
| **MISO** | pin 18 – MISO | D12 |
| **MOSI** | pin 17 – MOSI | D11 |
| **+3V3** | pins 7 and 20 – VCC, AVCC | – (5 V board: see *Power* below) |
| **GND** | pins 8 and 22 – GND | GND |
| **TX** (serial mode only) | pin 2 – RXD | D0 (RX) |
| **RX** (serial mode only) | pin 3 – TXD | D1 (TX) |
| **XTAL** (rescue only) | pin 9 – XTAL1 | – |

### Power

- **Bare chip or 3.3 V board:** supply it from **+3V3** (VCC and AVCC) and GND.
- **Board with its own 3.3 V supply:** connect GND, leave +3V3 open.
- **5 V board** (for example an Arduino powered by USB): use a level-shifter module (BSS138 or TXS0108E type) for MOSI, MISO, CLK and RTS. The programmer's +5V pin can supply the 5 V side.

### A bare chip on a breadboard

- Connect every VCC / AVCC pin to +3V3 and every GND pin to GND, with a 100 nF capacitor across each supply pair.
- Add a 10 kΩ resistor from RESET to VCC.
- A new chip runs on its internal 1 MHz clock: use a bit clock of 125 kHz. Once you write fuses that select a crystal, the crystal (with its two 22 pF capacitors) must be fitted.

> [!NOTE]
> **ATmega64 / 128 and AT90CAN32 / 64 / 128** are programmed through PDI/PDO instead of the SPI pins: MOSI → PE0 (PDI), MISO → PE1 (PDO), CLK → PB1 (SCK), RTS → RESET. The app shows this note when such a chip is selected.

## 7. The app

On a PC the app shows a sidebar and a live console; on a phone the pages are tabs at the bottom and the console opens with **Log**. The top bar shows the detected chip, the job state and the connection.

<p align="center"><img src="public/assets/img/app-pc-device.webp" alt="AVR-Flash on Windows: the Device page and the console" width="88%"></p>

### Device

- **Target:** **Detect** reads the signature, memory sizes, calibration byte, fuses and lock bits. **Chip erase** erases flash, EEPROM (unless EESAVE is programmed) and lock bits. **Reset** restarts the program on the chip.
- **Programmer:** interface (ISP or serial bootloader), MCU (*Auto-detect* or a fixed chip), bit clock, baud rate (serial mode), and the avrdude options **Auto slow-down**, **Erase chip -e**, **No auto-erase -D**, **No verify -V**, **Force -F** (ignore a signature mismatch) and **Trim 0xFF on read**.
- **Rescue clock:** see [Rescue a chip](#14-rescue-a-chip).

### Files

The file library on the programmer (2 MB). Drop or choose `.hex`, `.bin` and `.eep` files – several at once. The last uploaded file is selected for the flash. Tap a file for **Use for Flash / EEPROM / bootloader**, download, rename or delete.

### Program

- **Flash:** **Write** (erases the chip first unless -D is set, then verifies), **Verify**, and **Read flash** into a `.hex` or `.bin` file in the library, with a download link.
- **EEPROM:** the same for the data memory (ISP mode). Only changed bytes are written.
- **Program!** – everything in one click, like AVRDUDESS: erase (-e) → flash → EEPROM → fuses → lock.

### Fuses

Fuse values, presets and the bit editor – see [Fuses & lock bits](#10-fuses--lock-bits).

### Bootloader

The **Burn bootloader** card and the **START button** card – see [Burn a bootloader](#8-burn-a-bootloader) and [Stand-alone START button](#11-stand-alone-start-button).

### ESP

Programs ESP8266 and ESP32-family chips – see [Program ESP chips](#13-program-esp-chips).

- **ESP target:** **Detect** shows the chip and its revision, the MAC address and the flash size. **Erase flash** erases the whole flash, **Reset** restarts the ESP's firmware.
- **Write flash:** up to 8 `.bin` files with their flash addresses, layouts for the usual Arduino / ESP-IDF builds, **Write**, **Verify** and **Save for START**.
- **Connection:** chip (*Auto-detect* or fixed), baud rate, **Auto reset**, **Verify**, **Run after**, **Erase all first**, **Force**, and the wiring of the selected chip.

### Settings

- **WiFi network:** join your router, or **Forget network** to go back to the programmer's own WiFi.
- **Appearance:** automatic, light or dark theme.
- **Wiring:** the programmer, its header and what each pin does.
- **System:** firmware version, network and memory of the programmer.

## 8. Burn a bootloader

Example: turn a new ATmega328P into an Arduino Uno compatible chip with the built-in Optiboot bootloader.

1. Wire the chip ([Connect a chip](#6-connect-a-chip)) and connect the app.
2. **Device**: bit clock **125 kHz**, then **Detect**. You should see `ATmega328P · 0x1E950F` and the factory fuses `62 / D9 / FF`.
3. **Bootloader**: bootloader file `optiboot_atmega328.hex`, board *Arduino Uno / ATmega328P (Optiboot 512 B)*. The fuse fields show `FF / DE / FD`, unlock `3F`, lock `0F`.
4. Press **Burn bootloader** and confirm. The programmer runs chip erase → unlock → fuses → bootloader → verify → lock.
5. From now on the chip needs its **16 MHz crystal**. You can upload sketches with the Arduino IDE over serial, or with AVR-Flash; the bit clock can now be 1–2 MHz.

<p align="center"><img src="public/assets/img/app-pc-burn.webp" alt="The Bootloader page with the Arduino Uno settings and the START button card" width="88%"></p>

**Other chips:** upload the bootloader `.hex` for your board (for example from the MiniCore, MightyCore or MegaCore projects) to the file library, select it, choose *Custom* and enter the fuse values of your board.

## 9. Upload a program

### Over ISP

1. **Files**: upload your file(s). The last uploaded file is selected for the flash.
2. **Program › Flash › Write**. The chip is erased, written and verified.

> [!WARNING]
> Writing the flash over ISP also erases a bootloader. Use the `*.with_bootloader.hex` file if you want to keep it.

### Over the serial bootloader

For a chip that already has Optiboot: see [Serial bootloader mode](#12-serial-bootloader-mode). The bootloader stays on the chip.

### Which file?

In the Arduino IDE use **Sketch › Export Compiled Binary**:

- `sketch.ino.hex` – the program only (ISP or serial);
- `sketch.ino.with_bootloader.hex` – program plus bootloader (ISP only);
- a `.bin` file always starts at address 0.

## 10. Fuses & lock bits

<p align="center"><img src="public/assets/img/app-pc-fuses.webp" alt="The fuse editor with the decoded summary and the Advanced selectors" width="88%"></p>

1. Press **Read** (or Detect) to load the fuses and the lock byte from the chip.
2. Change them: choose a **preset** (factory default, internal 8 MHz, Arduino boards …), type hex values, or open **Advanced** for the clock source, boot section, reset vector, brown-out and lock selectors and the bit editor (☑ = programmed = 0).
3. Check the summary below the values, then press **Write fuses** and confirm. Lock bits are written separately with **Write lock**.

- **SPIEN** is always kept programmed – it cannot be changed over ISP.
- **RSTDISBL / DWEN:** you must type `YES`; afterwards the chip can only be programmed with a high-voltage programmer.
- **Clock source:** after selecting a crystal or an external clock, that clock must be present or the chip stops (see [Rescue a chip](#14-rescue-a-chip)). A 128 kHz clock needs a bit clock of 32 kHz or less.
- **Lock bits** can only be cleared again with a chip erase (which also erases the flash).
- New ATmega64 / 128 chips come in ATmega103 compatibility mode (M103C programmed) – the app warns about it and offers a preset that switches it off.

<p align="center"><img src="public/assets/img/app-fuses-atmega128a.webp" alt="Fuse editor of an ATmega128A with the M103C warning" width="300"><br><sub>Every chip family has its own fuse bits – here an ATmega128A.</sub></p>

## 11. Stand-alone START button

Burn chip after chip without phone or PC:

1. Set everything once in the app: **Device** (bit clock, auto slow-down, MCU, verify) and **Bootloader › Burn bootloader** (file, fuses, unlock and lock values).
2. Press **Save for START button**. The settings are stored in the programmer and survive power-off.
3. Insert the next chip or connect the next board, then press **START**.
4. Read the result on the LED:

| LED | Meaning |
|---|---|
| 🟢 Green blinking | Burning |
| 🟢 Green | Everything OK – erase, fuses, bootloader, verify and lock |
| 🔴 Red | Error – no chip, wiring, chip not answering, verification error, file missing or nothing saved yet |

- The LED stays on until the next press. The app shows the same result and an OK / failed counter since power-up.
- **Run saved** in the app does exactly what the button does.
- The button works without any network or app connection.
- The LED also shows the result of jobs started from the app; the counter counts bootloader burns and ESP writes.
- **ESP chips:** set up the **ESP** page (files, chip, options) and press **Save for START** there – the button then writes the ESP instead of burning an AVR bootloader. Saving on either page replaces the other job.
- **Tip:** save a `*.with_bootloader.hex` to burn the bootloader *and* a program with one press.

## 12. Serial bootloader mode

Uploads a program through a bootloader that is already on the chip (Optiboot / ATmegaBOOT, STK500v1) – like the Arduino IDE does.

1. Wire **TX** → RXD, **RX** → TXD, **RTS** → RESET (the programmer resets the chip to start the bootloader), GND and power.
2. **Device › Interface**: *Serial bootloader*. Baud rate 115200 (57600 for old Nano and Pro Mini bootloaders).
3. **Program › Flash › Write**. The bootloader stays on the chip.

- Fuses, lock bits, EEPROM and chip erase need ISP mode – a standard Optiboot cannot access them.
- Images that reach into the bootloader area (the last 512 bytes) are refused.
- On an Arduino Uno the on-board USB chip also drives the RX line: unplug its USB cable or use ISP.

## 13. Program ESP chips

AVR-Flash also flashes Espressif chips through the serial bootloader in their ROM – the same way as esptool. Nothing has to be installed on the ESP first, and the chip is detected automatically.

<p align="center">
  <img src="public/assets/img/app-pc-esp.webp" alt="AVR-Flash on Windows: the ESP page after writing an ESP32-C3 build" width="68%">
  &nbsp;
  <img src="public/assets/img/app-phone-esp.webp" alt="AVR-Flash on Android: the Write flash card of the ESP page" width="22%">
</p>

| Chips | Bootloader address | BOOT pin |
|---|---|---|
| ESP8266EX, ESP8285 | one image at 0x0 | GPIO0 |
| ESP32, ESP32-S2 | 0x1000 | GPIO0 |
| ESP32-S3 | 0x0 | GPIO0 |
| ESP32-C2 (ESP8684), ESP32-C3, ESP32-C6, ESP32-C61, ESP32-H2 | 0x0 | GPIO9 |
| ESP32-C5 | 0x2000 | GPIO28 |
| ESP32-P4 | 0x2000 | GPIO35 |

### Wiring

| Programmer pin | ESP pin | Note |
|---|---|---|
| **TX** | RXD0 | ESP8266 / ESP32: GPIO3 · S2 / S3: GPIO44 · C2: GPIO19 · C3: GPIO20 · C5: GPIO12 · C6: GPIO17 · C61: GPIO10 · H2: GPIO23 · P4: GPIO38 |
| **RX** | TXD0 | ESP8266 / ESP32: GPIO1 · S2 / S3: GPIO43 · C2: GPIO20 · C3: GPIO21 · C5: GPIO11 · C6: GPIO16 · C61: GPIO11 · H2: GPIO24 · P4: GPIO37 |
| **RTS** | EN (CHIP_PU / RST) | resets the ESP |
| **CLK** | BOOT | held low at reset for the download mode (see the table above) |
| **GND** | GND | always |
| **+5V** or **+3V3** | 5V / VIN, or 3V3 | dev board: +5V to its 5V pin; bare module: +3V3 to 3V3 |

- **Dev board** (NodeMCU, DevKitC, Super Mini …): use the pins marked TX, RX, EN / RST and BOOT / IO0 / IO9, and **unplug its own USB cable** – its USB chip would also drive RXD0.
- **Bare module:** a 10 kΩ pull-up and 1 µF on EN, 10 µF + 100 nF on 3V3, and the other strapping pins at reset: ESP8266 GPIO2 high and GPIO15 low · ESP32 GPIO2 low or open · S2 / S3 GPIO46 low or open · C2 / C3 / C6 / C61 / H2 GPIO8 high · C5 GPIO27 high · P4 GPIO36 high.
- Signals are 3.3 V on both sides – no level shifter. A running ESP with WiFi can draw 500 mA peaks: power a bare module from a strong 3.3 V supply once it runs its firmware.
- **Without RTS / CLK:** hold BOOT, tap RESET, release BOOT, then switch **Auto reset** off on the ESP page.

### Write a firmware

1. **Make the .bin files.** Arduino IDE: **Sketch › Export Compiled Binary** puts them into the sketch's `build` folder – `sketch.ino.bin` (the application), `sketch.ino.bootloader.bin`, `sketch.ino.partitions.bin`, and with ESP32 core 3.x `sketch.ino.merged.bin` (everything in one file). `boot_app0.bin` is in the ESP32 core (`tools/partitions`). ESP-IDF: `idf.py build` (bootloader, partition table, app) or `esptool merge_bin`.
2. **Upload them** on the **Files** page (or tap a file › *Use for ESP*).
3. **ESP › Detect** shows chip, MAC and flash size.
4. **Layout:**
   - *Application* – `sketch.ino.bin` at 0x10000 (ESP8266: at 0x0). Updates the program, keeps bootloader and partitions.
   - *Complete image at 0x0* – one merged `.bin`.
   - *Bootloader + partitions + boot_app0 + application* – for a new or erased chip; the bootloader address follows the chip.
   - *Custom* – any files and addresses (multiples of 0x1000), up to 8.
5. **Write.** The files are written in 4 KB sectors – blank sectors are only erased – then compared by their MD5 and the ESP restarts into the new firmware.

| Option | Meaning |
|---|---|
| Chip | *Auto-detect*, or a fixed chip: a different chip is refused |
| Baud rate | Speed after the connection at 115200. The ESP8266 programmer stays at 115200 (about 10 KB/s – a 1 MB firmware takes about 2 minutes); ESP32-based programmers go up to 921600 |
| Auto reset | RTS / CLK put the ESP into its download mode – off: by hand, see above |
| Verify | MD5 of every file after writing (the ESP8266 ROM has no MD5 command – there every block is checked by its checksum) |
| Run after | Restart the ESP when the job is done |
| Erase all first | Erase the whole flash before writing – also Wi-Fi settings, NVS and file system |
| Force | Write images built for another chip, or a bootloader at the wrong address (otherwise refused, like esptool) |

> [!NOTE]
> Plain images only: on a chip with flash encryption the app warns that the written firmware will not start, and with secure boot only signed images start. The ESP flash cannot be read back to a file.

## 14. Rescue a chip

**The chip was set to an external clock or a crystal that is missing:**

1. Connect the programmer's **XTAL** pin to the chip's **XTAL1** pin.
2. **Device › Rescue clock**: switch on *Clock output on the XTAL pin* (1, 2, 4 or 8 MHz).
3. Use a bit clock of at most ¼ of that clock (auto slow-down helps), then **Detect**.
4. Write working fuses (for example the factory preset), switch the rescue clock off and remove the wire.

> [!CAUTION]
> **RSTDISBL or DWEN programmed:** the chip no longer answers over ISP. Only a high-voltage (parallel or HVSP) programmer can reset these fuses.

## 15. Bit clock guide

The ISP bit clock must be lower than ¼ of the chip's clock. With **Auto slow-down** the programmer retries at ¼, 1/16 … of the selected clock if the chip does not answer.

| Chip clock | Bit clock | Typical case |
|---|---|---|
| 1 MHz | 125 kHz | New chip (internal 8 MHz ÷ 8) |
| 8 MHz | up to 1 MHz | Internal oscillator without ÷ 8, Pro Mini 3.3 V |
| 16 MHz | up to 2 MHz | Arduino Uno / Nano with crystal |
| 128 kHz | 32 kHz (4 kHz with CKDIV8) | Internal 128 kHz oscillator |

A full 32 KB write and verify takes about 3 s at 2 MHz and about 20 s at 125 kHz; a small sketch about 1 s.

## 16. Supported chips

AVR-Flash programs **80 AVR chips**, detected automatically by their signature:

| Family | Chips |
|---|---|
| **ATmega 28/32-pin** | ATmega8A, 48A / 48PA / 48PB, 88A / 88PA / 88PB, 168A / 168PA / 168PB, 328 / 328P / 328PB |
| **ATmega 40/44-pin** | ATmega16A, 32A, 162, 164A / 164PA, 324A / 324P / 324PA / 324PB, 644A / 644PA, 1284 / 1284P, 8515, 8535 |
| **ATmega 64/100-pin** | ATmega64A, 128A, 640, 1280, 1281, 2560, 2561 |
| **ATmega with LCD** | ATmega165PA, 169PA, 325P, 329P, 645P, 649P |
| **USB** | ATmega8U2, 16U2, 32U2, 16U4, 32U4, AT90USB82, AT90USB162, AT90USB646, AT90USB1286 |
| **CAN / motor control** | AT90CAN32, AT90CAN64, AT90CAN128, ATmega16M1, 32M1, 64M1, 32C1, 64C1 |
| **ATtiny** | ATtiny13A, 24 / 44 / 84, 25 / 45 / 85, 26, 43U, 48 / 88, 87 / 167, 261A / 461A / 861A, 441 / 841, 828, 1634, 2313A / 4313 |

- With *Auto-detect* you never select a chip by hand. A chip that is selected by hand but reports another signature is refused unless **Force -F** is on.
- Chips with the same signature are programmed the same way: ATmega8/16/32/64/128 use the A entries, ATmega48/88/168 the A and ATmega48P/88P/168P the PA entries, ATtiny13 = 13A, ATtiny2313 = 2313A, ATtiny24A/44A/84A = 24/44/84.
- ATmega64/128 and AT90CAN are programmed through PDI/PDO – see the note in [Connect a chip](#6-connect-a-chip).
- **Not supported:** TPI chips (ATtiny4/5/9/10/20/40) and UPDI chips (ATtiny 0/1/2-series, ATmega4809, AVR DA/DB).

**ESP chips:** ESP8266EX, ESP8285, ESP32, ESP32-S2, ESP32-S3, ESP32-C2 (ESP8684), ESP32-C3, ESP32-C5, ESP32-C6, ESP32-C61, ESP32-H2 and ESP32-P4 – see [Program ESP chips](#13-program-esp-chips).

## 17. Firmware update

The programmer comes with the firmware installed. If you get a firmware update file (`.bin`) for it, install it like this. Your files, WiFi and START button settings are kept.

### With the Flash Download Tool or esptool

1. Disconnect the target chip.
2. Connect the programmer to the PC with a USB data cable. Windows 10/11 normally installs the USB-serial driver by itself; otherwise install the CH340 or CP210x driver for the USB chip of your board.
3. Flash the file at address **0x0**, for example with the Espressif *Flash Download Tool* (ESP8266 mode, file at 0x0, your COM port) or with esptool:
   ```
   esptool.py --chip esp8266 --port COM5 write_flash 0x0 AVR-Flash_ESP8266_NodeMCU_0x0.bin
   ```
4. The LEDs flicker while the firmware is written – that is normal. Afterwards the app shows the new version under **Settings › System**.

> [!WARNING]
> Do not choose "erase all flash" in the tool – that would also delete your files and settings.

### With the Arduino IDE (from the source code)

Install the board package *esp8266 by ESP8266 Community 3.1.x*, open the sketch and select:

| Setting | Value |
|---|---|
| Board | NodeMCU 1.0 (ESP-12E Module) |
| Flash Size | 4MB (FS:2MB OTA:~1019KB) – not "Mapping defined by Hardware and Sketch" |
| CPU Frequency | 160 MHz |
| Erase Flash | Only Sketch (keeps files and settings) |
| Everything else | default |

## 18. Troubleshooting

| Problem | What to do |
|---|---|
| **The app does not find the programmer** | The PC / phone must be in the same WiFi. In the programmer's own WiFi the address is `192.168.4.1`. On Android stay connected even if it says "no internet". On Windows allow AVR-Flash in the firewall for private networks. You can always type the IP address shown by your router, or `avr-flash.local`. |
| **"AVR-Flash is in use"** | Another app is connected. Choose **Take over**. |
| **Target not responding** | Check the six wires, GND and the power of the chip. Use 125 kHz for a new chip and keep auto slow-down on. A chip whose fuses select a crystal needs it – or use the [rescue clock](#14-rescue-a-chip). ATmega64/128 and AT90CAN use the PDI/PDO pins. |
| **Unknown signature / signature mismatch** | Set MCU to *Auto-detect*. A signature of 000000 or FFFFFF means a wiring or clock problem. Use Force -F only if you are sure about the chip. |
| **Verification failed** | Lower the bit clock and check the power supply. Lock bits that are set block writing – do a chip erase first. |
| **Lock bits cannot be cleared** | Lock bits can only be cleared with a chip erase. |
| **SPIEN does not change** | By design: SPIEN cannot be changed over ISP and is kept programmed. |
| **The program runs 8× or 16× too slowly** | The chip still runs on its internal 1 MHz clock (CKDIV8). Write the fuses for your board (preset) and fit the crystal they select. |
| **The chip does not start after burning the Arduino bootloader** | The Uno fuses select a 16 MHz crystal: fit it with two 22 pF capacitors. |
| **Serial upload fails** | Check the baud rate (115200 or 57600), TX → RXD and RX → TXD, and that RTS is wired to RESET. Unplug the USB cable of an Arduino Uno. |
| **ESP: "No answer from the ESP's ROM bootloader"** | Check TX → RXD0, RX ← TXD0, GND and the power of the ESP; for Auto reset also RTS → EN and CLK → BOOT. Unplug the USB cable of a dev board. Or enter the download mode by hand (hold BOOT, tap RESET) and switch Auto reset off. |
| **ESP: "… is an image for the ESP32-S3, not for the ESP32"** | The file was built for another chip – select the right board in the Arduino IDE and export again. |
| **ESP: "… starts its bootloader from 0x…"** | The bootloader goes to 0x1000 on the ESP32 / S2, 0x2000 on the C5 / P4 and 0x0 on the others – use the layout *Bootloader + partitions + …* after **Detect**. |
| **ESP: verification failed or the connection breaks** | Choose a lower baud rate, use short wires and a stable supply. |
| **ESP: the new firmware does not start** | Write the complete layout (bootloader, partitions, boot_app0, application) or a merged image at 0x0; check the flash size the firmware was built for. |
| **Windows SmartScreen / Android Play Protect warning** | See [Install the app](#4-install-the-app). Compare the file with the [SHA-256 checksums](public/downloads/SHA256SUMS.txt). |

## 19. Specifications

| Item | Value |
|---|---|
| Programming interface | ISP (SPI), bit clock 1 kHz – 2 MHz with automatic slow-down |
| Serial bootloader mode | STK500v1 (Optiboot, ATmegaBOOT), 19 200 – 115 200 baud |
| Supported chips | 80 AVR microcontrollers (ATmega, ATtiny, AT90USB, AT90CAN); ESP8266 / ESP8285 and the ESP32 family (ESP32, -S2, -S3, -C2, -C3, -C5, -C6, -C61, -H2, -P4) |
| ESP programming | ROM serial bootloader: detect (chip, revision, MAC, flash size), write up to 8 .bin files, MD5 verify, erase; 115 200 baud (ESP8266 programmer), up to 921 600 baud (ESP32 programmers) |
| Operations | Flash and EEPROM write / verify / read, fuses, lock bits, chip erase, signature and calibration byte, burn bootloader, one-click "Program!" |
| File formats | Intel HEX (.hex, .eep), binary (.bin) |
| File library | 2 MB on the programmer |
| Rescue clock | 1, 2, 4 or 8 MHz on XTAL |
| Signal level | 3.3 V (5 V targets through a level shifter) |
| Power | USB-C, 5 V |
| Indicators & controls | Status LED (WiFi, busy), result LED (green / red), START button (bootloader burn or ESP write) |
| Wireless | WiFi 2.4 GHz – own network `AVR-Flash-XXXX` or your router; network search and `avr-flash.local` |
| Apps | Windows 10 / 11 (64-bit), Android 6.0+ |
| Speed | 32 KB write + verify in about 3 s at 2 MHz (about 20 s at 125 kHz) |

---

## Support

- **Online manual** (printable, Save as PDF): [avr-flash.vercel.app/manual](https://avr-flash.vercel.app/manual)
- **Report a problem:** [GitHub Issues](https://github.com/MannPatel116/Avr-Flash/issues)
- **This repository** also contains the product website (`public/`), which is deployed to Vercel.

<sub>The built-in Optiboot bootloader is licensed under the GNU GPL v2. AVR, ATmega and ATtiny are trademarks of Microchip Technology Inc.</sub>
