# Reachability and orphan chains

Identify runnable roots for each supported build, platform and distribution. Distinguish
application-local modules from published libraries, SDKs, shared workspaces, remote
services and schema contracts. Inspect package exports, publishing manifests, entry
points and consumers. A language export alone cannot establish public reachability.

Trace a path from a real root. Collapse mutually recursive groups and check incoming
edges from reachable code. Include namespace access, string lookup, re-exports,
generated bindings, templates, cross-language calls, CLI, decorators and DI.
For suspected orphans, simulate removal without editing. Follow outgoing edges and
mark a dependency only if every live incoming path disappears. Stop at shared,
dynamic, externally visible, effectful or unresolved nodes. Record the chain and
surviving references. A reachable import can have unused exports.

Use an iterative queue with a visited set. Stop at a fixed point or resource bound.
Report an unfinished frontier as unverified. After each authorized deletion, recompute
affected reachability from the current tree. Respect the global writer-round cap.
