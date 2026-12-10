# The night earth (map-globe.js, the homepage map "Where to Find Us")

A drawn earth, all public domain, baked by `bake-night.py`: elevation and sea depth from NOAA's DEM global mosaic (`gis.ngdc.noaa.gov`, exportImage, F32), coast, lakes and state lines from Natural Earth 10 m, North Carolina and Minnesota from us-atlas (Census), city lights from NASA's VIIRS Black Marble (2016-01-01, NASA GIBS, `https://gibs.earthdata.nasa.gov/wms/epsg4326/best/wms.cgi`, WMS 1.1.1 GetMap, EPSG:4326), fetched 9 Dec 2026. No credit is legally required; none is shown on the page.

| file | box (lon, lat) | size |
|---|---|---|
| ground-near.webp | -112..-64, 22..54 | 3840 x 2560 |
| ground-far.webp | -170..-20, -20..85 | 3000 x 2100 |
| lights.webp | as ground-near | 3840 x 2560 |
| states.webp | as ground-near | 1920 x 1280 |
| still.webp | the earth rendered once from the four above; shown when WebGL is missing | 1430 x 820 |

Downloads for `bake-night.py`: `near.tif`, `far.tif` (the two boxes at those sizes), `ne_10m_land`, `ne_10m_lakes`, `ne_10m_admin_1_states_provinces_lines` (.geojson), `states.json` (us-atlas states-10m), `bm0.png` (-112,22,-88,54) and `bm1.png` (-88,22,-64,54), Black Marble, 1920 x 2560.

Positions: Charlotte's centre as in tools/map; the Minneapolis showroom from OpenStreetMap (tools/map/geo-v7.py).

10 Dec 2026: the night split became the only map. The flat map's data (`assets/map/*.json`, `mask.webp`, `relief.webp`, made by `tools/map/bake-v7.py`), the day/night globe of `?map=globe` (`america-night.webp`, `world-night.webp`, `bake.py`) and its two photographs were removed from v7; they are in git history before that date.
