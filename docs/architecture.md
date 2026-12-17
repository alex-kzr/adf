# Architecture

ADF separates the decisions a developer makes in the browser from the processes that modify a Git checkout.

## How a run moves through ADF

| Component | Responsibility |
| --- | --- |
| Web interface | The developer defines tasks, edits a workflow and inspects progress. |
| API | Validates inputs and records the selected project, workflow version and execution limits. |
| Orchestrator | Follows the workflow graph, waits for decisions and tracks progress at checkpoints. |
| Runtime worker | Prepares worktrees, invokes coding tools, runs project checks and reports outcomes. |

The React and TypeScript editor describes a workflow as a graph of steps and dependencies. The FastAPI backend validates the graph. The orchestrator uses LangGraph to execute supported steps. A saved workflow version lets a reviewer identify the plan a run followed even after the draft changes.

## What stays separate

**Task files.** A Git worktree gives each parallel task its own checkout. Worktrees share repository history. They do not isolate network access, external services or every process on the machine.

**Progress and delivery.** PostgreSQL stores durable state. Redis Streams carries work between components. A delivered message alone cannot tell you whether a change passed review.

**Implementation and review.** A developer proposes a change. A reviewer evaluates a particular revision. Integration brings accepted changes together on a separate branch where their interactions can be checked.

## Where tools run

The target setup uses Windows with WSL2 and Docker Compose. The worker runs in Linux and calls coding tools through adapters, including Codex and Claude Code. Local coordination does not imply offline inference. Check what a provider receives before using it with sensitive code.

See the [repository map](repositories.md) for component ownership.
