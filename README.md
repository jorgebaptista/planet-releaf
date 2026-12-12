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

1. Compare the tree packages on the home page and explore Portugal on the [public map](http://localhost:3000/map).
2. Return home, choose **Login de Empresas** and continue to GreenCorp’s dashboard. The demo skips authentication, so you can leave your own credentials out.
3. Choose **Escolher Área para Reflorestar**, select a zone and review its estimated cost and impact.
4. Choose **Lançar Missão de Reflorestação** to watch the drone animation. When you return to the dashboard, the counters add 250 trees and 4.2 tonnes of CO₂.

Every zone uses the same sample figures. The prototype simulates the flight and dashboard updates in the browser. It saves no mission history and issues no carbon credits.

## Local checks

```sh
npm run lint
npm test
npm run build
```

[Dependencies and map configuration](docs/DEPENDENCIES.md) · [Credits](docs/CREDITS.md) · [MIT license](LICENSE)
