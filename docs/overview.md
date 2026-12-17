---
slug: /
sidebar_label: Overview
---

# AI Development Factory

ADF helps one developer coordinate several coding tasks in a local Git project. You decide what counts as success, which work can run in parallel and when to accept a change.

Imagine a command-line tool that needs a new export format and a clearer error message. Two agents could work on those changes at the same time. How do you know which change broke a test? And what happens if both pass separately but fail together?

ADF gives each task a separate working directory and keeps its checks and review tied to the proposed change. A separate integration branch gives you a place to examine the combined result.

## Start here

1. [Follow two tasks through a workflow](walkthrough.md) to see how to split work and define acceptance criteria.
2. [Explore the architecture](architecture.md) to trace a run from the browser to a Git worktree.
3. [Review a change](review.md) to decide whether to accept it, request changes or investigate a stopped run.

## Availability

ADF is under development. [Project status](status.md) explains the current limits. The guide is public and the [application repositories](repositories.md) require access.
