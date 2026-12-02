# ChoiceAtlas

**An Interactive, Privacy-Preserving Consumer Science, Economics & Decision Intelligence Workbench**

<p align="left">
  <a href="https://github.com/aminezghi/choice-atlas/actions/workflows/qa-gate.yml"><img src="https://img.shields.io/github/actions/workflow/status/aminezghi/choice-atlas/qa-gate.yml?branch=main&style=for-the-badge&logo=githubactions&label=CI%20QA" alt="CI Status" /></a>
  <a href="https://aminezghi.github.io/choice-atlas/"><img src="https://img.shields.io/badge/Live_Workbench-GitHub_Pages-8a1253?style=for-the-badge" alt="Live Workbench" /></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/Code_License-MIT-2d3643?style=for-the-badge" alt="MIT Code License" /></a>
  <a href="docs/USER_GUIDE.md"><img src="https://img.shields.io/badge/Interactive_Labs-36_Theories_+_13_Tasks-18795b?style=for-the-badge" alt="36 Theories + 13 Tasks" /></a>
  <a href="https://react.dev/"><img src="https://img.shields.io/badge/React_19-TypeScript-0284c7?style=for-the-badge&logo=react&logoColor=white" alt="React 19 + TypeScript" /></a>
  <a href="https://nodejs.org/"><img src="https://img.shields.io/badge/Node.js-%E2%89%A518-339933?style=for-the-badge&logo=node.js" alt="Node.js >= 18" /></a>
</p>

> *"Connecting computational consumer trend mapping, agri-food labeling and choice experiments, motivational psychology, heuristics and nudges, and intertemporal game theory inside an interactive, 100% client-side learning laboratory."*

- **Current Release:** `v1.0.0` (36 Theory Labs · 13 Playable Risk & Decision Tasks · 7 Interdisciplinary Tracks · 100-Agent Scenario Simulator · Dark Patterns X-Ray)
- **Live Workbench:** [https://aminezghi.github.io/choice-atlas/](https://aminezghi.github.io/choice-atlas/)
- **Repository:** [`https://github.com/aminezghi/choice-atlas`](https://github.com/aminezghi/choice-atlas)

---

## Table of Contents
1. [Overview & Target Audiences](#1-overview--target-audiences)
2. [The 7 Interdisciplinary Tracks (34 Interactive Labs)](#2-the-7-interdisciplinary-tracks-34-interactive-labs)
3. [Core Studio Workbenches](#3-core-studio-workbenches)
4. [Architecture & Tech Stack](#4-architecture--tech-stack)
5. [Quick Start & Local Development](#5-quick-start--local-development)
6. [Scientific Scope & Pedagogical Caveats](#6-scientific-scope--pedagogical-caveats)
7. [Licensing](#7-licensing)
8. [Citation](#8-citation)
9. [Documentation Directory](#9-documentation-directory)

---

## 1. Overview & Target Audiences

**ChoiceAtlas** is an open-source interactive learning and modeling workbench designed for **students, researchers, policy analysts, and product designers** studying how humans actually make food, health, financial, and digital choices.

Traditional textbooks isolate psychology, microeconomics, nutrition science, and UX design into separate silos with static equations. ChoiceAtlas unifies these domains by:

1. **Running 100% client-side in the browser:** Zero external server calls or tracking. All mathematical models, SVG charts, trial logs, and 100-agent simulations run locally with progress saved in `localStorage`.
2. **Bridging Theory with Quantitative Mechanics:** Every module pairs neoclassical vs. behavioral assumptions alongside a live parametric SVG simulator where dragging variables updates curves and decision thresholds instantaneously.
3. **Connecting Macro Food-System Transitions with Micro Psychology:** Track 1 integrates Big Data digital trace triangulation, Nutri-Score/Eco-Score Front-of-Pack Labeling, Food Neophobia, Discrete Choice Willingness-to-Pay (`WTP`), and PDO/PGI origin valuation directly alongside foundational behavioral science.
4. **High-Craft Editorial Readability:** Built with dual semantic themes (**Warm Atelier Paper** Light Mode and **Carbon Studio** Dark Mode), editorial serif typography, and accessible controls.

---

## 2. The 7 Interdisciplinary Tracks (36 Interactive Labs)

| Track | Scientific Discipline | Core Theories & Frameworks Included | Labs |
| :--- | :--- | :--- | :---: |
| **1. Sustainable Diets & Big Data Trends** | Agri-Food & Consumer Science | Big Data Diet Trend Mapping, Nutri-Score & Eco-Score FoPL, Food Neophobia & Novel Proteins, Canteen Digital Nudging, Choice Experiments & WTP, PDO/PGI Origin & Knowledge | **6** |
| **2. Intention, Motivation & Needs** | Behavioral Psychology | Planned Behavior (TPB), Self-Determination (SDT), Maslow's Hierarchy, Expectancy-Value (Vroom), Regulatory Focus | **5** |
| **3. Persuasion, Attitude & Conditioning** | Consumer Psychology | Cognitive Dissonance, Elaboration Likelihood (ELM), Social Cognitive Theory, Operant Conditioning, Cialdini's Influence | **5** |
| **4. Habit Loops & Market Diffusion** | Behavioral Design | Diffusion of Innovations & Crossing the Chasm, Transtheoretical Stages of Change, Fogg Behavior Model (`B = MAP`) | **3** |
| **5. Risk, Value & Mental Accounting** | Behavioral Economics | Prospect Theory & Loss Aversion, Mental Accounting & Sunk Cost, Framing Effects, Endowment & IKEA Effect, Peak-End Rule | **5** |
| **6. Heuristics & Choice Architecture** | Decision Science | Dual-Process System 1 vs. 2, Decoy Effect, Anchoring & Adjustment, Choice Overload, Nudge Theory & Defaults, Zero-Price Effect | **6** |
| **7. Intertemporal & Social Game Theory** | Neuro & Experimental Econ | Hyperbolic Discounting (`β-δ`), Construal Level Distance (CLT), Scarcity Bandwidth Tax, Ultimatum & Public Goods, Risk Elicitation Paradigms, Somatic Markers & IGT/BELT | **6** |

---

## 3. Core Studio Workbenches

1. **Theory Encyclopedia (`36` Labs × `4` Modes Each):**
   - *Interactive Model Sandbox:* Real-time parametric SVG curves, structural equation graphs, Logit choice bars, and threshold charts.
   - *Behavioral Trial Lab:* Multi-step replication trials comparing your choices against neoclassical and empirical benchmarks.
   - *Real-World Case:* Applied market, retail, and public-policy case studies with interactive A/B dilemmas and ethics lenses.
   - *Mastery Check:* Graded conceptual checks with scientific explanations and progress badges.
2. **Experimental Task Lab (`Task Lab (13)` Playable Paradigms + Taxonomy Matrix):**
   - Interactive hands-on simulators for **BART**, **Automatic BART**, **BART-Y**, **Loss-Framed BART**, **Known-Probability BART**, **BELT**, **BRET (10×10 grid)**, **Iowa Gambling Task (IGT)**, **Cambridge Gambling Task (CGT)**, **Columbia Card Task (CCT Hot vs. Cold)**, **Devil's Task**, **Game of Dice Task (GDT)**, and **Delay Discounting Task (DDT)**, alongside a full **Compare All 13 Paradigms** taxonomy table.
3. **Build Your Lab (`CustomScenarioBuilder`):**
   - Select from mission presets (including **Sustainable & Healthy Diet Transition**, **Youth Micro-Savings**, **Green Transit**, and **SaaS Subscription Pricing**), wire together up to **10 behavioral & labeling mechanisms**, vary audience skepticism and cognitive load, and simulate a live **100-agent consumer cohort** (`Loyal`, `Short-Term Churn`, `Reactance Backlash`, and Ethical Alignment).
3. **Dark Patterns X-Ray (`DarkPatternsInspector`):**
   - Toggle an **X-Ray overlay** over a simulated e-commerce checkout funnel to expose manufactured scarcity, asymmetric decoys, pre-checked defaults, drip pricing, and exit-intent confirmshaming alongside ethical redesign alternatives.
4. **Research & Study Lab Passport:**
   - Synthesizes completed trials and mastery checks across all 7 tracks and exports a structured **Markdown report** (`ChoiceAtlas_Lab_Passport.md`).

---

## 4. Architecture & Tech Stack

- **Frontend Framework:** React 19 + TypeScript (strict compilation via `tsc`)
- **Build & Tooling:** Vite 8 + Tailwind CSS 3 (CSS custom token semantic theme engine)
- **Motion & Icons:** Framer Motion + Lucide React + Canvas Confetti
- **Project Layout:**
  - `src/data/tracks/` — Modular curriculum datasets across the 7 interdisciplinary tracks
  - `src/components/TheoryTabs/` — Universal SVG `SandboxTab`, `ExperimentTab`, `CaseStudyTab`, and `QuizTab`
  - `src/components/CustomScenarioBuilder.tsx` — Multi-mechanism 100-agent scenario workbench
  - `src/components/DarkPatternsInspector.tsx` — Interactive checkout X-Ray deconstructor
  - `.github/workflows/` — Automated TypeScript + Vite QA gate and GitHub Pages deployment pipeline

---

## 5. Quick Start & Local Development

**Prerequisites:** Node.js `>= 18` and `npm`.

```bash
# 1. Clone the repository
git clone https://github.com/aminezghi/choice-atlas.git
cd choice-atlas

# 2. Install dependencies
npm ci

# 3. Run the development server (HMR on http://localhost:5173)
npm run dev

# 4. Run strict TypeScript check & production build
npm run typecheck
npm run build

# 5. Preview the production bundle locally
npm run preview
```

---

## 6. Scientific Scope & Pedagogical Caveats

1. **Stylized Pedagogical Simulators:** The interactive sandboxes and 100-agent scenario workbench implement stylized parametric approximations of classic models (e.g., Prospect Theory `λ/α`, Quasi-Hyperbolic `β-δ`, Random Utility Logit `−β_k/β_p`, TPB structural weights) designed for conceptual intuition rather than out-of-sample econometric forecasting.
2. **Big Data & Scanner Indicators:** The 12-month digital trace vs. retail scanner simulator illustrates attitude–behavior gap mechanics; real empirical nowcasting requires calibrated household panel and search APIs.
3. **No Clinical or Individual Prescription:** Dietary, labeling, and canteen modules model population-level choice architecture and consumer trends—not medical or nutritional diagnoses.

---

## 7. Licensing

- **Software Source Code:** Licensed under the [MIT License](LICENSE) (`Copyright (c) 2026 Amine Zouaghi`).
- **Documentation & Specifications:** Licensed under Creative Commons Attribution 4.0 International ([CC-BY-4.0](https://creativecommons.org/licenses/by/4.0/)).

---

## 8. Citation

If you use **ChoiceAtlas** in teaching, workshops, or research prototyping, please cite it using [`CITATION.cff`](CITATION.cff):

### BibTeX
```bibtex
@software{zouaghi2026choiceatlas,
  author       = {Zouaghi, Amine},
  title        = {{ChoiceAtlas: Interactive Consumer Science, Economics \& Decision Intelligence Workbench}},
  month        = dec,
  year         = 2026,
  publisher    = {GitHub},
  version      = {v1.0.0},
  url          = {https://github.com/aminezghi/choice-atlas}
}
```

### APA Style
> Zouaghi, A. (2026). *ChoiceAtlas: Interactive Consumer Science, Economics & Decision Intelligence Workbench* (Version 1.0.0) [Computer software]. GitHub. https://github.com/aminezghi/choice-atlas

---

## 9. Documentation Directory

| Document | Scope |
| :--- | :--- |
| [`docs/SCIENTIFIC_METHODOLOGY.md`](docs/SCIENTIFIC_METHODOLOGY.md) | Formal mathematical specifications across all 7 interdisciplinary tracks. |
| [`docs/USER_GUIDE.md`](docs/USER_GUIDE.md) | Walkthrough of the 34 labs, Build Your Lab simulator, Dark Patterns X-Ray, and Passport export. |
| [`docs/LIMITATIONS_AND_RESPONSIBLE_USE.md`](docs/LIMITATIONS_AND_RESPONSIBLE_USE.md) | Methodological caveats, ethical choice architecture boundaries, and simulation scope. |
| [`docs/CHANGELOG.md`](docs/CHANGELOG.md) | Release notes for `v1.0.0`. |
