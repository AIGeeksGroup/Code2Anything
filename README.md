# Code2Anything: Agent Harness and World Model Co-Evolution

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

**Collection: 42 unique papers — 32 verified conference/journal publications and 10 preprints.** Sources shared by methods, datasets, and benchmarks are counted once.

Code provides an explicit interface for representing how a world is structured, how it changes, and how an agent can interact with it. This literature includes constructing symbolic action models, learning transition programs from experience, constructing executable environments, maintaining persistent state alongside visual generation, and coupling world prediction to programmatic action.

Representative starting points include [Code2Worlds](https://proceedings.mlr.press/v306/zhang26gk.html), [Code2Worlds-2](https://arxiv.org/abs/2610.17651), [Code2Games](https://arxiv.org/abs/2610.05033), [Code World Model](https://arxiv.org/abs/2608.25927), [Agentic World Action Models](https://arxiv.org/abs/2610.30136), and the [4DCodeBench](https://arxiv.org/abs/2610.03715) benchmark. The collection follows their connections to earlier methods, neighboring formulations, agent mechanisms, data, and evaluation.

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
│   ├── Symbolic action models and transition program synthesis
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

Each method has one primary category. Years refer to the cited conference or journal version when verified, and otherwise to the first preprint release. Feedback descriptions distinguish generation, execution, and training where reported.

32 methods and foundations, covering 2023–2026.

| Method | Year | Venue | Category | Code / state representation | Runtime | Feedback / workflow | Sources |
|---|---|---|---|---|---|---|---|
| [OneLife](#paper-2510.12088) | 2026 | ICLR | Dynamics / planning | Probabilistic program laws | Probabilistic programs; Crafter-OO | Limited unguided exploration and law inference | [Paper](https://proceedings.iclr.cc/paper_files/paper/2026/hash/a24d08f2eecc6c96f4a0ad37a74ddeca-Abstract-Conference.html) |
| [PoE-World](#paper-2505.10819) | 2025 | NeurIPS | Dynamics / planning | Products of programmatic dynamics experts | Programmatic models for Atari planning | Sparse observations and model-based planning | [Paper](https://proceedings.nips.cc/paper_files/paper/2025/hash/262dd62fd1bbb30d6a6b4d578f5e65ff-Abstract-Conference.html) |
| [PSALM](#paper-2025.naacl-long.440) | 2025 | NAACL | Dynamics / planning | PDDL action semantics and beliefs over preconditions/effects | Symbolic planning and environment plan execution | State changes and execution errors update action-semantics memory; repeat planning and execution | [Paper](https://aclanthology.org/2025.naacl-long.440/) |
| [TheoryCoder](#paper-2503.20124) | 2025 | TMLR | Dynamics / planning | Python dynamics grounded in hierarchical abstractions | Python transition model and bilevel planner | Observation-based synthesis and bilevel planning | [Paper](https://openreview.net/forum?id=m9V4JHLJrD) |
| [GIF-MCTS](#paper-2405.15383) | 2024 | NeurIPS | Dynamics / planning | Python environment models | Python world models and RL environments | Generate-improve-fix tree search with trajectory feedback | [Paper](https://proceedings.neurips.cc/paper_files/paper/2024/hash/6f479ea488e0908ac8b1b37b27fd134c-Abstract.html) |
| [WorldCoder](#paper-2402.12275) | 2024 | NeurIPS | Dynamics / planning | Python transition and reward models | Python world models | Observed transitions and optimistic planning constraints | [Paper](https://proceedings.neurips.cc/paper_files/paper/2024/hash/820c61a0cd419163ccbd2c33b268816e-Abstract-Conference.html) |
| [LLM-DM](#paper-2305.14909) | 2023 | NeurIPS | Dynamics / planning | PDDL domain models with action preconditions and effects | PDDL validators and external symbolic planners, including Fast Downward | Validator and human corrections revise the domain model before planning | [Paper](https://papers.neurips.cc/paper_files/paper/2023/hash/f9f54762cbb4fe4dbffdd4f792c31221-Abstract-Conference.html) · [Code](https://github.com/GuanSuns/LLMs-Domain-Models) · [Project](https://guansuns.github.io/pages/llm-dm/) |
| [CoDeR](#paper-2609.26458) | 2026 | arXiv preprint | Persistent worlds | World rules and dynamics | Executable world and video renderer | Coordinated world construction and visual realization | [Paper](https://arxiv.org/abs/2609.26458) |
| [Programmable World Model](#paper-2609.10540) | 2026 | arXiv preprint | Persistent worlds | Entity states and transition rules | Lightweight world engine and video renderer | Engine updates and state-conditioned video generation | [Paper](https://arxiv.org/abs/2609.10540) |
| [CWM](#paper-2608.25927) | 2026 | arXiv preprint | Persistent worlds | Persistent world-state evolution | World program and MiniMax-H3 renderer | Programmed state updates and proxy-conditioned rendering | [Paper](https://arxiv.org/abs/2608.25927) · [Code](https://github.com/buaacyw/code-world-model) |
| [Code2World (GUI)](#paper-2602.09856) | 2026 | arXiv preprint | GUI world models | Action-conditioned next-screen HTML | Browser rendering of generated HTML | Visual revision during corpus construction; render-aware reinforcement learning | [Paper](https://arxiv.org/abs/2602.09856) · [Code](https://github.com/AMAP-ML/Code2World) · [Project](https://amap-ml.github.io/Code2World/) |
| [Code2Worlds-2](#paper-2610.17651) | 2026 | arXiv preprint | World construction | Simulator-ready scenes and executable dynamics | MuJoCo; MJCF scene representation | Compile-simulate-critique-refine loop | [Paper](https://arxiv.org/abs/2610.17651) · [Code](https://github.com/AIGeeksGroup/Code2Worlds-2) |
| [Code2Worlds](#paper-2602.11757) | 2026 | ICML | World construction | 4D scene and simulation code | Blender / Infinigen | PostProcess Agent and VLM-Motion Critic | [Paper](https://proceedings.mlr.press/v306/zhang26gk.html) · [Code](https://github.com/AIGeeksGroup/Code2Worlds) |
| [SceneSmith](#paper-2602.09153) | 2026 | ICML | World construction | Scene, asset, and physical-property construction | Scene/asset pipeline and physics validation | Designer-critic-orchestrator workflow | [Paper](https://proceedings.mlr.press/v306/pfaff26a.html) |
| [VIGA](#paper-2601.11109) | 2026 | ECCV | World construction | Editable graphics and document programs | Graphics and document rendering | Code-render-inspect loop and multimodal memory | [Paper](https://eccv.ecva.net/virtual/2026/poster/3599) |
| [SceneMotifCoder](#paper-2408.02211) | 2025 | 3DV | World construction | Python-based DSL programs and reusable spatial meta-programs | Program execution, mesh retrieval, and geometry-aware arrangement optimization | Execution and arrangement-preservation checks refine learned programs; retrieve and instantiate them for new descriptions | [Paper](https://doi.org/10.1109/3DV66043.2025.00022) · [Code](https://github.com/3dlg-hcvc/smc) · [Project](https://3dlg-hcvc.github.io/smc/) |
| [RoboGen](#paper-2311.01455) | 2024 | ICML | World construction | Simulation scene configurations, task decompositions, and reward programs | Genesis simulation with RL, motion planning, or trajectory optimization | Propose tasks and scenes, generate training supervision, then learn skills through simulation | [Paper](https://proceedings.mlr.press/v235/wang24cc.html) · [Code](https://github.com/Genesis-Embodied-AI/RoboGen) · [Project](https://robogen-ai.github.io/) |
| [Holodeck](#paper-2312.09067) | 2024 | CVPR | World construction | Structured scene specifications and spatial placement constraints | AI2-THOR environment construction and constraint-based layout optimization | LLM proposes scene and placement constraints; optimizer resolves layouts; no autonomous render-code repair claimed | [Paper](https://openaccess.thecvf.com/content/CVPR2024/html/Yang_Holodeck_Language_Guided_Generation_of_3D_Embodied_AI_Environments_CVPR_2024_paper.html) |
| [Infinigen Indoors](#paper-Raistrick_Infinigen_Indoors_Photorealistic_Indoor_Scenes_using_Procedural_Generation_CVPR_2024_paper.html) | 2024 | CVPR | World construction | Procedural indoor assets and a Python-API scene-constraint DSL | Blender plus a simulated-annealing layout solver; export to real-time simulators | Authored constraints guide layout optimization; no LLM agent or generated-code repair claimed | [Paper](https://openaccess.thecvf.com/content/CVPR2024/html/Raistrick_Infinigen_Indoors_Photorealistic_Indoor_Scenes_using_Procedural_Generation_CVPR_2024_paper.html) · [Project](https://infinigen.cs.princeton.edu/) |
| [BlenderAlchemy](#paper-2404.17672) | 2024 | ECCV | World construction | Blender scene-editing programs | Blender | Visual candidate generation and state evaluation | [Paper](https://www.ecva.net/papers/eccv_2024/papers_ECCV/html/12578_ECCV_2024_paper.php) · [Code](https://github.com/ianhuang0630/BlenderAlchemyOfficial) |
| [SceneCraft](#paper-2403.01248) | 2024 | ICML | World construction | Scene graphs and Blender scripts | Blender | Render inspection and reusable library learning | [Paper](https://proceedings.mlr.press/v235/hu24g.html) |
| [3D-GPT](#paper-2310.12945) | 2025 | 3DV | World construction | Procedural modeling and scene parameters | Blender and procedural generation tools | Task dispatch, conceptualization, and modeling agents | [Paper](https://openreview.net/forum?id=n04Dbq4Y8J) |
| [Infinigen](#paper-Raistrick_Infinite_Photorealistic_Worlds_Using_Procedural_Generation_CVPR_2023_paper.html) | 2023 | CVPR | World construction | Authored procedural assets, mathematical rules, and node-graph-to-Python transpilation | Blender procedural geometry, materials, rendering, and annotation extraction | Randomized procedural rule execution; authored generator, without an LLM code-refinement loop | [Paper](https://openaccess.thecvf.com/content/CVPR2023/html/Raistrick_Infinite_Photorealistic_Worlds_Using_Procedural_Generation_CVPR_2023_paper.html) · [Project](https://infinigen.cs.princeton.edu/) |
| [Code2Games](#paper-2610.05033) | 2026 | arXiv preprint | Playable worlds | Scene-gameplay representations and engine logic | Blender worlds and Unreal Engine 5 | Compilation diagnostics, runtime feedback, and playtests | [Paper](https://arxiv.org/abs/2610.05033) · [Code](https://github.com/AIGeeksGroup/Code2Games) |
| [DreamGarden](#paper-2410.01791) | 2025 | CHI | Playable worlds | Game-environment development plans and code | Unreal Engine | Hierarchical planning, specialist modules, and designer feedback | [Paper](https://doi.org/10.1145/3706598.3714233) |
| [AW-0](#paper-2610.30136) | 2026 | arXiv preprint | World action models | Code-slice plans coupled to predicted video and robot actions | Mixture-of-transformers; optional perception/control primitive execution | Joint code-video-action generation; optional hybrid execution; no online learning | [Paper](https://arxiv.org/abs/2610.30136) · [Code](https://github.com/ZhuoyangLiu2005/agentic-wam) · [Project](https://agentic-wam.github.io/) |
| [ASPIRE](#paper-2607.00272) | 2026 | arXiv preprint | Agent mechanisms (background) | Robot control programs and reusable skills | Robot and simulation execution engine | Multimodal execution traces, repair, and search | [Paper](https://arxiv.org/abs/2607.00272) · [Code](https://github.com/NVlabs/ASPIRE) |
| [CodeAct](#paper-2402.01030) | 2024 | ICML | Agent mechanisms (background) | Executable tool-use actions | Python interpreter | Interpreter observations and multi-turn revision | [Paper](https://proceedings.mlr.press/v235/wang24h.html) · [Code](https://github.com/xingyaoww/code-act) |
| [Eureka](#paper-2310.12931) | 2024 | ICLR | Agent mechanisms (background) | Reward functions for policy learning | Reinforcement-learning training environments | Evolutionary reward-code search using RL outcomes | [Paper](https://proceedings.iclr.cc/paper_files/paper/2024/hash/70c26937fbf3d4600b69a129031b66ec-Abstract-Conference.html) |
| [Voyager](#paper-2305.16291) | 2024 | TMLR | Agent mechanisms (background) | Executable Minecraft skills | Minecraft | Environment feedback, errors, and self-verification | [Paper](https://openreview.net/forum?id=Mn3Lzp1sMQ) · [Code](https://github.com/MineDojo/Voyager) |
| [ProgPrompt](#paper-2209.11302) | 2023 | ICRA | Agent mechanisms (background) | Program-structured robot task plans | VirtualHome and physical robot tasks | Situated action/object specifications; prompt constraints | [Paper](https://doi.org/10.1109/ICRA48891.2023.10161317) |
| [Code as Policies](#paper-2209.07753) | 2023 | ICRA | Agent mechanisms (background) | Robot policy programs | Python and robot perception/control APIs | Perception-driven control; hierarchical code generation | [Paper](https://doi.org/10.1109/ICRA48891.2023.10160591) |

---

## Methods by Category

<a id="programmatic-dynamics-and-planning"></a>

### Programmatic Dynamics and Planning

Constructing and refining symbolic action models or executable transition, reward, belief-state, and physical-mechanism programs, and using them for prediction and planning.

<a id="paper-2510.12088"></a>

- **OneLife** — One Life to Learn: Inferring Symbolic World Models for Stochastic Environments from Unguided Exploration (ICLR, 2026). [Paper](https://proceedings.iclr.cc/paper_files/paper/2026/hash/a24d08f2eecc6c96f4a0ad37a74ddeca-Abstract-Conference.html)

<a id="paper-2505.10819"></a>

- **PoE-World** — PoE-World: Compositional World Modeling with Products of Programmatic Experts (NeurIPS, 2025). [Paper](https://proceedings.nips.cc/paper_files/paper/2025/hash/262dd62fd1bbb30d6a6b4d578f5e65ff-Abstract-Conference.html)

<a id="paper-2025.naacl-long.440"></a>

- **PSALM** — Language Models Can Infer Action Semantics for Symbolic Planners from Environment Feedback (NAACL, 2025). [Paper](https://aclanthology.org/2025.naacl-long.440/)

<a id="paper-2503.20124"></a>

- **TheoryCoder** — Synthesizing world models for bilevel planning (TMLR, 2025). [Paper](https://openreview.net/forum?id=m9V4JHLJrD)

<a id="paper-2405.15383"></a>

- **GIF-MCTS** — Generating Code World Models with Large Language Models Guided by Monte Carlo Tree Search (NeurIPS, 2024). [Paper](https://proceedings.neurips.cc/paper_files/paper/2024/hash/6f479ea488e0908ac8b1b37b27fd134c-Abstract.html)

<a id="paper-2402.12275"></a>

- **WorldCoder** — WorldCoder, a Model-Based LLM Agent: Building World Models by Writing Code and Interacting with the Environment (NeurIPS, 2024). [Paper](https://proceedings.neurips.cc/paper_files/paper/2024/hash/820c61a0cd419163ccbd2c33b268816e-Abstract-Conference.html)

<a id="paper-2305.14909"></a>

- **LLM-DM** — Leveraging Pre-trained Large Language Models to Construct and Utilize World Models for Model-based Task Planning (NeurIPS, 2023). [Paper](https://papers.neurips.cc/paper_files/paper/2023/hash/f9f54762cbb4fe4dbffdd4f792c31221-Abstract-Conference.html) · [Code](https://github.com/GuanSuns/LLMs-Domain-Models) · [Project](https://guansuns.github.io/pages/llm-dm/)

<a id="persistent-and-generative-worlds"></a>

### Persistent and Generative Worlds

Maintaining executable world state and rules while producing visual observations through rendering or video generation.

<a id="paper-2609.26458"></a>

- **CoDeR** — Code Plans, Diffusion Renders: Open-Ended Generative World Modeling (arXiv preprint, 2026). [Paper](https://arxiv.org/abs/2609.26458)

<a id="paper-2609.10540"></a>

- **Programmable World Model** — Programmable World Model (arXiv preprint, 2026). [Paper](https://arxiv.org/abs/2609.10540)

<a id="paper-2608.25927"></a>

- **CWM** — Code World Model: Coding Agent as World Brain (arXiv preprint, 2026). [Paper](https://arxiv.org/abs/2608.25927) · [Code](https://github.com/buaacyw/code-world-model)

<a id="code-based-gui-world-models"></a>

### Code-Based GUI World Models

Predicting action-conditioned interface transitions through renderable code. These are virtual-environment world models.

<a id="paper-2602.09856"></a>

- **Code2World (GUI)** — Code2World: A GUI World Model via Renderable Code Generation (arXiv preprint, 2026). [Paper](https://arxiv.org/abs/2602.09856) · [Code](https://github.com/AMAP-ML/Code2World) · [Project](https://amap-ml.github.io/Code2World/)

<a id="executable-3d-and-4d-world-construction"></a>

### Executable 3D and 4D World Construction

Programmatic assets, inverse graphics, scene editing, dynamic-world construction, and simulator-ready environments. Infinigen and Infinigen Indoors are procedural-generation foundations; their rules are authored rather than learned by coding agents.

<a id="paper-2610.17651"></a>

- **Code2Worlds-2** — Code2Worlds-2: Physically Plausible Agent Harness for Embodied World Simulation (arXiv preprint, 2026). [Paper](https://arxiv.org/abs/2610.17651) · [Code](https://github.com/AIGeeksGroup/Code2Worlds-2)

<a id="paper-2602.11757"></a>

- **Code2Worlds** — Code2Worlds: Empowering Coding LLMs for 4D World Generation (ICML, 2026). [Paper](https://proceedings.mlr.press/v306/zhang26gk.html) · [Code](https://github.com/AIGeeksGroup/Code2Worlds)

<a id="paper-2602.09153"></a>

- **SceneSmith** — SceneSmith: Agentic Generation of Simulation-Ready Indoor Scenes (ICML, 2026). [Paper](https://proceedings.mlr.press/v306/pfaff26a.html)

<a id="paper-2601.11109"></a>

- **VIGA** — Vision-as-Inverse-Graphics Agent via Interleaved Multimodal Reasoning (ECCV, 2026). [Paper](https://eccv.ecva.net/virtual/2026/poster/3599)

<a id="paper-2408.02211"></a>

- **SceneMotifCoder** — SceneMotifCoder: Example-Driven Visual Program Learning for Generating 3D Object Arrangements (3DV, 2025). [Paper](https://doi.org/10.1109/3DV66043.2025.00022) · [Code](https://github.com/3dlg-hcvc/smc) · [Project](https://3dlg-hcvc.github.io/smc/)

<a id="paper-2311.01455"></a>

- **RoboGen** — RoboGen: Towards Unleashing Infinite Data for Automated Robot Learning via Generative Simulation (ICML, 2024). [Paper](https://proceedings.mlr.press/v235/wang24cc.html) · [Code](https://github.com/Genesis-Embodied-AI/RoboGen) · [Project](https://robogen-ai.github.io/)

<a id="paper-2312.09067"></a>

- **Holodeck** — Holodeck: Language Guided Generation of 3D Embodied AI Environments (CVPR, 2024). [Paper](https://openaccess.thecvf.com/content/CVPR2024/html/Yang_Holodeck_Language_Guided_Generation_of_3D_Embodied_AI_Environments_CVPR_2024_paper.html)

<a id="paper-Raistrick_Infinigen_Indoors_Photorealistic_Indoor_Scenes_using_Procedural_Generation_CVPR_2024_paper.html"></a>

- **Infinigen Indoors** — Infinigen Indoors: Photorealistic Indoor Scenes using Procedural Generation (CVPR, 2024). [Paper](https://openaccess.thecvf.com/content/CVPR2024/html/Raistrick_Infinigen_Indoors_Photorealistic_Indoor_Scenes_using_Procedural_Generation_CVPR_2024_paper.html) · [Project](https://infinigen.cs.princeton.edu/)

<a id="paper-2404.17672"></a>

- **BlenderAlchemy** — BlenderAlchemy: Editing 3D Graphics with Vision-Language Models (ECCV, 2024). [Paper](https://www.ecva.net/papers/eccv_2024/papers_ECCV/html/12578_ECCV_2024_paper.php) · [Code](https://github.com/ianhuang0630/BlenderAlchemyOfficial)

<a id="paper-2403.01248"></a>

- **SceneCraft** — SceneCraft: An LLM Agent for Synthesizing 3D Scenes as Blender Code (ICML, 2024). [Paper](https://proceedings.mlr.press/v235/hu24g.html)

<a id="paper-2310.12945"></a>

- **3D-GPT** — 3D-GPT: Procedural 3D Modeling with Large Language Models (3DV, 2025). [Paper](https://openreview.net/forum?id=n04Dbq4Y8J)

<a id="paper-Raistrick_Infinite_Photorealistic_Worlds_Using_Procedural_Generation_CVPR_2023_paper.html"></a>

- **Infinigen** — Infinite Photorealistic Worlds Using Procedural Generation (CVPR, 2023). [Paper](https://openaccess.thecvf.com/content/CVPR2023/html/Raistrick_Infinite_Photorealistic_Worlds_Using_Procedural_Generation_CVPR_2023_paper.html) · [Project](https://infinigen.cs.princeton.edu/)

<a id="playable-worlds-and-game-generation"></a>

### Playable Worlds and Game Generation

Constructing runnable environments with gameplay state, rules, interactions, and engine integration.

<a id="paper-2610.05033"></a>

- **Code2Games** — Code2Games: Enabling Coding Agents for Gaming World Generation (arXiv preprint, 2026). [Paper](https://arxiv.org/abs/2610.05033) · [Code](https://github.com/AIGeeksGroup/Code2Games)

<a id="paper-2410.01791"></a>

- **DreamGarden** — DreamGarden: A Designer Assistant for Growing Games from a Single Prompt (CHI, 2025). [Paper](https://doi.org/10.1145/3706598.3714233)

<a id="world-action-models-with-code"></a>

### World Action Models with Code

Coupling code-based planning or reusable programs with predicted observations and robot actions.

<a id="paper-2610.30136"></a>

- **AW-0** — Agentic World Action Models (arXiv preprint, 2026). [Paper](https://arxiv.org/abs/2610.30136) · [Code](https://github.com/ZhuoyangLiu2005/agentic-wam) · [Project](https://agentic-wam.github.io/)

<a id="agent-interfaces-and-reusable-skills"></a>

### Agent Interfaces and Reusable Skills

Background on code actions, policy programs, repair, rewards, skill reuse, and orchestration that supports world interaction.

<a id="paper-2607.00272"></a>

- **ASPIRE** — ASPIRE: Agentic /Skills Discovery for Robotics (arXiv preprint, 2026). [Paper](https://arxiv.org/abs/2607.00272) · [Code](https://github.com/NVlabs/ASPIRE)

<a id="paper-2402.01030"></a>

- **CodeAct** — Executable Code Actions Elicit Better LLM Agents (ICML, 2024). [Paper](https://proceedings.mlr.press/v235/wang24h.html) · [Code](https://github.com/xingyaoww/code-act)

<a id="paper-2310.12931"></a>

- **Eureka** — Eureka: Human-Level Reward Design via Coding Large Language Models (ICLR, 2024). [Paper](https://proceedings.iclr.cc/paper_files/paper/2024/hash/70c26937fbf3d4600b69a129031b66ec-Abstract-Conference.html)

<a id="paper-2305.16291"></a>

- **Voyager** — Voyager: An Open-Ended Embodied Agent with Large Language Models (TMLR, 2024). [Paper](https://openreview.net/forum?id=Mn3Lzp1sMQ) · [Code](https://github.com/MineDojo/Voyager)

<a id="paper-2209.11302"></a>

- **ProgPrompt** — ProgPrompt: Generating Situated Robot Task Plans using Large Language Models (ICRA, 2023). [Paper](https://doi.org/10.1109/ICRA48891.2023.10161317)

<a id="paper-2209.07753"></a>

- **Code as Policies** — Code as Policies: Language Model Programs for Embodied Control (ICRA, 2023). [Paper](https://doi.org/10.1109/ICRA48891.2023.10160591)

---

## Datasets

Data and asset collections for programmatic world modeling, construction, simulation, reconstruction, and agent interaction. A corpus may also supply the cases for a benchmark.

| Dataset | Type | Source venue | Contents | Primary usage | Sources |
|---|---|---|---|---|---|
| 4DCodeBench data | Dynamic-scene reference corpus | arXiv preprint | Real videos and synthetic scenes with time-varying geometry | Video-to-program dynamic-world reconstruction | [Paper](https://arxiv.org/abs/2610.03715) · [Real data](https://huggingface.co/datasets/4DCodeBench/Dataset-Real-World) · [Synthetic data](https://huggingface.co/datasets/4DCodeBench/Dataset-Synthetic) |
| Code4D | Reference/evaluation corpus | ICML | Prompts and dynamic Blender scenes | Text-to-4D world construction | [Paper](https://proceedings.mlr.press/v306/zhang26gk.html) · [Resource](https://huggingface.co/datasets/AIGeeksGroup/Code4D) |
| GameCode4D | Reference/evaluation corpus | arXiv preprint | Game prompts and available Blender gameplay worlds | Scene-gameplay generation | [Paper](https://arxiv.org/abs/2610.05033) · [Resource](https://huggingface.co/datasets/AIGeeksGroup/GameCode4D) |
| Objaverse | 3D assets | CVPR | Annotated object models | Asset retrieval and scene composition | [Paper](https://openaccess.thecvf.com/content/CVPR2023/html/Deitke_Objaverse_A_Universe_of_Annotated_3D_Objects_CVPR_2023_paper.html) · [Resource](https://objaverse.allenai.org/) |
| Objaverse-XL | 3D assets | NeurIPS Datasets and Benchmarks | Objects aggregated from diverse sources | Broader asset coverage for generation | [Paper](https://proceedings.neurips.cc/paper_files/paper/2023/hash/70364304877b5e767de4e9a2a511be0c-Abstract-Datasets_and_Benchmarks.html) · [Resource](https://huggingface.co/datasets/allenai/objaverse-xl) |
| PartNet-Mobility | Articulated assets | CVPR | Part-level mobility and simulatable objects | Articulation and interactive-scene construction | [Paper](https://openaccess.thecvf.com/content_CVPR_2020/html/Xiang_SAPIEN_A_SimulAted_Part-Based_Interactive_ENvironment_CVPR_2020_paper.html) · [Resource](https://huggingface.co/datasets/sapien-sim/PartNetMobility) |
| SimCode4D | Reference/evaluation corpus | arXiv preprint | Case index, authoring scenes, and links to runtime worlds | Embodied simulation development and evaluation | [Paper](https://arxiv.org/abs/2610.17651) · [Resource](https://huggingface.co/datasets/AIGeeksGroup/SimCode4D) |
| CodeActInstruct | Training trajectories | ICML | Multi-turn code actions and observations | Training executable-action agents | [Paper](https://proceedings.mlr.press/v235/wang24h.html) · [Resource](https://huggingface.co/datasets/xingyaoww/code-act) |

---

## Benchmarks

Tasks and evaluation protocols for world programs, reconstruction, simulation, gameplay, rendering fidelity, and related agent capabilities. Action and software-development benchmarks are identified as background evaluations.

| Benchmark | Year | Venue | Task | Evaluation focus | Scope | Sources |
|---|---|---|---|---|---|---|
| 4DCodeBench | 2026 | arXiv preprint | Reconstruct video as executable geometry and dynamics | Perceptual fidelity; 2D dynamics; 2.5D geometry; 3D geometry and dynamics on synthetic scenes | 4D reconstruction | [Paper](https://arxiv.org/abs/2610.03715) · [Project](https://4dcodebench.com/) · [Code](https://github.com/4DCodeBench/4DCodeBench) |
| BlenderBench | 2026 | ECCV | Visual-to-code reconstruction and editing | Reconstruction and editing accuracy | Graphics editing | [Paper](https://eccv.ecva.net/virtual/2026/poster/3599) |
| BlenderGym | 2025 | CVPR | Code-based scene reconstruction/editing | Fixed start-goal scene comparisons | Graphics editing | [Paper](https://openaccess.thecvf.com/content/CVPR2025/html/Gu_BlenderGym_Benchmarking_Foundational_Model_Systems_for_Graphics_Editing_CVPR_2025_paper.html) |
| Code4D | 2026 | ICML | Generate dynamic worlds from text | Scene quality and dynamic fidelity | 4D construction | [Paper](https://proceedings.mlr.press/v306/zhang26gk.html) · [Resource](https://huggingface.co/datasets/AIGeeksGroup/Code4D) |
| CombatStateBench | 2026 | arXiv preprint | Gameplay state and generated observations | Entity count and state consistency | Programmable worlds | [Paper](https://arxiv.org/abs/2609.10540) |
| CWMB | 2024 | NeurIPS | Program synthesis and planning | Dynamics/program correctness and planning utility | World models | [Paper](https://proceedings.neurips.cc/paper_files/paper/2024/hash/6f479ea488e0908ac8b1b37b27fd134c-Abstract.html) |
| GameCode4D | 2026 | arXiv preprint | World and gameplay construction | Visual quality, interaction, artifacts, and playability | Games | [Paper](https://arxiv.org/abs/2610.05033) · [Resource](https://huggingface.co/datasets/AIGeeksGroup/GameCode4D) |
| SimCode4D | 2026 | arXiv preprint | Generate executable, interactable scenes | State-based task predicates and physical diagnostics | Embodied simulation | [Paper](https://arxiv.org/abs/2610.17651) · [Resource](https://github.com/AIGeeksGroup/Code2Worlds-2/tree/main/benchmark/simcode4d_unified) |
| Text2World | 2025 | Findings of ACL | Text-to-PDDL generation | Execution-based symbolic-model criteria | World models | [Paper](https://aclanthology.org/2025.findings-acl.1337/) |
| GameDevBench | 2026 | ICML | Multimodal source/asset development tasks | Task completion and visual-feedback comparisons | Background: Game development | [Paper](https://proceedings.mlr.press/v306/chi26a.html) |
| LIBERO | 2023 | NeurIPS Datasets and Benchmarks | Lifelong robot manipulation | Task success and knowledge transfer | Background: Action/skills | [Paper](https://proceedings.neurips.cc/paper_files/paper/2023/hash/8c3c666820ea055a77726d66fc7d447f-Abstract-Datasets_and_Benchmarks.html) |

Published results should be read with their task split, model, execution/retry budget, evaluator, and resource version. Appearance, physical validity, behavior, and planning utility measure different properties.

---

## Related Surveys

Surveys covering world models, scene generation, and adjacent code-agent or multimodal-code research.

| Survey | Year | Venue | Scope |
|---|---|---|---|
| [Geometry-Consistent Video World Models: A Survey](https://papers.ssrn.com/sol3/papers.cfm?abstract_id=7420018) · [Project](https://github.com/AIGeeksGroup/Awesome-GC-VWM) | 2026 | SSRN preprint | Geometric consistency, spatial memory, persistent state, and capability-specific evaluation in video world models. |
| [3D Scene Generation: A Survey](https://doi.org/10.1007/s11263-026-02999-6) | 2026 | IJCV | Procedural, neural, image-based, and video-based approaches to scene generation. |

---

## Citation

Please cite the original papers when using their methods, datasets, or benchmarks. Publication links are provided in the lists above.

---

## Contributing

Suggestions are welcome. Include the paper title, primary source, official code or project link when available, proposed category, and a short explanation of its connection to code-centered world modeling.

Cite the original publications when using their methods, datasets, or evaluation protocols.
