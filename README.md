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
