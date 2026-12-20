# ECUA MAP 1.0.0 — Paquete release

Estado: rama `release/ecua-map-1.0.0`, sin publicar ni firmar.

## Identidad oficial
- Nombre visible: **ECUA MAP** (tienda: ECUA MAP — Mapas sin conexión). Fuera «Debug» y «(SIN RED)».
- Logo oficial único: el del APK instalado (pin con bandera de Guinea Ecuatorial sobre azul oscuro), en icono, splash, acerca de, web, QR y documentos. No inventar logo nuevo ni recolorearlo.
- Paleta: azul noche del logo, verde bandera como acento, blanco y grises suaves.

## Licencias (cumplimiento obligatorio)
- `DATA_LICENSE.txt` restaurado a su texto original de Organic Maps.
- Código Apache 2.0: mantener `LICENSE`, `NOTICE` y atribuciones.
- Datos © OpenStreetMap contributors (ODbL), atribución visible en mapa y Acerca de.
- White-label de datos .mwm: requiere permiso escrito de Organic Maps o generar .mwm propios desde OSM.

## Pendiente antes de firmar/publicar
- [ ] Logo oficial en alta resolución aplicado a todas las densidades/adaptativo/splash (sustituir logo verde de Organic Maps del repo).
- [ ] Nombre release sin Debug en build.gradle/strings y versionName 1.0.0 / versionCode 100.
- [ ] Clustering de marcadores y textos en español revisados; no prometer Fang/Bubi sin verificar.
- [ ] Capa pública de lugares aprobada (sin lugares personales).
- [ ] Firma release propia fuera del repo, AAB + APK, prueba real en Galaxy A14 sin red.
- [ ] Ficha Play Store: privacidad, seguridad de datos y capturas con logo oficial, tras aprobación.
