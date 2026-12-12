# Dependencies and map configuration

The Next.js app uses React Leaflet for maps and Recharts for dashboard charts. See [package.json](../package.json) for scripts and direct dependencies and [package-lock.json](../package-lock.json) for the versions installed by `npm ci`.

## Map layers

OpenStreetMap supplies the base tiles. The browser requests them directly, so the maps need a network connection.

The public map at `/map` can also request tree cover loss tiles from Global Forest Watch. To enable the optional layer, set `NEXT_PUBLIC_GFW_API_KEY` in `.env.local` before starting the development server or building the app. The key is visible in browser requests. Use only a key intended for public use.

The dashboard’s planting zones and impact estimates are sample data independent of the map layers.
