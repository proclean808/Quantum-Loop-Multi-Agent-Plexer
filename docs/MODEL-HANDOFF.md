# Quantum Loop — model handoff

Snapshot: 2026-11-23 Pacific. This is a bounded project briefing, not evidence of live capabilities or authorization to access private data.

## Objective

Quantum Loop Multi-Agent Plexer Plugin is a creator-controlled, plugin-based environment in which a council collaborates to design, build, test and package interactive experiences. The initial use case converts a business's authorized website and digital footprint into a branded, actionable experience. Joyce can act as host, concierge or tutor. An initial Slice-workflow open-source alternative is proposed; verify the intended source and all applicable licenses before reusing code.

A website may be hosted separately while Joyce or other components run on a phone, laptop, desktop or cloud service. A reachable control/signaling channel and separate WebRTC media connectivity are both required. Media synchronization, billing, cloud phones, plugins and production-grade access controls are planned, not verified.

## Initial test scope

Start with ChatGPT + Claude, not the full council. The user's kickoff brief defines one complete observable loop on one phone as the first proof. Capture trigger, first surface, each handoff and the result. The two-phone division, vault participation and simultaneous capacity are open. Twelve council seats with four proposed instances each is a 48-slot design, not a verified deployment.

## Observations

- On Nov 23, ChatGPT's AI Passport connection reported zero memory passes and no discoverable peer agents. The owner's project-memory access request was pending.
- Claude Code on both phones has the AI Passport MCP endpoint configured but reported that authentication was required. This does not establish Claude's connection or shared memory.
- On the S26, `~/livekit-gemini-fireflies/sync_relay.py` ran on loopback port 8090 and returned a deduplicated event in the smoke test. Its endpoints lack authentication and its CORS policy permits all origins; do not expose it publicly.
- Ollama responded locally on the S26. A local llama.cpp test on the S25 returned a response. Recheck before relying on either.
- S26 LiveKit did not listen on port 7880. The original example secret was too short; a separate loopback configuration with a generated secret also failed to open the port. The actual cause is unconfirmed. The original .env was preserved. The running relay still uses the old local credentials and does not match the separate test configuration.
- The S26 project did not have a configured GOOGLE_API_KEY or FIREFLIES_API_KEY in its .env at the last check. Joyce's agent code references Gemini realtime audio and a Fireflies meeting-context bridge. Neither live voice nor Fireflies integration has passed end-to-end verification.
- The five council apps were found in both main phone profiles. Android denied ADB access to both Secure Folder profiles; their app contents and connections remain unknown.
- Configurations and statuses are point-in-time. Confirm actual device identity, permissions, process health and exact repository revision before executing.

## First shared-memory gate

1. Obtain the owner's AI Passport project-memory pass and authenticate Claude's own connection through its supported user interface.
2. List tools and confirm each host identity and allowed scope. Never assume the same pass applies to both.
3. With user authorization, write one synthetic, non-sensitive record, approve it if the provider requires that step, then read it back from the other host. Reverse direction if supported.
4. Record provider, record ID, origin, timestamps, observed output and permission scope. Test revocation and duplicate behavior when supported. Do not claim full access to either model's native memories.

## Joyce gate

Diagnose the actual LiveKit startup issue; do not assume netlink. Confirm the agent and token service use matching credentials without exposing them. Add the voice provider credential through an appropriate secret mechanism. Verify one room join and two-way audio from the intended browser. Only then test remote website connection with secure signaling, WebRTC media and least-privilege tokens. Keep test services private until authentication is implemented.

## Working rules

Distinguish observed, proposed, executed and verified. User-approved scope is not evidence of access. Do not copy secrets, PINs, tokens or real private memories into the repository. Keep existing user work intact. Provide evidence for claims, record unresolved blockers, and avoid describing mock UI or placeholder endpoints as live integrations.

## Model briefing prompt

Read this file and the current repository state. Identify your actual runtime and accessible tools. Work only on the first ChatGPT–Claude shared-memory gate or an explicitly assigned follow-up. Return your changes, verification evidence, and blockers. Do not expand the model roster or claim a working integration without a successful test.
