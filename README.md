# AI Development Factory

ADF is a local, single-user application for coordinating coding agents. You define a task, choose the checks it must pass and review the result before integrating it. Parallel tasks work in separate Git worktrees.

**[Read the guide](https://alex-kzr.github.io/adf/)** · [Example workflow](docs/walkthrough.md) · [Architecture](docs/architecture.md) · [Review guide](docs/review.md) · [Project status](docs/status.md)

ADF is under development. This repository contains the documentation website. It does not include an installable distribution of ADF.

## Repositories

Only the documentation is public. The implementation links require access and may return a 404 when opened without permission.

| Repository | Purpose |
| --- | --- |
| [adf](https://github.com/alex-kzr/adf) | Public guide and site source |
| [adf-meta](https://github.com/alex-kzr/adf-meta) | Project coordination and shared specifications |
| [adf-web](https://github.com/alex-kzr/adf-web) | User interface and workflow editor |
| [adf-api](https://github.com/alex-kzr/adf-api) | Project configuration and run controls |
| [adf-orchestrator](https://github.com/alex-kzr/adf-orchestrator) | Workflow execution and checkpoints |
| [adf-runtime-worker](https://github.com/alex-kzr/adf-runtime-worker) | Agent execution, checks and Git operations |

## Preview the documentation

With Node.js 24.14.0 and npm installed, run these commands in the repository root.

```sh
npm ci --ignore-scripts
npm start
```

Run `npm run build` to check site links and generate the static site. GitHub Actions publishes the site from `main`. The build requires no access to the application repositories.
