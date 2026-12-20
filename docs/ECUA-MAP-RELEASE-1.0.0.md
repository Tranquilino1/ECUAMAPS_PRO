# ECUA MAP 1.0.0 — Paquete release

Estado: rama `release/ecua-map-1.0.0`, PR #1 en borrador. NO fusionar a main hasta que Aris pruebe el APK en su Galaxy A14.

## Hecho
- [x] Nombre visible ECUA MAP, fuera Debug/(SIN RED) en app_name y textos en/es.
- [x] Logo oficial (pin bandera GE sobre azul oscuro, reconstruido fiel desde captura del APK) como vector en icono adaptativo, splash y acerca de; color base azul noche.
- [x] versionName 1.0.0 / versionCode 100.
- [x] DATA_LICENSE.txt restaurado; atribuciones Organic Maps/OpenStreetMap.
- [x] URLs de submódulos restauradas a organicmaps/* (el rebrand las rompió: ecuamaps/* no existe).
- [x] Clave de firma release nueva generada y guardada fuera del repo por el mantenedor.

## Bloqueo de compilación (verificado 2026-12-20)
- Ningún archivo del repo tiene bit ejecutable (0 de 13.483 blobs en 100755): configure.sh y gradlew son 100644, por eso Actions falla con exit 126 en Configure y todos los builds históricos fallaron.
- La API de escritura disponible no restaura modos ni permite crear workflows (403).
- Salida: restaurar bit ejecutable con git local (git update-index --chmod=+x) o aprobar compilación local.

## Clustering marcadores
- No hay clustering en el motor; los pines bookmark no pasan por declutter. Clustering real exige subsistema nuevo (geometría por tile). Alternativa segura documentada: declutter vía OverlayTree + minZoom en capa densa de Malabo, para una iteración posterior con prueba visual.
