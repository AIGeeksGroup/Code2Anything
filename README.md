# Code2Anything: Agent Harness and World Model Co-Evolution

This is the official repository for the paper:

> Code2Anything: Agent Harness and World Model Co-Evolution
>
> [Ziyang Xu](https://github.com/xzy-Zayn)<sup>∗</sup> · [Wei Wu](https://github.com/weiwu-7)<sup>∗</sup> · [Zeyu Zhang](https://steve-zeyu-zhang.github.io/)<sup>∗†</sup> · [Ling Shao](https://ling-shao.github.io/) · [Hao Tang](https://ha0tang.github.io/)<sup>‡</sup>
>
> <sup>∗</sup> Equal contribution · <sup>†</sup> Project lead · <sup>‡</sup> Corresponding author
>
> ### [Paper](https://arxiv.org/abs/2612.32888) | [Website](https://aigeeksgroup.github.io/Code2Anything)

![How a robot uses a failed attempt to open a drawer to revise its world model and agent harness](https://github.com/user-attachments/assets/1d6b4d60-28cb-4c33-9d93-7c87dbdb63cf)

## Highlighted Works

<table>
  <tr>
    <td width="33%" align="center" valign="top">
      <a href="https://aigeeksgroup.github.io/Code2Worlds/"><img src="assets/highlighted-works/code2worlds.webp" width="100%" alt="Code2Worlds demo"></a><br>
      <a href="https://aigeeksgroup.github.io/Code2Worlds/"><b>Code2Worlds</b></a><br>
      <sub>Empowering Coding LLMs for 4D World Generation</sub><br>
      <code>ICML 2026</code>
    </td>
    <td width="33%" align="center" valign="top">
      <a href="https://aigeeksgroup.github.io/Code2Worlds-2/"><img src="assets/highlighted-works/code2worlds-2.webp" width="100%" alt="Code2Worlds-2 demo"></a><br>
      <a href="https://aigeeksgroup.github.io/Code2Worlds-2/"><b>Code2Worlds-2</b></a><br>
      <sub>Physically Plausible Agent Harness for Embodied World Simulation</sub><br>
      <code>Preprint</code>
    </td>
    <td width="33%" align="center" valign="top">
      <a href="https://aigeeksgroup.github.io/Code2Games/"><img src="assets/highlighted-works/code2games.webp" width="100%" alt="Code2Games demo"></a><br>
      <a href="https://aigeeksgroup.github.io/Code2Games/"><b>Code2Games</b></a><br>
      <sub>Enabling Coding Agents for Gaming World Generation</sub><br>
      <code>Preprint</code>
    </td>
  </tr>
  <tr>
    <td width="33%" align="center" valign="top">
      <a href="https://aigeeksgroup.github.io/Code2RSI/"><img src="assets/highlighted-works/code2rsi.webp" width="100%" alt="Code2RSI demo"></a><br>
      <a href="https://aigeeksgroup.github.io/Code2RSI/"><b>Code2RSI</b></a><br>
      <sub>Towards Recursive Self-Improvement for Real-to-Sim Code World Models</sub><br>
      <code>Preprint</code>
    </td>
  </tr>
</table>

## Table of Contents

- [Overview](#overview)
- [Taxonomy](#taxonomy)
- [Method Comparison](#method-comparison)
  - [Code-Driven World Modeling](#code-driven-world-modeling)
  - [Agent Harnesses and Interaction](#agent-harnesses-and-interaction)
  - [Self-Improvement and Co-Evolution](#self-improvement-and-co-evolution)
- [Methods by Category](#methods-by-category)
- [Datasets](#datasets)
- [Benchmarks](#benchmarks)
- [Related Surveys](#related-surveys)
- [Citation](#citation)
- [Contributing](#contributing)

---

## Overview

**Code2Anything** surveys how agents use code to model a world, act in it and learn from the results. A world model predicts what an action will change. The agent harness decides which tools to call, what to observe and how to check the outcome. When a prediction fails, the agent can revise the model, the harness or both.

| Research area | Core question | Starting points |
| --- | --- | --- |
| [Code-Driven World Modeling](#code-driven-world-modeling) | How can programs predict state changes and build interactive environments? | [WorldCoder](https://doi.org/10.52202/079017-2243) · [Code2Worlds](https://proceedings.mlr.press/v306/zhang26gk.html) · [Code2Games](https://arxiv.org/abs/2610.05033) |
| [Agent Harnesses and Interaction](#agent-harnesses-and-interaction) | How does an agent execute a plan, check the result and recover from errors? | [CodeAct](https://proceedings.mlr.press/v235/wang24h.html) · [Voyager](https://openreview.net/forum?id=ehfRiF0R3a) · [RegenHarness](https://arxiv.org/abs/2609.27612) |
| [Self-Improvement and Co-Evolution](#self-improvement-and-co-evolution) | Which changes to the model or harness help on the next task? | [CoMAP](https://doi.org/10.18653/2026.emnlp-main.1200) · [Self-Harness](https://arxiv.org/abs/2606.09498) · [Code2RSI](https://arxiv.org/abs/2611.40749) |

![Representative work on code-driven world models, agent harnesses and their improvement across interactions](https://github.com/user-attachments/assets/8dd25d73-00f2-4e18-b1ef-103f82140a2a)

## Taxonomy

<pre>Code2Anything
├── <a href="#code-driven-world-modeling">Code-Driven World Modeling</a>
│   ├── <a href="#programmatic-dynamics-and-planning">Programmatic Dynamics and Planning</a> (9)
│   ├── <a href="#persistent-and-generative-worlds">Persistent and Generative Worlds</a> (3)
│   ├── <a href="#code-based-gui-world-models">Code-Based GUI World Models</a> (2)
│   ├── <a href="#executable-3d-and-4d-world-construction">Executable 3D and 4D World Construction</a> (4)
│   └── <a href="#playable-worlds-and-game-generation">Playable Worlds and Game Generation</a> (2)
├── <a href="#agent-harnesses-and-interaction">Agent Harnesses and Interaction</a>
│   ├── <a href="#world-models-and-action-execution">World Models and Action Execution</a> (2)
│   ├── <a href="#agent-interfaces-and-reusable-skills">Agent Interfaces and Reusable Skills</a> (10)
│   └── <a href="#observation-verification-and-recovery">Observation, Verification and Recovery</a> (6)
└── <a href="#self-improvement-and-co-evolution">Self-Improvement and Co-Evolution</a>
    ├── <a href="#world-model-and-policy-improvement">World Model and Policy Improvement</a> (3)
    ├── <a href="#harness-and-agent-revision">Harness and Agent Revision</a> (5)
    └── <a href="#recursive-self-improvement">Recursive Self-Improvement</a> (2)</pre>

---

## Method Comparison


### Code-Driven World Modeling

| Method | Venue | Representation | Mechanism | Links |
| --- | --- | --- | --- | --- |
| [PatchWorld](#programmatic-dynamics-and-planning) | arXiv 2026 | Belief state | Counterexample repair | [Paper](https://arxiv.org/abs/2605.30880) |
| [OneLife](#programmatic-dynamics-and-planning) | ICLR 2026 | Probabilistic rules | Unguided exploration | [Paper](https://openreview.net/forum?id=UQ36IrVCw2) |
| [Code-as-World](#programmatic-dynamics-and-planning) | arXiv 2026 | Physics programs | Error localization | [Paper](https://arxiv.org/abs/2608.27549) |
| [PSALM](#programmatic-dynamics-and-planning) | NAACL 2025 | Action rules | Execution feedback | [Paper](https://doi.org/10.18653/v1/2025.naacl-long.440) |
| [TheoryCoder](#programmatic-dynamics-and-planning) | TMLR 2025 | Hierarchical dynamics | Bilevel planning | [Paper](https://openreview.net/forum?id=m9V4JHLJrD) |
| [PoE-World](#programmatic-dynamics-and-planning) | NeurIPS 2025 | Programmatic experts | Product of experts | [Paper](https://doi.org/10.52202/085713-0896) |
| [WorldCoder](#programmatic-dynamics-and-planning) | NeurIPS 2024 | Transition and reward rules | Online planning | [Paper](https://doi.org/10.52202/079017-2243) |
| [GIF-MCTS](#programmatic-dynamics-and-planning) | NeurIPS 2024 | Environment code | Tree search | [Paper](https://doi.org/10.52202/079017-1933) |
| [LLM-DM](#programmatic-dynamics-and-planning) | NeurIPS 2023 | PDDL domains | Validator and human feedback | [Paper](https://doi.org/10.52202/075280-3459) · [Code](https://github.com/GuanSuns/LLMs-World-Models-for-Planning) · [Project](https://guansuns.github.io/pages/llm-dm/) |
| [Code World Model](#persistent-and-generative-worlds) | arXiv 2026 | Persistent state | Proxy rendering | [Paper](https://arxiv.org/abs/2608.25927) · [Code](https://github.com/buaacyw/code-world-model) |
| [Programmable World Model](#persistent-and-generative-worlds) | arXiv 2026 | Entity rules | State-guided rendering | [Paper](https://arxiv.org/abs/2609.10540) |
| [CoDeR](#persistent-and-generative-worlds) | arXiv 2026 | Executable rules | Diffusion rendering | [Paper](https://arxiv.org/abs/2609.26458) |
| [Code2World (GUI)](#code-based-gui-world-models) | arXiv 2026 | Next-screen HTML | Render feedback | [Paper](https://arxiv.org/abs/2602.09856) · [Code](https://github.com/AMAP-ML/Code2World) · [Project](https://amap-ml.github.io/Code2World/) |
| [AppDeltaWorld](#code-based-gui-world-models) | arXiv 2026 | UI code edits | App structure retrieval | [Paper](https://arxiv.org/abs/2608.05891) |
| [Code2Worlds](#executable-3d-and-4d-world-construction) | ICML 2026 | 4D scene programs | Render feedback | [Paper](https://proceedings.mlr.press/v306/zhang26gk.html) · [Code](https://github.com/AIGeeksGroup/Code2Worlds) |
| [Code2Worlds-2](#executable-3d-and-4d-world-construction) | arXiv 2026 | Physics-based scenes | Simulation-guided refinement | [Paper](https://arxiv.org/abs/2610.17651) · [Code](https://github.com/AIGeeksGroup/Code2Worlds-2) |
| [Code2RSI](#executable-3d-and-4d-world-construction) | arXiv 2026 | Scene code and harness | Cross-task revision | [Paper](https://arxiv.org/abs/2611.40749) |
| [Holodeck](#executable-3d-and-4d-world-construction) | CVPR 2024 | Spatial constraints | Constraint solving | [Paper](https://doi.org/10.1109/cvpr52733.2024.01536) |
| [Code2Games](#playable-worlds-and-game-generation) | arXiv 2026 | Gameplay rules | Compilation and playtests | [Paper](https://arxiv.org/abs/2610.05033) · [Code](https://github.com/AIGeeksGroup/Code2Games) |
| [GameNGen](#playable-worlds-and-game-generation) | ICLR 2025 | Video frames | Action conditioning | [Paper](https://openreview.net/forum?id=P8pqeEkn1H) |

### Agent Harnesses and Interaction

| Method | Venue | Representation | Mechanism | Links |
| --- | --- | --- | --- | --- |
| [HarnessWAM](#world-models-and-action-execution) | arXiv 2026 | Task dependencies | Progress checks | [Paper](https://arxiv.org/abs/2608.09516) |
| [VoxPoser](#world-models-and-action-execution) | CoRL 2023 | 3D value maps | Trajectory planning | [Paper](https://proceedings.mlr.press/v229/huang23b.html) |
| [ASPIRE](#agent-interfaces-and-reusable-skills) | arXiv 2026 | Robot skills | Trace-based repair | [Paper](https://arxiv.org/abs/2607.00272) · [Code](https://github.com/NVlabs/ASPIRE) |
| [Uni-Skill](#agent-interfaces-and-reusable-skills) | ICRA 2026 | Skill library | On-demand synthesis | [Paper](https://doi.org/10.1109/ICRA57385.2026.11697397) |
| [FlowEvo](#agent-interfaces-and-reusable-skills) | COLM 2026 | Workflows and skills | Skill extraction | [Paper](https://openreview.net/forum?id=hU2N7IIkcE) |
| [SkillSmith](#agent-interfaces-and-reusable-skills) | arXiv 2026 | Skills and tools | Joint revision | [Paper](https://arxiv.org/abs/2606.01314) |
| [CodeMem](#agent-interfaces-and-reusable-skills) | arXiv 2025 | Procedural memory | Workflow reuse | [Paper](https://arxiv.org/abs/2512.15813) |
| [SkillWeaver](#agent-interfaces-and-reusable-skills) | arXiv 2025 | Web APIs | Repeated practice | [Paper](https://arxiv.org/abs/2504.07079) |
| [CodeAct](#agent-interfaces-and-reusable-skills) | ICML 2024 | Python actions | Interpreter feedback | [Paper](https://proceedings.mlr.press/v235/wang24h.html) · [Code](https://github.com/xingyaoww/code-act) |
| [Voyager](#agent-interfaces-and-reusable-skills) | TMLR 2024 | Skill library | Environment feedback | [Paper](https://openreview.net/forum?id=ehfRiF0R3a) · [Code](https://github.com/MineDojo/Voyager) |
| [Code as Policies](#agent-interfaces-and-reusable-skills) | ICRA 2023 | Robot policies | Perception calls | [Paper](https://doi.org/10.1109/icra48891.2023.10160591) |
| [ProgPrompt](#agent-interfaces-and-reusable-skills) | ICRA 2023 | Programmatic plans | Action constraints | [Paper](https://doi.org/10.1109/ICRA48891.2023.10161317) |
| [HarnessFix](#observation-verification-and-recovery) | arXiv 2026 | Failure traces | Fault localization | [Paper](https://arxiv.org/abs/2606.06324) |
| [VASO](#observation-verification-and-recovery) | arXiv 2026 | Skill contracts | Temporal verification | [Paper](https://arxiv.org/abs/2606.05395) |
| [RegenHarness](#observation-verification-and-recovery) | arXiv 2026 | State checks | Regression testing | [Paper](https://arxiv.org/abs/2609.27612) |
| [AgentDevel](#observation-verification-and-recovery) | arXiv 2026 | Agent versions | Regression tracking | [Paper](https://arxiv.org/abs/2601.04620) |
| [AriGraph](#observation-verification-and-recovery) | IJCAI 2025 | Knowledge graph | Event retrieval | [Paper](https://doi.org/10.24963/IJCAI.2025/2) |
| [Reflexion](#observation-verification-and-recovery) | NeurIPS 2023 | Verbal memory | Self-reflection | [Paper](https://doi.org/10.52202/075280-0377) |

### Self-Improvement and Co-Evolution

| Method | Venue | Representation | Mechanism | Links |
| --- | --- | --- | --- | --- |
| [WorldEvolver](#world-model-and-policy-improvement) | Findings of EMNLP 2026 | Memory corrections | Confidence filtering | [Paper](https://doi.org/10.18653/2026.findings-emnlp.2221) |
| [CoMAP](#world-model-and-policy-improvement) | EMNLP 2026 | World model and policy | Joint updates | [Paper](https://doi.org/10.18653/2026.emnlp-main.1200) |
| [RSI-Anything](#world-model-and-policy-improvement) | arXiv 2026 | World model | Action and data selection | [Paper](https://arxiv.org/abs/2610.13912) |
| [SHAPER](#harness-and-agent-revision) | arXiv 2026 | Skills and context | Context revision | [Paper](https://arxiv.org/abs/2608.11350) |
| [Self-Harness](#harness-and-agent-revision) | arXiv 2026 | Harness code | Regression testing | [Paper](https://arxiv.org/abs/2606.09498) |
| [RRSI](#harness-and-agent-revision) | arXiv 2026 | Harness updates | Regularization | [Paper](https://arxiv.org/abs/2609.24972) |
| [DarwinX](#harness-and-agent-revision) | arXiv 2026 | Harness variants | Evolutionary search | [Paper](https://arxiv.org/abs/2608.07545) |
| [DGM](#harness-and-agent-revision) | ICLR 2026 | Agent archive | Evolutionary search | [Paper](https://openreview.net/forum?id=pUpzQZTvGY) |
| [Hyperagents](#recursive-self-improvement) | arXiv 2026 | Agent and meta-agent | Joint revision | [Paper](https://arxiv.org/abs/2603.19461) |
| [STOP](#recursive-self-improvement) | COLM 2024 | Optimizer code | Recursive optimization | [Paper](https://openreview.net/forum?id=46Zgqo4QIU) |

## Methods by Category

<a id="programmatic-dynamics-and-planning"></a>

<details>
<summary><strong>Programmatic Dynamics and Planning</strong> (9)</summary>

- **PatchWorld** — [Repairing belief updates from offline traces](https://arxiv.org/abs/2605.30880 "PatchWorld: Gradient-Free Optimization of Executable World Models for Agent Environments") · Jiaxin Bai et al. (2026)
- **OneLife** — [Learning stochastic rules through exploration](https://openreview.net/forum?id=UQ36IrVCw2 "One Life to Learn: Inferring Symbolic World Models for Stochastic Environments from Unguided Exploration") · Zaid Khan et al. (2026)
- **Code-as-World** — [Executable models for physical reasoning](https://arxiv.org/abs/2608.27549 "Code as Worlds: Agentic Discovery of Executable World Representations for Physical Reasoning") · Hanyang Wang et al. (2026)
- **PSALM** — [Learning action semantics for planning](https://doi.org/10.18653/v1/2025.naacl-long.440 "Language Models Can Infer Action Semantics for Symbolic Planners from Environment Feedback") · Wang Bill Zhu et al. (2025)
- **TheoryCoder** — [World models for bilevel planning](https://openreview.net/forum?id=m9V4JHLJrD "Synthesizing world models for bilevel planning") · Zergham Ahmed et al. (2025)
- **PoE-World** — [Combining dynamics models for planning](https://doi.org/10.52202/085713-0896 "PoE-World: Compositional World Modeling with Products of Programmatic Experts") · Top Piriyakulkij et al. (2025)
- **WorldCoder** — [Learning world rules through interaction](https://doi.org/10.52202/079017-2243 "WorldCoder, a Model-Based LLM Agent: Building World Models by Writing Code and Interacting with the Environment") · Hao Tang et al. (2024)
- **GIF-MCTS** — [Program repair with Monte Carlo tree search](https://doi.org/10.52202/079017-1933 "Generating Code World Models with Large Language Models Guided by Monte Carlo Tree Search") · Nicola Dainese et al. (2024)
- **LLM-DM** — [Building domain models for task planning](https://doi.org/10.52202/075280-3459 "Leveraging Pre-trained Large Language Models to Construct and Utilize World Models for Model-based Task Planning") · Lin Guan et al. (2023)

</details>

<a id="persistent-and-generative-worlds"></a>

<details>
<summary><strong>Persistent and Generative Worlds</strong> (3)</summary>

- **Code World Model** — [Generating video from a persistent world state](https://arxiv.org/abs/2608.25927 "Code World Model: Coding Agent as World Brain") · Yiwen Chen et al. (2026)
- **Programmable World Model** — [Controlling video with entity states](https://arxiv.org/abs/2609.10540 "Programmable World Model") · Zheng-Hui Huang et al. (2026)
- **CoDeR** — [Combining code execution with video diffusion](https://arxiv.org/abs/2609.26458 "Code Plans, Diffusion Renders: Open-Ended Generative World Modeling") · Zixun Fang et al. (2026)

</details>

<a id="code-based-gui-world-models"></a>

<details>
<summary><strong>Code-Based GUI World Models</strong> (2)</summary>

- **Code2World (GUI)** — [Predicting the next screen with HTML](https://arxiv.org/abs/2602.09856 "Code2World: A GUI World Model via Renderable Code Generation") · Yuhao Zheng et al. (2026)
- **AppDeltaWorld** — [Predicting mobile UI changes](https://arxiv.org/abs/2608.05891 "AppDeltaWorld: Transition-Grounded Delta Code World Model for Mobile GUI Agents") · Weikai Xu et al. (2026)

</details>

<a id="executable-3d-and-4d-world-construction"></a>

<details>
<summary><strong>Executable 3D and 4D World Construction</strong> (4)</summary>

- **Code2Worlds** — [Generating 4D worlds with code](https://proceedings.mlr.press/v306/zhang26gk.html "Code2Worlds: Empowering Coding LLMs for 4D World Generation") · Yi Zhang et al. (2026)
- **Code2Worlds-2** — [Building and refining simulation-ready scenes](https://arxiv.org/abs/2610.17651 "Code2Worlds-2: Physically Plausible Agent Harness for Embodied World Simulation") · Haoyu Zhang et al. (2026)
- **Code2RSI** — [Improving scene construction across tasks](https://arxiv.org/abs/2611.40749 "Code2RSI: Towards Recursive Self-Improvement for Real-to-Sim Code World Models") · Jingyu Hu et al. (2026)
- **Holodeck** — [Building 3D environments from text](https://doi.org/10.1109/cvpr52733.2024.01536 "Holodeck: Language Guided Generation of 3D Embodied AI Environments") · Yue Yang et al. (2024)

</details>

<a id="playable-worlds-and-game-generation"></a>

<details>
<summary><strong>Playable Worlds and Game Generation</strong> (2)</summary>

- **Code2Games** — [Generating playable worlds with code](https://arxiv.org/abs/2610.05033 "Code2Games: Enabling Coding Agents for Gaming World Generation") · Wei Wu et al. (2026)
- **GameNGen** — [Real-time game simulation with diffusion](https://openreview.net/forum?id=P8pqeEkn1H "Diffusion Models Are Real-Time Game Engines") · Dani Valevski et al. (2025)

</details>

<a id="world-models-and-action-execution"></a>

<details>
<summary><strong>World Models and Action Execution</strong> (2)</summary>

- **HarnessWAM** — [Choosing when to act, observe or replan](https://arxiv.org/abs/2608.09516 "HarnessWAM: Bridging Prediction and Deliberation in World Action Models") · Zhaopeng Gu et al. (2026)
- **VoxPoser** — [Mapping language to robot motion](https://proceedings.mlr.press/v229/huang23b.html "VoxPoser: Composable 3D Value Maps for Robotic Manipulation with Language Models") · Wenlong Huang et al. (2023)

</details>

<a id="agent-interfaces-and-reusable-skills"></a>

<details>
<summary><strong>Agent Interfaces and Reusable Skills</strong> (10)</summary>

- **ASPIRE** — [Finding and repairing robot skills](https://arxiv.org/abs/2607.00272 "ASPIRE: Agentic /Skills Discovery for Robotics") · Runyu Lu et al. (2026)
- **Uni-Skill** — [Expanding robot skills for new tasks](https://doi.org/10.1109/ICRA57385.2026.11697397 "Uni-Skill: Building Self-Evolving Skill Repository for Generalizable Robotic Manipulation") · Senwei Xie et al. (2026)
- **FlowEvo** — [Learning reusable skills from successful runs](https://openreview.net/forum?id=hU2N7IIkcE "FlowEvo: Self-Evolving Agents through the Co-Evolution of Workflows and Executable Skills") · Zeyu Ren et al. (2026)
- **SkillSmith** — [Updating skills alongside their tools](https://arxiv.org/abs/2606.01314 "SkillSmith: Co-Evolving Skills and Tools for Self-Improving Agent Systems") · Yangbo Wei et al. (2026)
- **CodeMem** — [Reusing workflows stored as code](https://arxiv.org/abs/2512.15813 "CodeMem: Architecting Reproducible Agents via Dynamic MCP and Procedural Memory") · Nishant Gaurav et al. (2025)
- **SkillWeaver** — [Turning web interactions into reusable APIs](https://arxiv.org/abs/2504.07079 "SkillWeaver: Web Agents can Self-Improve by Discovering and Honing Skills") · Boyuan Zheng et al. (2025)
- **CodeAct** — [Using executable code as agent actions](https://proceedings.mlr.press/v235/wang24h.html "Executable Code Actions Elicit Better LLM Agents") · Xingyao Wang et al. (2024)
- **Voyager** — [Acquiring and reusing skills in Minecraft](https://openreview.net/forum?id=ehfRiF0R3a "Voyager: An Open-Ended Embodied Agent with Large Language Models") · Guanzhi Wang et al. (2024)
- **Code as Policies** — [Writing robot control programs from language](https://doi.org/10.1109/icra48891.2023.10160591 "Code as Policies: Language Model Programs for Embodied Control") · Jacky Liang et al. (2023)
- **ProgPrompt** — [Planning with available objects and actions](https://doi.org/10.1109/ICRA48891.2023.10161317 "ProgPrompt: Generating Situated Robot Task Plans using Large Language Models") · Ishika Singh et al. (2023)

</details>

<a id="observation-verification-and-recovery"></a>

<details>
<summary><strong>Observation, Verification and Recovery</strong> (6)</summary>

- **HarnessFix** — [Diagnosing harness faults from failed runs](https://arxiv.org/abs/2606.06324 "From Failed Trajectories to Reliable LLM Agents: Diagnosing and Repairing Harness Flaws") · Mengzhuo Chen et al. (2026)
- **VASO** — [Verifying skill behavior against specifications](https://arxiv.org/abs/2606.05395 "VASO: Formally Verifiable Self-Evolving Skills for Physical AI Agents") · Yunhao Yang et al. (2026)
- **RegenHarness** — [Testing robot harness updates before release](https://arxiv.org/abs/2609.27612 "RegenHarness: A Robot Agent Harness with Evidence-Gated Recursive Self-Improvement") · Kailin Wang et al. (2026)
- **AgentDevel** — [Tracking failures across agent releases](https://arxiv.org/abs/2601.04620 "AgentDevel: Reframing Self-Evolving LLM Agents as Release Engineering") · Di Zhang (2026)
- **AriGraph** — [Linking world knowledge to past events](https://doi.org/10.24963/IJCAI.2025/2 "AriGraph: Learning Knowledge Graph World Models with Episodic Memory for LLM Agents") · Petr Anokhin et al. (2025)
- **Reflexion** — [Reusing feedback without weight updates](https://doi.org/10.52202/075280-0377 "Reflexion: Language Agents with Verbal Reinforcement Learning") · Noah Shinn et al. (2023)

</details>

<a id="world-model-and-policy-improvement"></a>

<details>
<summary><strong>World Model and Policy Improvement</strong> (3)</summary>

- **WorldEvolver** — [Correcting world knowledge for planning](https://doi.org/10.18653/2026.findings-emnlp.2221 "Self-Evolving World Models for LLM Agent Planning") · Xuan Zhang et al. (2026)
- **CoMAP** — [Improving a world model and policy together](https://doi.org/10.18653/2026.emnlp-main.1200 "CoMAP: Co-Evolving World Models and Agent Policies for LLM Agents") · Youwei Liu et al. (2026)
- **RSI-Anything** — [Selecting actions and training data with world models](https://arxiv.org/abs/2610.13912 "RSI-Anything: Unlocking Recursive Self-Improvement with World Models") · Taoyong Cui et al. (2026)

</details>

<a id="harness-and-agent-revision"></a>

<details>
<summary><strong>Harness and Agent Revision</strong> (5)</summary>

- **SHAPER** — [Revising skills and how agents use history](https://arxiv.org/abs/2608.11350 "Self-Evolving Embodied Agents via Skill-Harness Evolution") · Peidong Wang et al. (2026)
- **Self-Harness** — [Revising the harness after recurring failures](https://arxiv.org/abs/2606.09498 "Self-Harness: Harnesses That Improve Themselves") · Hangfan Zhang et al. (2026)
- **RRSI** — [Constraining recursive harness updates](https://arxiv.org/abs/2609.24972 "RRSI: Regularized Recursive Self-Improvement of Agent Harnesses") · Peng Xia et al. (2026)
- **DarwinX** — [Selecting harness variants through regression tests](https://arxiv.org/abs/2608.07545 "DarwinX: Evolving Agent Harnesses Through Natural Selection") · Yifan Zhang et al. (2026)
- **DGM** — [Evolving coding agents through self-modification](https://openreview.net/forum?id=pUpzQZTvGY "Darwin Gödel Machine: Open-Ended Evolution of Self-Improving Agents") · Jenny Zhang et al. (2026)

</details>

<a id="recursive-self-improvement"></a>

<details>
<summary><strong>Recursive Self-Improvement</strong> (2)</summary>

- **Hyperagents** — [Revising both the agent and its updater](https://arxiv.org/abs/2603.19461 "Hyperagents") · Jenny Zhang et al. (2026)
- **STOP** — [An optimizer that rewrites itself](https://openreview.net/forum?id=46Zgqo4QIU "Self-Taught Optimizer (STOP): Recursively Self-Improving Code Generation") · Eric Zelikman et al. (2024)

</details>

---

## Datasets

| Dataset | Venue | Contents | Data |
| --- | --- | --- | --- |
| [4DCodeBench](https://arxiv.org/abs/2610.03715)<br>Ruihong Shen et al. | arXiv 2026 | Real videos and synthetic scenes | [Real data](https://huggingface.co/datasets/4DCodeBench/Dataset-Real-World) · [Synthetic data](https://huggingface.co/datasets/4DCodeBench/Dataset-Synthetic) |
| [Code4D](https://proceedings.mlr.press/v306/zhang26gk.html)<br>Yi Zhang et al. | ICML 2026 | Prompts and 4D scenes | [Resource](https://huggingface.co/datasets/AIGeeksGroup/Code4D) |
| [GameCode4D](https://arxiv.org/abs/2610.05033)<br>Wei Wu et al. | arXiv 2026 | Game prompts and Blender worlds | [Resource](https://huggingface.co/datasets/AIGeeksGroup/GameCode4D) |
| [SimCode4D](https://arxiv.org/abs/2610.17651)<br>Haoyu Zhang et al. | arXiv 2026 | Editable and runnable scenes | [Resource](https://huggingface.co/datasets/AIGeeksGroup/SimCode4D) |
| [CodeActInstruct](https://proceedings.mlr.press/v235/wang24h.html)<br>Xingyao Wang et al. | ICML 2024 | Code actions and observations | [Resource](https://huggingface.co/datasets/xingyaoww/code-act) |

## Benchmarks

| Benchmark | Venue | Task | Focus |
| --- | --- | --- | --- |
| [4DCodeBench](https://arxiv.org/abs/2610.03715)<br>Ruihong Shen et al.<br>[Project](https://4dcodebench.com/) · [Code](https://github.com/4DCodeBench/4DCodeBench) | arXiv 2026 | 4D reconstruction | Geometry, motion, appearance |
| [BlenderBench](https://doi.org/10.1007/978-3-032-37464-6_30)<br>Shaofeng Yin et al. | ECCV 2026 | Image to code | Reconstruction and editing accuracy |
| [BlenderGym](https://doi.org/10.1109/cvpr52734.2025.01731)<br>Yunqi Gu et al. | CVPR 2025 | Scene editing | Target scene match |
| [Code4D](https://proceedings.mlr.press/v306/zhang26gk.html)<br>Yi Zhang et al.<br>[Resource](https://huggingface.co/datasets/AIGeeksGroup/Code4D) | ICML 2026 | Text to 4D | Scene and motion fidelity |
| [CombatStateBench](https://arxiv.org/abs/2609.10540)<br>Zheng-Hui Huang et al. | arXiv 2026 | Game state and visuals | Entity count and state consistency |
| [CWMB](https://doi.org/10.52202/079017-1933)<br>Nicola Dainese et al. | NeurIPS 2024 | Model synthesis | Correctness and planning utility |
| [GameCode4D](https://arxiv.org/abs/2610.05033)<br>Wei Wu et al.<br>[Resource](https://huggingface.co/datasets/AIGeeksGroup/GameCode4D) | arXiv 2026 | Game generation | Visual quality and playability |
| [SimCode4D](https://arxiv.org/abs/2610.17651)<br>Haoyu Zhang et al.<br>[Resource](https://github.com/AIGeeksGroup/Code2Worlds-2/tree/main/benchmark/simcode4d_unified) | arXiv 2026 | Scene simulation | Task success and physical validity |
| [Text2World](https://doi.org/10.18653/v1/2025.findings-acl.1337)<br>Mengkang Hu et al. | Findings of ACL 2025 | Text to PDDL | Execution correctness |
| [GameDevBench](https://proceedings.mlr.press/v306/chi26a.html)<br>Wayne Chi et al. | ICML 2026 | Game development | Task completion and visual feedback |
| [LIBERO](https://doi.org/10.52202/075280-1939)<br>Bo Liu et al. | NeurIPS D&B 2023 | Lifelong robot learning | Task success and transfer |

## Related Surveys

| Survey | Authors | Venue |
| --- | --- | --- |
| [Agentic World Modeling](https://arxiv.org/abs/2604.22748 "Agentic World Modeling: Foundations, Capabilities, Laws, and Beyond") | Meng Chu et al. | arXiv 2026 |
| [Code as Agent Harness](https://arxiv.org/abs/2605.18747) | Xuying Ning et al. | arXiv 2026 |
| [A Survey of Self-Evolving Agents](https://openreview.net/forum?id=CTr3bovS5F "A Survey of Self-Evolving Agents: What, When, How, and Where to Evolve on the Path to Artificial Super Intelligence") | Huan-ang Gao et al. | TMLR 2026 |
| [Diving into Reliable Self-Evolving Agents](https://wkqdzkd.github.io/Awesome-Reliable-Self-Evolving-Agents/Diving_into_Reliable_Self-Evolving_Agents_A_Survey.pdf "Diving into Reliable Self-Evolving Agents: A Survey") · [Project](https://github.com/wkqdzkd/Awesome-Reliable-Self-Evolving-Agents) | Kaiqi Wang et al. | Preprints.org 2026 |
| [Video Generation Meets Agent Harness](https://arxiv.org/abs/2610.40191 "Video Generation Meets Agent Harness: Agentic Video Generation, Agentic World Modeling and Recursive Self-Improvement") | Liaoyuan Fan et al. | arXiv 2026 |
| [Geometry-Consistent Video World Models](https://doi.org/10.2139/ssrn.7420018 "Geometry-Consistent Video World Models: A Survey") · [Project](https://github.com/AIGeeksGroup/Awesome-GC-VWM) | Zida Yang et al. | SSRN 2026 |
| [3D Scene Generation](https://doi.org/10.1007/s11263-026-02999-6 "3D Scene Generation: A Survey") | Haozhe Xie et al. | IJCV 2026 |
| [Understanding World or Predicting Future?](https://doi.org/10.1145/3746449 "Understanding World or Predicting Future? A Comprehensive Survey of World Models") | Jingtao Ding et al. | ACM Computing Surveys 2025 |

---

## Citation

```bibtex
@misc{code2anything2026,
  author = {Xu, Ziyang and Wu, Wei and Zhang, Zeyu and Shao, Ling and Tang, Hao},
  title  = {{Code2Anything}: Agent Harness and World Model Co-Evolution},
  year   = {2026},
  url    = {https://aigeeksgroup.github.io/Code2Anything/}
}
```

## Contributing

Open an issue or pull request with the title, primary source, proposed category and any code or dataset links.
