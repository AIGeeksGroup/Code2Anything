# Code2Anything: Agent Harness and World Model Co-Evolution

---

## Table of Contents

- [Overview](#overview)
- [Taxonomy](#taxonomy)
- [Comprehensive Method Comparison](#comprehensive-method-comparison)
- [Methods by Category](#methods-by-category)
  - [Programmatic Dynamics and Planning](#programmatic-dynamics-and-planning)
  - [Persistent and Generative Worlds](#persistent-and-generative-worlds)
  - [Code-Based GUI World Models](#code-based-gui-world-models)
  - [Executable 3D and 4D World Construction](#executable-3d-and-4d-world-construction)
  - [Playable Worlds and Game Generation](#playable-worlds-and-game-generation)
  - [World Action Models with Code](#world-action-models-with-code)
  - [Agent Interfaces and Reusable Skills](#agent-interfaces-and-reusable-skills)
- [Datasets](#datasets)
- [Benchmarks](#benchmarks)
- [Related Surveys](#related-surveys)
- [Citation](#citation)
- [Contributing](#contributing)

---

## Overview

Code provides an explicit interface for representing how a world is structured, how it changes, and how an agent can interact with it. This literature includes learning transition programs from experience, constructing executable environments, maintaining persistent state alongside visual generation, and coupling world prediction to programmatic action.

Representative starting points include [Code2Worlds](https://arxiv.org/abs/2602.11757), [Code2Worlds-2](https://arxiv.org/abs/2610.17651), [Code2Games](https://arxiv.org/abs/2610.05033), [Code World Model](https://arxiv.org/abs/2608.25927), [Agentic World Action Models](https://arxiv.org/abs/2610.30136), and the [4DCodeBench](https://arxiv.org/abs/2610.03715) benchmark. The collection follows their connections to earlier methods, neighboring formulations, agent mechanisms, data, and evaluation.

| Research area | Role of code | Main questions |
|---|---|---|
| World modeling | Transition rules, belief states, mechanisms, and persistent state | What changes after an action, and what can be predicted or planned? |
| World construction | Asset, scene, simulation, and game programs | How can observations or instructions become runnable environments? |
| World-action integration | Programmatic plans and reusable control routines | How does prediction guide action and skill execution? |
| Agent mechanisms | Tool actions, policies, repairs, rewards, and skill memory | How are world-interacting programs executed, improved, and reused? |

A learned dynamics model, a constructed simulator, and a robot policy serve different purposes; their roles are identified in the categories and comparison table. Agent-interface and skill papers provide background for world interaction.

---

## Taxonomy

```text
Code2Anything
├── Programmatic Dynamics and Planning
│   ├── Transition and reward program synthesis
│   ├── Stochastic and compositional dynamics
│   └── Belief states, physical mechanisms, and planning
├── Persistent and Generative Worlds
│   ├── Executable world state and rules
│   └── State-conditioned rendering and video generation
├── Code-Based GUI World Models
│   └── Action-conditioned prediction through renderable code
├── Executable 3D and 4D World Construction
│   ├── Procedural assets and scenes
│   ├── Inverse graphics and scene editing
│   └── Dynamics and simulator-ready environments
├── Playable Worlds and Game Generation
├── World Action Models with Code
└── Agent Interfaces and Reusable Skills
    └── Code actions, policy programs, repair, and skill reuse
```

---

## Comprehensive Method Comparison

Each method has one primary category. Years refer to the first arXiv submission. Feedback descriptions distinguish generation, execution, and training where reported.

41 methods and foundations, covering 2022–2026.

| Method | Year | Category | Code / state representation | Runtime | Feedback / workflow | Sources |
|---|---|---|---|---|---|---|
| [Kepler](#paper-2610.00834) | 2026 | Dynamics / planning | Executable game hypotheses | ARC-AGI-3; executable game hypotheses | Retrospective transition and conditional prediction checks | [Paper](https://arxiv.org/abs/2610.00834) |
| [EMPIRIC](#paper-2609.35047) | 2026 | Dynamics / planning | Code for missing physical mechanisms | Physics engine extended by synthesized code | Experiments, Bayesian inference, and failed predictions | [Paper](https://arxiv.org/abs/2609.35047) |
| [Code as Worlds](#paper-2608.27549) | 2026 | Dynamics / planning | Physical composition, dynamics, and appearance | Executable physical simulations | Propose, execute, render, verify, and refine | [Paper](https://arxiv.org/abs/2608.27549) |
| [Tycho](#paper-2607.28287) | 2026 | Dynamics / planning | Executable game hypotheses | ARC-AGI-3; executable game hypotheses | Interaction history, verification, repair, or bypass | [Paper](https://arxiv.org/abs/2607.28287) |
| [PatchWorld](#paper-2605.30880) | 2026 | Dynamics / planning | Python belief-state models | Python belief-state programs; text environments | Offline trajectory counterexamples and local repair | [Paper](https://arxiv.org/abs/2605.30880) |
| [OneLife](#paper-2510.12088) | 2025 | Dynamics / planning | Probabilistic program laws | Probabilistic programs; Crafter-OO | Limited unguided exploration and law inference | [Paper](https://arxiv.org/abs/2510.12088) |
| [PoE-World](#paper-2505.10819) | 2025 | Dynamics / planning | Products of programmatic dynamics experts | Programmatic models for Atari planning | Sparse observations and model-based planning | [Paper](https://arxiv.org/abs/2505.10819) |
| [TheoryCoder](#paper-2503.20124) | 2025 | Dynamics / planning | Python dynamics grounded in hierarchical abstractions | Python transition model and bilevel planner | Observation-based synthesis and bilevel planning | [Paper](https://arxiv.org/abs/2503.20124) |
| [GIF-MCTS](#paper-2405.15383) | 2024 | Dynamics / planning | Python environment models | Python world models and RL environments | Generate-improve-fix tree search with trajectory feedback | [Paper](https://arxiv.org/abs/2405.15383) |
| [WorldCoder](#paper-2402.12275) | 2024 | Dynamics / planning | Python transition and reward models | Python world models | Observed transitions and optimistic planning constraints | [Paper](https://arxiv.org/abs/2402.12275) |
| [Mallea](#paper-2610.21283) | 2026 | Persistent worlds | Object structures, properties, and behavior rules | World program and generative renderer | Runtime intervention and object-linked appearance memory | [Paper](https://arxiv.org/abs/2610.21283) |
| [AgentGarten](#paper-2610.12374) | 2026 | Persistent worlds | Program-defined simulator/game state | Simulator/game backends and neural renderer | Interactive practice and inherited playbooks | [Paper](https://arxiv.org/abs/2610.12374) |
| [CoDeR](#paper-2609.26458) | 2026 | Persistent worlds | World rules and dynamics | Executable world and video renderer | Coordinated world construction and visual realization | [Paper](https://arxiv.org/abs/2609.26458) |
| [Programmable World Model](#paper-2609.10540) | 2026 | Persistent worlds | Entity states and transition rules | Lightweight world engine and video renderer | Engine updates and state-conditioned video generation | [Paper](https://arxiv.org/abs/2609.10540) |
| [CWM](#paper-2608.25927) | 2026 | Persistent worlds | Persistent world-state evolution | World program and MiniMax-H3 renderer | Programmed state updates and proxy-conditioned rendering | [Paper](https://arxiv.org/abs/2608.25927) · [Code](https://github.com/buaacyw/code-world-model) |
| [AppDeltaWorld](#paper-2608.05891) | 2026 | GUI world models | Transition-grounded updates to executable GUI HTML | HTML generation and browser rendering | Transition-constrained reference retrieval; rendered world-model rollouts for policy training | [Paper](https://arxiv.org/abs/2608.05891) |
| [Code2World (GUI)](#paper-2602.09856) | 2026 | GUI world models | Action-conditioned next-screen HTML | Browser rendering of generated HTML | Visual revision during corpus construction; render-aware reinforcement learning | [Paper](https://arxiv.org/abs/2602.09856) · [Code](https://github.com/AMAP-ML/Code2World) · [Project](https://amap-ml.github.io/Code2World/) |
| [Code2Worlds-2](#paper-2610.17651) | 2026 | World construction | Simulator-ready scenes and executable dynamics | MuJoCo; MJCF scene representation | Compile-simulate-critique-refine loop | [Paper](https://arxiv.org/abs/2610.17651) · [Code](https://github.com/AIGeeksGroup/Code2Worlds-2) |
| [VETR](#paper-2610.13098) | 2026 | World construction | Refined graphics-editing programs | Blender graphics-editing programs | Captured writes/state, preservation checks, and visual review | [Paper](https://arxiv.org/abs/2610.13098) |
| [USDCraft](#paper-2610.11322) | 2026 | World construction | Articulated USD asset programs | USD assets loaded into Isaac Sim | Geometric rechecking, visual feedback, and physical guidance | [Paper](https://arxiv.org/abs/2610.11322) |
| [EnvDreamer](#paper-2610.04301) | 2026 | World construction | Interactive environments and task programs | Unreal Engine 5 | Environment generation and validation | [Paper](https://arxiv.org/abs/2610.04301) |
| [Real2Gym](#paper-2609.37089) | 2026 | World construction | Simulation gyms and manipulation-stage programs | Simulation gyms and robot execution interface | Physics validation and execution-derived experience | [Paper](https://arxiv.org/abs/2609.37089) |
| [RCWM](#paper-2609.11499) | 2026 | World construction | Recursive scene programs | Scene-program rendering | Nested render-compare-edit loops | [Paper](https://arxiv.org/abs/2609.11499) |
| [Code2Worlds](#paper-2602.11757) | 2026 | World construction | 4D scene and simulation code | Blender / Infinigen | PostProcess Agent and VLM-Motion Critic | [Paper](https://arxiv.org/abs/2602.11757) · [Code](https://github.com/AIGeeksGroup/Code2Worlds) |
| [SceneSmith](#paper-2602.09153) | 2026 | World construction | Scene, asset, and physical-property construction | Scene/asset pipeline and physics validation | Designer-critic-orchestrator workflow | [Paper](https://arxiv.org/abs/2602.09153) |
| [VIGA](#paper-2601.11109) | 2026 | World construction | Editable graphics and document programs | Graphics and document rendering | Code-render-inspect loop and multimodal memory | [Paper](https://arxiv.org/abs/2601.11109) |
| [BlenderAlchemy](#paper-2404.17672) | 2024 | World construction | Blender scene-editing programs | Blender | Visual candidate generation and state evaluation | [Paper](https://arxiv.org/abs/2404.17672) · [Code](https://github.com/ianhuang0630/BlenderAlchemyOfficial) |
| [SceneCraft](#paper-2403.01248) | 2024 | World construction | Scene graphs and Blender scripts | Blender | Render inspection and reusable library learning | [Paper](https://arxiv.org/abs/2403.01248) |
| [3D-GPT](#paper-2310.12945) | 2023 | World construction | Procedural modeling and scene parameters | Blender and procedural generation tools | Task dispatch, conceptualization, and modeling agents | [Paper](https://arxiv.org/abs/2310.12945) |
| [Code2Games](#paper-2610.05033) | 2026 | Playable worlds | Scene-gameplay representations and engine logic | Blender worlds and Unreal Engine 5 | Compilation diagnostics, runtime feedback, and playtests | [Paper](https://arxiv.org/abs/2610.05033) · [Code](https://github.com/AIGeeksGroup/Code2Games) |
| [GameDirector](#paper-2609.25652) | 2026 | Playable worlds | Explicit gameplay state and predefined rules | Gameplay rule engine and video renderer | Visual event interpretation and rule-based state updates | [Paper](https://arxiv.org/abs/2609.25652) |
| [DreamGarden](#paper-2410.01791) | 2024 | Playable worlds | Game-environment development plans and code | Unreal Engine | Hierarchical planning, specialist modules, and designer feedback | [Paper](https://arxiv.org/abs/2410.01791) |
| [AW-0](#paper-2610.30136) | 2026 | World action models | Code-slice plans coupled to predicted video and robot actions | Mixture-of-transformers; optional perception/control primitive execution | Joint code-video-action generation; optional hybrid execution; no online learning | [Paper](https://arxiv.org/abs/2610.30136) · [Code](https://github.com/ZhuoyangLiu2005/agentic-wam) · [Project](https://agentic-wam.github.io/) |
| [RACaP](#paper-2609.29394) | 2026 | Agent mechanisms (background) | Reusable policy APIs and execution harness | Robot APIs and manipulation environments | API evolution; deployment-time ReAct and visual feedback | [Paper](https://arxiv.org/abs/2609.29394) |
| [ASPIRE](#paper-2607.00272) | 2026 | Agent mechanisms (background) | Robot control programs and reusable skills | Robot and simulation execution engine | Multimodal execution traces, repair, and search | [Paper](https://arxiv.org/abs/2607.00272) · [Code](https://github.com/NVlabs/ASPIRE) |
| [CodeAct](#paper-2402.01030) | 2024 | Agent mechanisms (background) | Executable tool-use actions | Python interpreter | Interpreter observations and multi-turn revision | [Paper](https://arxiv.org/abs/2402.01030) · [Code](https://github.com/xingyaoww/code-act) |
| [Eureka](#paper-2310.12931) | 2023 | Agent mechanisms (background) | Reward functions for policy learning | Reinforcement-learning training environments | Evolutionary reward-code search using RL outcomes | [Paper](https://arxiv.org/abs/2310.12931) |
| [GameGPT](#paper-2310.08067) | 2023 | Agent mechanisms (background) | Game-development plans and generated code | Game-code generation workflow | Role-based planning and implementation | [Paper](https://arxiv.org/abs/2310.08067) |
| [Voyager](#paper-2305.16291) | 2023 | Agent mechanisms (background) | Executable Minecraft skills | Minecraft | Environment feedback, errors, and self-verification | [Paper](https://arxiv.org/abs/2305.16291) · [Code](https://github.com/MineDojo/Voyager) |
| [ProgPrompt](#paper-2209.11302) | 2022 | Agent mechanisms (background) | Program-structured robot task plans | VirtualHome and physical robot tasks | Situated action/object specifications; prompt constraints | [Paper](https://arxiv.org/abs/2209.11302) |
| [Code as Policies](#paper-2209.07753) | 2022 | Agent mechanisms (background) | Robot policy programs | Python and robot perception/control APIs | Perception-driven control; hierarchical code generation | [Paper](https://arxiv.org/abs/2209.07753) |

---

## Methods by Category

<a id="programmatic-dynamics-and-planning"></a>

### Programmatic Dynamics and Planning

Learning executable transition, reward, belief-state, or physical-mechanism programs from experience, and using them for prediction and planning.

<a id="paper-2610.00834"></a>

- **Kepler** — Kepler: Auditable World Models for ARC-AGI-3 (2026). [Paper](https://arxiv.org/abs/2610.00834)

<a id="paper-2609.35047"></a>

- **EMPIRIC** — EMPIRIC: Experiment-Driven Learning of Residual World Models for Robot Planning (2026). [Paper](https://arxiv.org/abs/2609.35047)

<a id="paper-2608.27549"></a>

- **Code as Worlds** — Code as Worlds: Agentic Discovery of Executable World Representations for Physical Reasoning (2026). [Paper](https://arxiv.org/abs/2608.27549)

<a id="paper-2607.28287"></a>

- **Tycho** — Tycho: Active Abstraction with Programmatic World Models for ARC-AGI-3 (2026). [Paper](https://arxiv.org/abs/2607.28287)

<a id="paper-2605.30880"></a>

- **PatchWorld** — PatchWorld: Gradient-Free Optimization of Executable World Models for Agent Environments (2026). [Paper](https://arxiv.org/abs/2605.30880)

<a id="paper-2510.12088"></a>

- **OneLife** — One Life to Learn: Inferring Symbolic World Models for Stochastic Environments from Unguided Exploration (2025). [Paper](https://arxiv.org/abs/2510.12088)

<a id="paper-2505.10819"></a>

- **PoE-World** — PoE-World: Compositional World Modeling with Products of Programmatic Experts (2025). [Paper](https://arxiv.org/abs/2505.10819)

<a id="paper-2503.20124"></a>

- **TheoryCoder** — Synthesizing world models for bilevel planning (2025). [Paper](https://arxiv.org/abs/2503.20124)

<a id="paper-2405.15383"></a>

- **GIF-MCTS** — Generating Code World Models with Large Language Models Guided by Monte Carlo Tree Search (2024). [Paper](https://arxiv.org/abs/2405.15383)

<a id="paper-2402.12275"></a>

- **WorldCoder** — WorldCoder, a Model-Based LLM Agent: Building World Models by Writing Code and Interacting with the Environment (2024). [Paper](https://arxiv.org/abs/2402.12275)

<a id="persistent-and-generative-worlds"></a>

### Persistent and Generative Worlds

Maintaining executable world state and rules while producing visual observations through rendering or video generation.

<a id="paper-2610.21283"></a>

- **Mallea** — Mallea: Building, Steering, and Memorizing Worlds with Coding Agent (2026). [Paper](https://arxiv.org/abs/2610.21283)

<a id="paper-2610.12374"></a>

- **AgentGarten** — AgentGarten: Code Worlds for Evolving Agents (2026). [Paper](https://arxiv.org/abs/2610.12374)

<a id="paper-2609.26458"></a>

- **CoDeR** — Code Plans, Diffusion Renders: Open-Ended Generative World Modeling (2026). [Paper](https://arxiv.org/abs/2609.26458)

<a id="paper-2609.10540"></a>

- **Programmable World Model** — Programmable World Model (2026). [Paper](https://arxiv.org/abs/2609.10540)

<a id="paper-2608.25927"></a>

- **CWM** — Code World Model: Coding Agent as World Brain (2026). [Paper](https://arxiv.org/abs/2608.25927) · [Code](https://github.com/buaacyw/code-world-model)

<a id="code-based-gui-world-models"></a>

### Code-Based GUI World Models

Predicting action-conditioned interface transitions through renderable code. These are virtual-environment world models.

<a id="paper-2608.05891"></a>

- **AppDeltaWorld** — AppDeltaWorld: Transition-Grounded Delta Code World Model for Mobile GUI Agents (2026). [Paper](https://arxiv.org/abs/2608.05891)

<a id="paper-2602.09856"></a>

- **Code2World (GUI)** — Code2World: A GUI World Model via Renderable Code Generation (2026). [Paper](https://arxiv.org/abs/2602.09856) · [Code](https://github.com/AMAP-ML/Code2World) · [Project](https://amap-ml.github.io/Code2World/)

<a id="executable-3d-and-4d-world-construction"></a>

### Executable 3D and 4D World Construction

Programmatic assets, inverse graphics, scene editing, dynamic-world construction, and simulator-ready environments.

<a id="paper-2610.17651"></a>

- **Code2Worlds-2** — Code2Worlds-2: Physically Plausible Agent Harness for Embodied World Simulation (2026). [Paper](https://arxiv.org/abs/2610.17651) · [Code](https://github.com/AIGeeksGroup/Code2Worlds-2)

<a id="paper-2610.13098"></a>

- **VETR** — VETR: Execution-Grounded Self-Improving Agent for Symbolic Graphics Reasoning (2026). [Paper](https://arxiv.org/abs/2610.13098)

<a id="paper-2610.11322"></a>

- **USDCraft** — USDCraft: Geometrically Grounded Programmatic Modeling of Articulated 3D Assets for Simulation (2026). [Paper](https://arxiv.org/abs/2610.11322)

<a id="paper-2610.04301"></a>

- **EnvDreamer** — EnvDreamer: Large-Scale Multimodal-to-Environment Generation for Embodied AI (2026). [Paper](https://arxiv.org/abs/2610.04301)

<a id="paper-2609.37089"></a>

- **Real2Gym** — Real2Gym: Building Gyms from Videos, Bringing Skills to Robots (2026). [Paper](https://arxiv.org/abs/2609.37089)

<a id="paper-2609.11499"></a>

- **RCWM** — Recursive Code World Models: Building Complex Worlds through Recursive Scene Programs (2026). [Paper](https://arxiv.org/abs/2609.11499)

<a id="paper-2602.11757"></a>

- **Code2Worlds** — Code2Worlds: Empowering Coding LLMs for 4D World Generation (2026). [Paper](https://arxiv.org/abs/2602.11757) · [Code](https://github.com/AIGeeksGroup/Code2Worlds)

<a id="paper-2602.09153"></a>

- **SceneSmith** — SceneSmith: Agentic Generation of Simulation-Ready Indoor Scenes (2026). [Paper](https://arxiv.org/abs/2602.09153)

<a id="paper-2601.11109"></a>

- **VIGA** — Vision-as-Inverse-Graphics Agent via Interleaved Multimodal Reasoning (2026). [Paper](https://arxiv.org/abs/2601.11109)

<a id="paper-2404.17672"></a>

- **BlenderAlchemy** — BlenderAlchemy: Editing 3D Graphics with Vision-Language Models (2024). [Paper](https://arxiv.org/abs/2404.17672) · [Code](https://github.com/ianhuang0630/BlenderAlchemyOfficial)

<a id="paper-2403.01248"></a>

- **SceneCraft** — SceneCraft: An LLM Agent for Synthesizing 3D Scene as Blender Code (2024). [Paper](https://arxiv.org/abs/2403.01248)

<a id="paper-2310.12945"></a>

- **3D-GPT** — 3D-GPT: Procedural 3D Modeling with Large Language Models (2023). [Paper](https://arxiv.org/abs/2310.12945)

<a id="playable-worlds-and-game-generation"></a>

### Playable Worlds and Game Generation

Constructing runnable environments with gameplay state, rules, interactions, and engine integration.

<a id="paper-2610.05033"></a>

- **Code2Games** — Code2Games: Enabling Coding Agents for Gaming World Generation (2026). [Paper](https://arxiv.org/abs/2610.05033) · [Code](https://github.com/AIGeeksGroup/Code2Games)

<a id="paper-2609.25652"></a>

- **GameDirector** — GameDirector: Decoupling Gameplay Logic from Rendering for Player-Configurable Game World Models (2026). [Paper](https://arxiv.org/abs/2609.25652)

<a id="paper-2410.01791"></a>

- **DreamGarden** — DreamGarden: A Designer Assistant for Growing Games from a Single Prompt (2024). [Paper](https://arxiv.org/abs/2410.01791)

<a id="world-action-models-with-code"></a>

### World Action Models with Code

Coupling code-based planning or reusable programs with predicted observations and robot actions.

<a id="paper-2610.30136"></a>

- **AW-0** —  Agentic World Action Models (2026). [Paper](https://arxiv.org/abs/2610.30136) · [Code](https://github.com/ZhuoyangLiu2005/agentic-wam) · [Project](https://agentic-wam.github.io/)

<a id="agent-interfaces-and-reusable-skills"></a>

### Agent Interfaces and Reusable Skills

Background on code actions, policy programs, repair, rewards, skill reuse, and orchestration that supports world interaction.

<a id="paper-2609.29394"></a>

- **RACaP** — RACaP: Agentic Reasoning, Acting, and Coding as Policies for Evolvable Robot Learning (2026). [Paper](https://arxiv.org/abs/2609.29394)

<a id="paper-2607.00272"></a>

- **ASPIRE** — ASPIRE: Agentic /Skills Discovery for Robotics (2026). [Paper](https://arxiv.org/abs/2607.00272) · [Code](https://github.com/NVlabs/ASPIRE)

<a id="paper-2402.01030"></a>

- **CodeAct** — Executable Code Actions Elicit Better LLM Agents (2024). [Paper](https://arxiv.org/abs/2402.01030) · [Code](https://github.com/xingyaoww/code-act)

<a id="paper-2310.12931"></a>

- **Eureka** — Eureka: Human-Level Reward Design via Coding Large Language Models (2023). [Paper](https://arxiv.org/abs/2310.12931)

<a id="paper-2310.08067"></a>

- **GameGPT** — GameGPT: Multi-agent Collaborative Framework for Game Development (2023). [Paper](https://arxiv.org/abs/2310.08067)

<a id="paper-2305.16291"></a>

- **Voyager** — Voyager: An Open-Ended Embodied Agent with Large Language Models (2023). [Paper](https://arxiv.org/abs/2305.16291) · [Code](https://github.com/MineDojo/Voyager)

<a id="paper-2209.11302"></a>

- **ProgPrompt** — ProgPrompt: Generating Situated Robot Task Plans using Large Language Models (2022). [Paper](https://arxiv.org/abs/2209.11302)

<a id="paper-2209.07753"></a>

- **Code as Policies** — Code as Policies: Language Model Programs for Embodied Control (2022). [Paper](https://arxiv.org/abs/2209.07753)

---

## Datasets

Data and asset collections for programmatic world modeling, construction, simulation, reconstruction, and agent interaction. A corpus may also supply the cases for a benchmark.

| Dataset | Type | Contents | Primary usage | Sources |
|---|---|---|---|---|
| 4DCodeBench data | Dynamic-scene reference corpus | Real videos and synthetic scenes with time-varying geometry | Video-to-program dynamic-world reconstruction | [Paper](https://arxiv.org/abs/2610.03715) · [Real data](https://huggingface.co/datasets/4DCodeBench/Dataset-Real-World) · [Synthetic data](https://huggingface.co/datasets/4DCodeBench/Dataset-Synthetic) |
| Code4D | Reference/evaluation corpus | Prompts and dynamic Blender scenes | Text-to-4D world construction | [Paper](https://arxiv.org/abs/2602.11757) · [Resource](https://huggingface.co/datasets/AIGeeksGroup/Code4D) |
| EnvDreamer-20k | Environment corpus | Validated scenes, task programs, and trajectories | Embodied training and environment generation | [Paper](https://arxiv.org/abs/2610.04301) |
| GameCode4D | Reference/evaluation corpus | Game prompts and available Blender gameplay worlds | Scene-gameplay generation | [Paper](https://arxiv.org/abs/2610.05033) · [Resource](https://huggingface.co/datasets/AIGeeksGroup/GameCode4D) |
| Objaverse | 3D assets | Annotated object models | Asset retrieval and scene composition | [Paper](https://arxiv.org/abs/2212.08051) · [Resource](https://objaverse.allenai.org/) |
| Objaverse-XL | 3D assets | Objects aggregated from diverse sources | Broader asset coverage for generation | [Paper](https://arxiv.org/abs/2307.05663) · [Resource](https://huggingface.co/datasets/allenai/objaverse-xl) |
| PartNet-Mobility | Articulated assets | Part-level mobility and simulatable objects | Articulation and interactive-scene construction | [Paper](https://arxiv.org/abs/2003.08515) · [Resource](https://huggingface.co/datasets/sapien-sim/PartNetMobility) |
| SimCode4D | Reference/evaluation corpus | Case index, authoring scenes, and links to runtime worlds | Embodied simulation development and evaluation | [Paper](https://arxiv.org/abs/2610.17651) · [Resource](https://huggingface.co/datasets/AIGeeksGroup/SimCode4D) |
| CodeActInstruct | Training trajectories | Multi-turn code actions and observations | Training executable-action agents | [Paper](https://arxiv.org/abs/2402.01030) · [Resource](https://huggingface.co/datasets/xingyaoww/code-act) |

---

## Benchmarks

Tasks and evaluation protocols for world programs, reconstruction, simulation, gameplay, rendering fidelity, and related agent capabilities. Action and software-development benchmarks are identified as background evaluations.

| Benchmark | Year | Task | Evaluation focus | Scope | Sources |
|---|---|---|---|---|---|
| 4DCodeBench | 2026 | Reconstruct video as executable geometry and dynamics | Perceptual fidelity; 2D dynamics; 2.5D geometry; 3D geometry and dynamics on synthetic scenes | 4D reconstruction | [Paper](https://arxiv.org/abs/2610.03715) · [Project](https://4dcodebench.com/) · [Code](https://github.com/4DCodeBench/4DCodeBench) |
| BlenderBench | 2026 | Visual-to-code reconstruction and editing | Reconstruction and editing accuracy | Graphics editing | [Paper](https://arxiv.org/abs/2601.11109) |
| BlenderGym | 2025 | Code-based scene reconstruction/editing | Fixed start-goal scene comparisons | Graphics editing | [Paper](https://arxiv.org/abs/2504.01786) |
| Code4D | 2026 | Generate dynamic worlds from text | Scene quality and dynamic fidelity | 4D construction | [Paper](https://arxiv.org/abs/2602.11757) · [Resource](https://huggingface.co/datasets/AIGeeksGroup/Code4D) |
| CombatStateBench | 2026 | Gameplay state and generated observations | Entity count and state consistency | Programmable worlds | [Paper](https://arxiv.org/abs/2609.10540) |
| CWMB | 2024 | Program synthesis and planning | Dynamics/program correctness and planning utility | World models | [Paper](https://arxiv.org/abs/2405.15383) |
| GameCode4D | 2026 | World and gameplay construction | Visual quality, interaction, artifacts, and playability | Games | [Paper](https://arxiv.org/abs/2610.05033) · [Resource](https://huggingface.co/datasets/AIGeeksGroup/GameCode4D) |
| IGMBench (World Editing) | 2026 | Interventions on existing executable games | Execution, requested behavior, preservation, and visual checks | World/game editing | [Paper](https://arxiv.org/abs/2610.02331) |
| PROWBench | 2026 | Visual realization of program-specified events | Logic-render alignment and interaction success | Code-to-video worlds | [Paper](https://arxiv.org/abs/2610.02205) |
| SimCode4D | 2026 | Generate executable, interactable scenes | State-based task predicates and physical diagnostics | Embodied simulation | [Paper](https://arxiv.org/abs/2610.17651) · [Resource](https://github.com/AIGeeksGroup/Code2Worlds-2/tree/main/benchmark/simcode4d_unified) |
| Text2World | 2025 | Text-to-PDDL generation | Execution-based symbolic-model criteria | World models | [Paper](https://arxiv.org/abs/2502.13092) |
| Video2World | 2026 | Embodied video-to-simulation reconstruction | Geometric fidelity, dynamic fidelity, and functional correctness | World construction | [Paper](https://arxiv.org/abs/2610.04432) |
| WorldCoder-Bench | 2026 | Interactive 3D program synthesis | Runtime state and transition contracts | World construction | [Paper](https://arxiv.org/abs/2606.01869) |
| WorldSolver | 2026 | Numerical solver generation | Execution, visual fidelity, and physical plausibility | Physical simulation | [Paper](https://arxiv.org/abs/2610.08720) |
| GameDevBench | 2026 | Multimodal source/asset development tasks | Task completion and visual-feedback comparisons | Background: Game development | [Paper](https://arxiv.org/abs/2602.11103) |
| LIBERO | 2023 | Lifelong robot manipulation | Task success and knowledge transfer | Background: Action/skills | [Paper](https://arxiv.org/abs/2306.03310) |
| LIBERO-PRO | 2025 | Perturbed robot manipulation | Generalization under object, state, instruction, and environment changes | Background: Action/skills | [Paper](https://arxiv.org/abs/2510.03827) |

Published results should be read with their task split, model, execution/retry budget, evaluator, and resource version. Appearance, physical validity, behavior, and planning utility measure different properties.

---

## Related Surveys

Surveys covering world models, scene generation, and adjacent code-agent or multimodal-code research.

| Survey | Year | Scope |
|---|---|---|
| [World Model for Robot Learning: A Comprehensive Survey](https://arxiv.org/abs/2605.00080) | 2026 | How predictive world models support robot policy learning, planning, simulation, and evaluation. |
| [Geometry-Consistent Video World Models: A Survey](https://papers.ssrn.com/sol3/papers.cfm?abstract_id=7420018) · [Project](https://github.com/AIGeeksGroup/Awesome-GC-VWM) | 2026 | Geometric consistency, spatial memory, persistent state, and capability-specific evaluation in video world models. |
| [Code as Agent Harness](https://arxiv.org/abs/2605.18747) | 2026 | Code as an agent interface for reasoning, acting and environments; planning, memory, feedback control and multi-agent coordination. |
| [Beyond NL2Code: A Structured Survey of Multimodal Code Intelligence](https://arxiv.org/abs/2606.15932) | 2026 | Multimodal code intelligence across interfaces, visualization, graphics, and agentic frameworks. |
| [3D Scene Generation: A Survey](https://arxiv.org/abs/2505.05474) | 2025 | Procedural, neural, image-based, and video-based approaches to scene generation. |

---

## Citation

Please cite the original papers when using their methods, datasets, or benchmarks. Publication links are provided in the lists above.

---

## Contributing

Suggestions are welcome. Include the paper title, primary source, official code or project link when available, proposed category, and a short explanation of its connection to code-centered world modeling.

Cite the original publications when using their methods, datasets, or evaluation protocols.



