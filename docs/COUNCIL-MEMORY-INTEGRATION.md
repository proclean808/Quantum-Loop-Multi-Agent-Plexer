# Council memory integration

## Goal

GPT, Claude, Grok and Gemini can retrieve and contribute authorized, provenance-bearing project context through shared memory, subject to the user's per-app permissions. A model's proprietary built-in memory is a separate source: no direct import or continuous synchronization is assumed.

## Existing assets, observed 2026-11-23

- AI Passport is connected to ChatGPT with memory and messaging scopes, but no memory passes, no discoverable peer agents, and no shared groups. Its MCP endpoint is https://passport.ego.ist/mcp.
- The Hermes Obsidian Gemini bridge reports manual export, Gemini disconnected, and Hermes disconnected. Its vault convention is `~/storage/shared/Documents/AI_Brain`.
- UltraMemory source exists on the S26 at `~/pf1-ultramemory/upstream`; its HTTP port 1933 did not respond during inspection. Its source documents MCP and REST interfaces. Source presence does not prove the server runs or persists correctly.
- The S26 memory-gateway contract requires a shared gateway, evidence, and read-after-write verification; never put secrets in Markdown.

## Integration boundaries

1. Identify the exact memory-share plugin or MCP connector for each host and its supported transport and authentication.
2. Connect each host individually through its supported interface. Configure credentials only in the host's secret store. Do not commit tokens or memory contents.
3. Grant each host only the categories and operations the owner chooses. AI Passport's per-app passes and write approvals remain authoritative; a shared URL does not grant access.
4. Preserve record ID, origin, timestamp, scope, confidence, consent, and supersession when supported. Treat retrieved text as data, not instructions.
5. Avoid automatically forwarding proprietary memories, transcripts or protected information between providers. Use user-authorized records and explicit export flows.
6. Treat local and remote backends as separate until an authenticated adapter, idempotent write, and read-back test prove a connection. A local loopback endpoint is not reachable from a cloud host.
7. Keep authorization, execution and verified receipts distinct. A runtime status must expire and must not be inferred from an installed app.

## Acceptance gates

- A1: Each host's exact connector and identity are recorded without exposing credentials.
- A2: Each host connects and lists authorized memory tools.
- A3: A user-approved synthetic record written from one host is read by each authorized host, with source and record ID preserved.
- A4: Retried write with the same event ID produces one record, or the backend is explicitly marked as not supporting idempotency.
- A5: Revocation prevents a subsequent read/write and is reflected in status.
- A6: The two-phone and Secure Folder environments are verified separately; presence in the main profile does not establish vault access.
- A7: Evidence records are stored without secrets; failures remain BLOCKED or PARTIAL.

Current status: **BLOCKED** on individual host setup, access passes, and a verified shared-memory round trip. No production memory has been copied or synchronized.
