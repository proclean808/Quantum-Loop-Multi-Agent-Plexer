# Quantum Loop Multi-Agent Plexer

PlatFormula.One's planned council and device orchestration hub.

## Scope

- Twelve council members; first six: GPT, Gemini, Grok, Claude, Mistral, and the local Ollama / llama.cpp lane.
- Two physical phones, their Secure Folder profiles, and two proposed cloud-phone nodes.
- A dynamic control surface for council lanes, device status, relay activity, credits, and evidence receipts.
- Shared tool interfaces with explicit authorization, event deduplication, and independently verifiable results.

## Current state

This repository is an initial project scaffold, not a working implementation. The five hosted council apps were observed in the primary profiles of both phones. The S25 local llama.cpp server answered a test prompt; Ollama responded on both phones at the last check. Secure Folder app installation was blocked by Android permissions. Cloud nodes and council integrations remain unverified. Runtime status is point-in-time and must be rechecked.

No credentials, device access tokens, billing data, or private receipts belong in this repository.

## Next milestones

1. Inventory existing relay and MCP code before integrating it.
2. Define authenticated node identity, capability discovery, and short-lived grants.
3. Implement event IDs, deduplication, receipts, and verifiable status.
4. Connect council adapters and test each provider independently.
5. Build the Quantum Loop dashboard and connect verified backend data.

## Local dashboard

On the S26 Termux host, start the existing sync relay separately and then run:

```sh
python -m quantum_loop.server
```

Open http://127.0.0.1:8788 on that same phone. The dashboard checks loopback Ollama, LiveKit's listening port, and the existing relay; it can send a test event and request a response from a locally available Ollama model. Memory status is explicitly unverified, and LiveKit port availability is not proof of a working voice session.

The dashboard is a local development surface, not a publicly deployable server. The existing relay has unauthenticated endpoints and permissive CORS; do not expose it or the dashboard through a public tunnel. ChatGPT/Claude memory and the remote model adapters are not wired by this dashboard. The process runs only while its host session remains active; no restart or background persistence is configured.

## Local memory prototype

The dashboard can explicitly store and search project records in a SQLite file on the current phone. Each record includes a source, timestamp and payload hash; duplicate event IDs are detected. The user can opt in to include up to five recent local project records in a local-model request. The database is outside the repository.

This is a local prototype: it does not connect AI Passport, ChatGPT, Claude, the other phone, or a hosted website. Local HTTP endpoints have no application authentication; do not store sensitive records or expose the service over a network. A verified authenticated shared-memory connection remains outstanding.
