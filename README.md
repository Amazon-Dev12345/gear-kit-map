# Gear Kit Map

Turn a photo of a packed kit into a numbered return sheet. A volunteer can check the picture and count pieces without knowing the name of every adapter.

**[Windows x64 ZIP](https://github.com/Amazon-Dev12345/gear-kit-map/releases/latest/download/gear-kit-map-windows-x64.zip)** · **[Single HTML download](https://github.com/Amazon-Dev12345/gear-kit-map/releases/latest/download/gear-kit-map.html)**

Extract the whole ZIP and start `gear-kit-map.exe`. The unsigned Windows app uses the Microsoft Edge WebView2 Runtime. You can also open the HTML file directly in a modern browser, including on macOS and Linux.

![App preview with example data](docs/preview.png)

## Try it

Open **index.html** in a modern browser. Keep **app.js** and **style.css** beside it. Everything runs locally, including the illustrated example. There are no accounts, network requests or installation steps.

1. Open **Check returns** in the field camera example. Click each pin except the battery and card reader. Enter 1 for the battery. The count shows 6 of 8 returned.
2. Select **Print sheet** for a record with current counts. Switch back to **Edit map** before printing for a blank checklist. Choose your browser's PDF destination to share it digitally.
3. Choose **New photo** or drop a JPEG, PNG or WebP onto the map. This starts an empty list. Click the kit name to edit it.
4. Click the image to add a pin, name the part and enter its quantity. Drag a pin to reposition it. Keyboard users can choose **Add part**, then tab to a numbered pin and move it with the arrow keys. Removing a part renumbers the remaining pins and rows.
5. Choose **Save kit** to download an editable JSON file including the picture and current counts. **Open kit** reloads this file. Keep a template copy with the counts reset for reuse.

## Limits and privacy

Work is held in memory until you download a kit. Changing the photo starts a new kit. The JSON file embeds a JPEG copy resized to at most 2,800 pixels on the longest edge, with transparency flattened to white. Treat this file as you would the original image. Files must be under 32 MiB. Each kit supports a single picture and up to 500 pins with 1–999 pieces per part. Crowded pins can overlap, especially on a small screen. Check print preview and use a larger sheet for dense kits.

## Tests

Run `node --test` with a current Node.js version. Tests cover the project format, count arithmetic and positioning. No packages are required.

## Rebuild the downloads

Run `node --test` and `node build.mjs` with a current Node.js installation. The latter creates a standalone HTML file in a clean checkout. On Windows x64, run `.\windows\build.ps1` from PowerShell with the .NET Framework 4 compiler installed. The script downloads the pinned WebView2 SDK, checks its digest, and packages the desktop app in `dist/`.

[MIT license](LICENSE)
