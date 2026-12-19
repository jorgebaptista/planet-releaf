# Planet ReLeaf

Planet ReLeaf is a Portuguese-language prototype built for the TecStorm hackathon and kept as a finished portfolio piece. It explores how a company might choose a reforestation site in Portugal and track the impact of a drone planting mission.

[Try the live demo](https://planet-releaf.vercel.app)

## Run locally

Use Node.js 24 and npm. Run these commands from the repository root.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). The demo needs no account or API key. Map tiles require an internet connection.

## Take a tour

1. Choose **Simular uma missão** on the home page to open the [planting map](https://planet-releaf.vercel.app/dashboard/map).
2. Select **Alentejo** or **Serra da Estrela**. You can use the labels with a mouse, touch or keyboard.
3. Review the estimates and choose **Lançar missão simulada**. The drone flies to the selected area.
4. GreenCorp’s dashboard adds 250 trees, 4.2 tonnes of CO₂, 5 hectares and €1,250 to the sample totals. Open **Painel da empresa** from the home page to see the original figures.

The [public map](https://planet-releaf.vercel.app/map) also links to the simulation. Every zone uses the same sample figures. The prototype simulates the flight and dashboard updates in the browser. It saves no mission history and issues no carbon credits.

## Local checks

```sh
npm run lint
npm test
npm run build
npm run check:export
```

## Static hosting

The build writes the site to `out/`. Serve that directory at the root of a static host with directory indexes enabled. To preview it locally with Python 3, run the following command and open [localhost:3000](http://localhost:3000).

```sh
python -m http.server 3000 --bind 127.0.0.1 --directory out
```

Keep the Next.js preset on [Vercel](vercel.json) and leave its Output Directory setting unset. The builder reads the Next.js manifest from `.next/` and publishes the static files from `out/`. The browser runs the simulation, loads the bundled photos and requests map tiles from their providers. Changes to the optional public map key require a rebuild.

[Dependencies and map configuration](docs/DEPENDENCIES.md) · [Credits](docs/CREDITS.md) · [MIT license](LICENSE)
