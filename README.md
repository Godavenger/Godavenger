<img src="./assets/hero.svg" width="100%" alt="Sharanya Mondal — AI/ML engineer in progress. A satellite passes over a winding river at sunset." />

I’m learning **computer vision and deep learning** by building tools that help me check what a model sees. If a river appears to move between two satellite images, has it changed course or are the images misaligned?

## Selected work

### [<img src="./assets/satquery.svg" width="45" height="36" align="absmiddle" alt="" />SatQuery AI](https://github.com/Godavenger/SatQuery-AI-SIH26167)

SatQuery compares satellite images from two dates and highlights what changed. It combines optical and radar data and shows the evidence behind its answers. The [project review](https://github.com/Godavenger/SatQuery-AI-SIH26167/blob/main/docs/PROJECT_REVIEW.md) explains how it handles image alignment and cloud cover.

`Python` `PyTorch` `Rasterio` `FastAPI`

### [<img src="./assets/driftcheck.svg" width="45" height="36" align="absmiddle" alt="" />driftcheck](https://github.com/Godavenger/driftcheck)

A Python CLI that checks live API responses against an OpenAPI spec. If a field changes from a number to a string, the [live report](https://godavenger.github.io/driftcheck/) shows which endpoint broke its contract.

`Python` `httpx` `JSON Schema` `pytest`

## How I learn

I start with a baseline, change one thing, and write down what improved and what broke. I’m also studying data structures and algorithms to understand the trade-offs in my code.

<details>
<summary><strong>Questions I’m working on</strong></summary>
<br />

<p><img src="./assets/learning-loop.svg" width="100%" alt="My learning cycle moves from study to experiments, building and refinement." /></p>

- How much does **cloud cover** change a model’s prediction?
- Can a more complex model beat a **simple baseline** on the same images?
- When should an AI system **decline to answer** because it lacks evidence?
- Which **data structure** saves time, and what does it cost in memory?

I use Python, PyTorch and scikit-learn for experiments and FastAPI to serve models. I track changes in Git and run pytest in GitHub Actions. [All 62 driftcheck tests passed](https://github.com/Godavenger/driftcheck/actions/runs/38216061128) on October 12, 2026.

</details>

## Building in the open

<a href="./data/activity.json"><img src="./assets/activity.svg" width="100%" alt="Weekly public GitHub contributions over the last 12 weeks. Open the chart data for the daily counts." /></a>

Each bar shows one week of [public contributions](https://github.com/Godavenger?tab=overview) over the last 12 weeks. [View daily counts](./data/activity.json).

Have a question about a project? [Email me](mailto:sharanyamondal9@gmail.com).
