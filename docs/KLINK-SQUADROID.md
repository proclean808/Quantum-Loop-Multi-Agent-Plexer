# K-link Linux S-Quadroid

Creator authorization governs Quantum Loop. KERNEL supplies a cloud Chromium execution adapter. Four assignable contexts (A1/A2/B1/B2) represent the two phone main environments and their Secure Folders; they are not four independent physical computers or verified parallel capacity.

## Installed and observed

S26 existing Debian container: dedicated `klink` user, Kernel CLI 0.55.0 and websocat 1.14.1 at `/usr/local/bin`, existing SSH client. Both binaries ran successfully. PRoot user separation is not a hardware security boundary or Knox provisioning.

Kernel binary SHA256: `eeed19f400d4a8df5aa338fc58b9d0940af2097b206c6e3e963d59964fa10aef`
Websocat binary SHA256: `711a69576a2ff473fb01a90ffafb571c2ed019e55479d7ae71b12c2eadeb7011`

The connected KERNEL browser loaded the hosted Quantum Loop page and successfully selected its Apply filter. See `integrations/klink/hosted-browser-receipt.json`. This verifies hosted browser interaction only. The temporary browser was deleted after testing.

## Private bridge activation

1. On S26 open an interactive Termux terminal and enter `proot-distro login --user klink debian`.
2. Run `kernel login --project p40c3q6ib5kvtzpp1fuaxut4` and finish the provider authorization. Remote noninteractive attempts did not complete authentication; no usable login URL was produced. ChatGPT connector authorization does not automatically authenticate this Linux account.
3. Create a fresh KERNEL browser session. Use its current session ID with `scripts/klink-connect.sh` from Linux (copy this script into the Linux account if the repository is not mounted there).
4. Keep that SSH process alive. In that KERNEL browser visit `http://127.0.0.1:8792/api/status`. The reverse forward maps the browser VM loopback to the phone loopback. Do not expose the phone control port publicly.
5. Verify the response belongs to the S26 and open the local dashboard through the same browser. Execute a synthetic loop and retain its receipt. The relay was offline at the latest check; repair and verify it before claiming a full loop pass.
6. End the SSH connection and verify the local dashboard is no longer reachable from the cloud browser. Delete the test browser.

The launcher was syntax-checked; the authenticated tunnel remains unexecuted. No tokens, CDP credentials or passwords are stored in this repository.

## Workstation and remaining contexts

PF1-Server access is pending; the owner expects availability the following morning. Nothing has been installed or tested on that workstation. Once connected, install the official Linux CLI and websocat, authenticate a dedicated account, and repeat the private bridge tests against its own local service. Do not reuse a phone localhost address as a workstation service.

A2 and B2 require independent proof inside Secure Folder. B1 requires its own Linux tools, authorization and tunnel test. Four contexts define routing identities, not a measured throughput multiplier. Capacity requires concurrent workload and recovery evidence.
