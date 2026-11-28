# Supply Chain Optimization

**Model disruptions. Compare recovery strategies. Visualize resilient supply networks.**

[![CI](https://github.com/omkhalane/Supply-chain-optimization/actions/workflows/ci.yml/badge.svg)](https://github.com/omkhalane/Supply-chain-optimization/actions/workflows/ci.yml)
[![Pages](https://github.com/omkhalane/Supply-chain-optimization/actions/workflows/pages.yml/badge.svg)](https://github.com/omkhalane/Supply-chain-optimization/actions/workflows/pages.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

[**Open the web dashboard**](https://omkhalane.github.io/Supply-chain-optimization/) · [Architecture](ARCHITECTURE.md) · [Setup](SETUP.md) · [Usage](USAGE.md)

![Supply chain dashboard](assets/image.png)

## Overview

A C++ graph-based simulation engine paired with a React and D3 visualization dashboard. The project models suppliers, factories, warehouses and markets as a directed network, simulates a facility failure, identifies downstream disruption and compares alternative recovery routes.

The hosted dashboard uses a precomputed simulation of the repository's default scenario (25 nodes, 34 roads). No account, API key or installation is needed once Pages is enabled. To change inputs or run a different scenario, use the local engine.

## Features

- Interactive network visualization with zoom, pan and facility/road details.
- Downstream disruption analysis using breadth-first search (BFS).
- Inventory-loss reports grouped by unit.
- Four recovery strategies with cost, delivery time and bottleneck-capacity metrics.
- Sample scenarios, including cyclic, disconnected and larger networks.
- Automated frontend build and static deployment through GitHub Actions.

## Recovery strategies

| Strategy | Objective |
| --- | --- |
| Most Optimal | Balance cost, time and capacity using a composite score. |
| Max Supply | Maximize bottleneck route capacity. |
| Min Cost | Minimize transportation cost (INR). |
| Min Time | Minimize travel time including delays. |
| Run All | Generate each of the four plans in one engine run. |

## Architecture

```mermaid
flowchart LR
  A["Scenario JSON"] --> B["C++ simulation engine"]
  B --> C["Inventory loss JSON"]
  B --> D["Recovery plans JSON"]
  A --> E["React + D3 dashboard"]
  C --> E
  D --> E
  E --> F["GitHub Pages / local browser"]
```

The integration is file-based, not a live API. The Pages workflow compiles the native engine, runs all four strategies, checks the resulting JSON and packages only the required data and frontend assets. The browser switches between generated plans without running C++.

## Quick start

Requirements: Linux/macOS or a compatible shell, GCC/g++ with C++11 support, Node.js 22 and npm.

```bash
git clone https://github.com/omkhalane/Supply-chain-optimization.git
cd Supply-chain-optimization
bash run.sh
```

Select **5 (Run All)** in the engine prompt to compare every strategy. The script opens the Vite development server when routes are available.

To run another scenario:

```bash
bash use_case.sh --list
bash use_case.sh case_simple_linear.json
```

### Build the web dashboard manually

From the repository root:

```bash
mkdir -p Backend/suggestions Backend/testdata
(cd Backend/src && g++ -std=c++11 main.cpp -o engine && printf '5\n' | ./engine)
cd Frontend
npm ci
npm run lint
npm run build
npm run preview
```

The built site is in `Frontend/dist/`. If an input has no recovery route, some strategy files may not be generated.

## Project structure

```text
Backend/src/          Graph, BFS, pathfinding, metrics and output engine
Backend/helper/       Bundled JSON library
Backend/suggestions/  Generated recovery plans
Backend/testdata/     Generated inventory-loss reports
Frontend/src/         React, TypeScript and D3 dashboard
input_data/           Default scenario, template and test cases
.github/workflows/    CI and GitHub Pages deployment
assets/               Project screenshot
```

## GitHub Pages

In repository **Settings → Pages → Build and deployment**, select **GitHub Actions** as the source. Run the **Deploy GitHub Pages** workflow from the Actions tab if needed. Pushes to `main` trigger subsequent deployments.

The hosted version is a scenario snapshot, not a live logistics service or an arbitrary-input solver. Modify `input_data/input.json` and rerun the engine to generate different results. The frontend uses relative asset URLs so it can be served from a repository subpath.

## Documentation and contributing

See [architecture](ARCHITECTURE.md), [setup](SETUP.md), [usage](USAGE.md), [scenario catalog](input_data/case_catalog.md) and [contributing guidelines](CONTRIBUTING.md).

## License

Released under the [MIT License](LICENSE).
