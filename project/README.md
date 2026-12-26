# Rakuna project materials

- [Benchmark prompts](benchmarks/) and instructions for comparing review runs.
- [Project notes](notes/) for design decisions and open questions.
- [Marketing materials](marketing/) for public descriptions, demos and release announcements.

Keep the benchmark answer key and raw session logs outside the repository.

## Private review runs on macOS

From a trusted checkout run `bash project/benchmarks/prepare-macos.sh "/absolute/path/to/repository"`. This replaces your user-level skill, keeps the previous directory in `~/.copilot/skills-backup` and replaces your clipboard with a prompt containing the local path and actual commit IDs. It requires a clean Git root with a local main branch. Compare these IDs with your baseline. Use a new session and the same model settings for each run. The script does not start a review or send the prompt. Keep the clipboard contents private.

For a manual setup, replace the path and both revision placeholders in the benchmark prompt before submitting it. Keep the test project, answer key and completed prompts outside this repository.

After the review, run `node project/benchmarks/check-trace.cjs < private-report.txt` locally to check reported disposition arithmetic, duplicate aliases and missing rows. A balanced table cannot prove any reviewer ran, establish coverage or detect omitted claims hidden by incorrect totals.

### Compare single-context and parallel reviews

Append `solo trace` or `parallel trace` to the preparation command. The default stays `parallel trace`. Use `solo plain` to omit the trace appendix. Check a saved solo trace with `node project/benchmarks/check-trace.cjs --solo < private-report.txt`. Verify zero actual subagent launches in the host log as well.

Use a separate fresh session for each run, the same model, effort, revisions, active profile and trace setting. Keep one review per session. Record completion, any quota interruption, session credits and context occupancy separately. Context occupancy is a snapshot. Leave total usage unknown without aggregate counters. Compare cost only for comparable completed runs. Keep screenshots and results private.
