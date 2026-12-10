# The night globe (map-globe.js, ?map=globe and ?map=night)

All imagery is NASA, public domain, fetched 9 Dec 2026 from NASA GIBS (`https://gibs.earthdata.nasa.gov/wms/epsg4326/best/wms.cgi`, WMS 1.1.1 GetMap, EPSG:4326). No credit is legally required; none is shown on the page.

| file | source layer | box (lon, lat) | size |
|---|---|---|---|
| america-night.webp | VIIRS_Black_Marble (2016-01-01) for the lights, BlueMarble_ShadedRelief_Bathymetry for coast and relief | -128..-60, 8..58 | 4080 x 3000, 60 px a degree |
| world-night.webp | the same two | the whole earth | 2048 x 1024 |
| still.webp | the globe rendered once from the two above; shown when WebGL is missing | | 1430 x 820 |

Downloads for `bake.py`: `na.png` (-128,8,-94,58) and `nb.png` (-94,8,-60,58), Black Marble, 2040 x 3000; `ba.jpg`, `bb.jpg`, the same boxes, Blue Marble; `nw.png`, `w.jpg`, the whole earth, 2048 x 1024.

Photographs, crops of files already in the project: `charlotte.webp` (assets/social/mclaren-reception.jpg), `minneapolis.webp` (assets/img/twin-cities-performance-ferrari.jpg); ?map=globe only.

Positions: Charlotte's centre as in tools/map; the Minneapolis showroom from OpenStreetMap (tools/map/geo-v7.py).

## ?map=night (bake-night.py)

A drawn earth, all public domain: elevation and sea depth from NOAA's DEM global mosaic (`gis.ngdc.noaa.gov`, exportImage, F32), coast, lakes and state lines from Natural Earth 10 m, North Carolina and Minnesota from us-atlas (Census), city lights from VIIRS Black Marble as above.

| file | box (lon, lat) | size |
|---|---|---|
| ground-near.webp | -112..-64, 22..54 | 3840 x 2560 |
| ground-far.webp | -170..-20, -20..85 | 3000 x 2100 |
| lights.webp | as ground-near | 3840 x 2560 |
| states.webp | as ground-near | 1920 x 1280 |

Downloads: `near.tif`, `far.tif` (the two boxes at those sizes), `ne_10m_land`, `ne_10m_lakes`, `ne_10m_admin_1_states_provinces_lines` (.geojson), `states.json` (us-atlas states-10m), `bm0.png` (-112,22,-88,54) and `bm1.png` (-88,22,-64,54), Black Marble, 1920 x 2560. `still.webp` is rendered from this earth.
