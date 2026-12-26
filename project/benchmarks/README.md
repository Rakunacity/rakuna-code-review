# Independent review benchmark

Choose a prompt and copy its raw text.

- [Baseline](baseline.txt) runs one agent without skills.
- [Rakuna parallel](rakuna-parallel.txt) requests independent reviewers and records the loaded skill path, version and actual execution mode.

Compare the reported worktree root and commit IDs with the intended checkout. Keep absolute paths private and redact usernames before sharing reports.

1. Open a fresh session in a clean checkout of the test application. Confirm that the local `main` branch exists and the intended review branch is checked out.
2. Replace `<ABSOLUTE_REPOSITORY_PATH>` with the absolute path to that checkout. Keep this folder, prior reports and the answer key outside the review workspace.
3. Run one session at a time. Use the same commits, prompt and tool permissions across runs. When comparing reasoning settings, keep the model and context window fixed.
4. Record the model and settings displayed by the client, the merge base and HEAD, and any attempts to access previous sessions. Flag discrepancies with the model's self-report.
5. Save timing, token usage and cost from the client or provider when available. Record credits separately from USD. The prompt's time measurement ends before final report generation, so keep it separate from end-to-end duration.
