import { readdirSync, readFileSync, writeFileSync, mkdirSync } from "fs";
import { createHash } from "crypto";
const dir = new URL("./apk-chunks/", import.meta.url);
const names = readdirSync(dir).filter(f => f.startsWith("ecua-map-1.0.4.b64.")).sort();
const parts = names.map(n => Buffer.from(readFileSync(new URL(n, dir), "utf8").replace(/\s/g, ""), "base64"));
const buf = Buffer.concat(parts);
const sha = createHash("sha256").update(buf).digest("hex");
if (sha !== "611accc499bb139ae260ba5f4a12b49524370533461f21f82e63cb25fe0a3b95") { console.error("SHA no coincide", sha); process.exit(1); }
mkdirSync(new URL("./public/", import.meta.url), { recursive: true });
writeFileSync(new URL("./public/ECUA-MAP-1.0.4.apk", import.meta.url), buf);
writeFileSync(new URL("./public/index.html", import.meta.url),
  "<!doctype html><meta charset=utf-8><title>ECUA MAP</title><a href=\"/ECUA-MAP-1.0.4.apk\">Descargar ECUA-MAP-1.0.4.apk</a>");
console.log("APK lista", buf.length, sha);
