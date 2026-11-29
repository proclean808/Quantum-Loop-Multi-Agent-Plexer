# Quantum Loop workstation handoff — 2026-11-30
Prepared 2026-11-29. Principal: Jonathan. ChatGPT plugin is the interaction surface;
phones and workstation are execution nodes, not replacements for the plugin.

## Current implementation
Repo: proclean808/Quantum-Loop-Multi-Agent-Plexer
Branch: feat/council-memory-integration
S26 main dashboard: http://127.0.0.1:8792/
S26 relay: 8090; llama.cpp: 8808; Ollama: 11434.
The local dashboard leads on opening and runs a synthetic memory/model/relay loop.
Matrix: GET /api/matrix. Synthetic cloud test: POST /api/cloud-check.
Only A1 executes here. A2/B1/B2 are inventory rows, not remote execution adapters.
One cloud test at a time per runtime. No account-wide distributed scheduler yet.

## Observed blockers
- S26 cloud probe returned HTTP 401 on November 29: run ollama signin on that phone.
- S25 Ollama started and /api/version returned 0.40.15. Cloud probe returned 401. Startup is not yet supervised; Quantum Loop dashboard remains offline.
- Knox execution, Hermes/Obsidian connectivity and cloud-to-phone plugin adapter unverified.
- LiveKit offline; Joyce is not a prerequisite for the local loop.
- No paid plan purchase or automatic billing enabled by this setup.

## Models and roles
Muse Spark Open: Creator; Mistral Large 4: Analyst;
GLM-5.3: Engineer; DeepSeek V4.1 Flash: Reviewer.
These roles are routing proposals. Availability comes from Ollama's public catalog,
not proof that this account can invoke them. All phone cloud checks use :cloud aliases.
Cloud tests send only QL_CLOUD_OK prompts, never local project memory.

## Workstation bring-up
1. Install Git, Python 3, Node.js and Ollama from their official distributors.
2. Clone the existing GitHub repo and check out feat/council-memory-integration.
   If the phone commit has not been pushed, push it first; do not recreate the repo.
3. Run ollama signin on the workstation. Credentials stay on that machine.
4. Run python -m unittest discover -s tests -v and node --check quantum_loop/dashboard.js.
5. Run python -m quantum_loop.server --port 8792 then open http://127.0.0.1:8792/.
   The matrix currently identifies A1; assign a new workstation identity before production use.
   Local relay/llama must be installed separately or the local opening check will report failure.
6. Test one cloud model, then each additional role. Record exact IDs, outputs and timings.
7. Add authenticated host registration before routing work across machines.
   Do not expose the loopback dashboard directly to the internet.
8. Connect the existing ChatGPT plugin to an authenticated gateway; separately test
   browser controls, tenant isolation, persistence across restart and remote receipts.

## Capacity
Four contexts x four model assignments = 16 logical assignments, not 16 active executions.
Published Ollama concurrency: PAYG/Pro 3; Max/Team 10. Confirm account plan before raising limits.
Cloud prompts run remotely. Do not forward vault content without scoped permission.

## Sources
https://docs.ollama.com/cloud/models
https://ollama.com/api/tags
https://ollama.com/pricing
https://ollama.com/blog/fly-io-sprites

## Resume directive
Read this handoff, git status, and current receipts first. Preserve local edits.
Verify A1 cloud authentication, then bring B1 online; test Knox contexts individually.
Keep original plugin ID plugin_asdk_app_sites_def05937c85c8191847e0891e4a1710a.
Report actual results; never substitute catalog presence for execution evidence.
