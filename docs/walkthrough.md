---
sidebar_label: Example workflow
---

# Run two tasks in parallel

This fictional example uses a command-line reading list called Bookcase. The goal is to let readers export their lists and understand why a file failed to open.

## 1. Define the work

Give each task a result that a reviewer can verify without seeing the other task.

| Task | Acceptance criteria | Evidence |
| --- | --- | --- |
| Export a list as CSV | Include a header, preserve title order and quote titles containing commas. | Parse the export and compare the records with the input. |
| Explain a missing file | Name the missing file, write the message to standard error and return a nonzero exit code. | Run the command with a missing input and inspect both output streams and the exit code. |

Both changes can start from the same revision if the export logic and input handling are independent. If both require a change to the same argument parser, make that change a prerequisite and review it first.

## 2. Choose checks and roles

Register the project checks that should pass on **each task individually**. A test that expects both features belongs in the combined review. Otherwise a correct CSV implementation could fail because the error message has yet to change.

Assign a developer to implement the task and a separate reviewer to evaluate it. Limit the files the developer can change to the scope of the task. Validate the workflow and select a published version for the run.

## 3. Inspect the results

Each task runs in its own Git worktree. For the export task, try a title containing a comma. A valid result might look like this.

```csv
title,year
"Maps, Old and New",2024
Field Notes,2025
```

If the parser returns three fields for the first record, request a fix and a regression test. The missing-file task can still proceed independently.

## 4. Check the combination

Once both changes pass their own reviews, test the interaction on the integration branch. Request a CSV export from a missing input file. Expect a failure message on standard error and **no partial CSV header** on standard output.

That last check can catch a bug neither individual test exposed. Use the [review guide](review.md) to decide what to do next.
