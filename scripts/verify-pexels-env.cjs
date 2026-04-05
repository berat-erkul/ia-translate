/**
 * Next.js ile aynı kurallarda .env.local yükler; anahtar değerini yazdırmaz.
 * Kullanım: npm run verify:env
 */
const path = require("path");
const { loadEnvConfig } = require("@next/env");

const projectDir = path.join(__dirname, "..");
loadEnvConfig(projectDir);

const k = process.env.PEXELS_API_KEY?.trim();
if (k) {
  console.log(
    "PEXELS_API_KEY: OK (diske yüklenmiş, uzunluk " + k.length + " karakter)",
  );
  process.exit(0);
}

console.error(
  [
    "PEXELS_API_KEY: YOK veya boş.",
    "",
    "Çoğu zaman sebep: .env.local Cursor’da açık ama Cmd+S ile kaydedilmemiş.",
    "Kontrol:  ls -la .env.local  → boyut 0 B olmamalı.",
    "",
    "Satır örneği:  PEXELS_API_KEY=pexels_anahtarın",
    "(= işaretinin yanında boşluk yok; tırnak gerekmez)",
  ].join("\n"),
);
process.exit(1);
