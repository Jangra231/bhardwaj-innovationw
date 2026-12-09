# Product Pamphlets

One pamphlet PDF per Hardware Accessories product lives in this folder.
Each details page (`/products/<product-id>`) downloads
`/pamphlets/<product-id>.pdf`, wired up via the `pamphletUrl` field in
`lib/data/products.ts` and the "Download Pamphlet (PDF)" button in
`app/products/[id]/page.tsx`.

> **Current status:** every file below is a generated DEMO placeholder
> (headed "DEMO PAMPHLET") so the download button can be tested.
> Overwrite each one with the real pamphlet before go-live.
> Regenerate the demos any time with:
> `node scripts/generate-demo-pamphlets.mjs`

## How to change the PDF for a particular page

**Easiest — overwrite the file (no code change):** replace the file with
the same name in this folder. Example: to change the pamphlet on
`/products/ais140-gps-hardware`, overwrite `ais140-gps-hardware.pdf` here.

**Alternative — different filename:** put your PDF in this folder, then
edit that product's `pamphletUrl` line in `lib/data/products.ts` (it sits
directly under the product's `id:` line):

```ts
id: "ais140-gps-hardware",
pamphletUrl: "/pamphlets/ais140-gps-hardware.pdf",   // <-- change this
```

To hide the download button for a product, delete its `pamphletUrl` line.

## Page → file → code line

| Details page | File in this folder | `products.ts` line |
| --- | --- | --- |
| /products/basic-magnetic-gps | basic-magnetic-gps.pdf | 6 |
| /products/ais140-gps-hardware | ais140-gps-hardware.pdf | 61 |
| /products/video-telematics-solutions | video-telematics-solutions.pdf | 114 |
| /products/personal-pet-wallet-tracker | personal-pet-wallet-tracker.pdf | 171 |
| /products/fatigue-sensor-solutions | fatigue-sensor-solutions.pdf | 226 |
| /products/gps-dash-camera | gps-dash-camera.pdf | 279 |
| /products/gps-digital-lock-valuable-transport | gps-digital-lock-valuable-transport.pdf | 333 |
| /products/iot-hardware-ev-vehicles-batteries | iot-hardware-ev-vehicles-batteries.pdf | 387 |
| /products/cctv-dash-cams-security-surveillance | cctv-dash-cams-security-surveillance.pdf | 440 |
| /products/cable-wire-security-seal-logistics | cable-wire-security-seal-logistics.pdf | 493 |
| /products/container-seal-logistics-transportation | container-seal-logistics-transportation.pdf | 546 |
| /products/smart-id-cards | smart-id-cards.pdf | 601 |
| /products/pet-tracking-gps | pet-tracking-gps.pdf | 639 |

