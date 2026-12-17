---
sidebar_label: Review guide
---

# Review a proposed change

Start with the task's acceptance criteria and the exact revision under review. Check that the diff, test results and review decision all refer to that revision.

## Decide what to do

| Observation | Next step |
| --- | --- |
| The diff is limited to the task and each criterion has evidence. | Accept the task for integration review. |
| Checks pass but a required case is missing. | Ask for a focused test that demonstrates the behavior. |
| The code changed after review. | Review the new diff and obtain fresh check results. |
| A run stopped during a Git operation. | Inspect the branch and working tree before retrying. The operation may already have taken effect. |
| Tasks pass separately but the combined branch fails. | Reproduce the interaction on the integration branch and hold the merge. |

## Look beyond a green check

In the [Bookcase example](walkthrough.md), a test that only checks the exit code will miss a partial export. Confirm that a failed command leaves standard output empty. Downstream programs may consume that output even if the user sees an error.

## Before sharing a report

Use a minimal fictional input and describe the expected and observed behavior. Keep source diffs, raw logs, credentials, local paths and screenshots of real projects out of public reports.
