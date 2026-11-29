"""Real, synthetic local verification; isolated from user sessions and memories."""
import hashlib
import threading
import uuid
from datetime import datetime, timezone
from quantum_loop import memory

_lock = threading.Lock()

def run(request_json, relay, llama):
    if not _lock.acquire(blocking=False):
        return {"status": "busy", "message": "A verification is already running."}
    run_id = "ql-lead-" + str(uuid.uuid4())
    steps = []
    try:
        text = "Synthetic verification: reply exactly LOOP_COMPLETE"
        written = memory.store(text, category="test", project=run_id, source="lead-first", event_id=run_id+"-input")
        restored = memory.recall(project=run_id)
        if len(restored) != 1 or restored[0]["event_id"] != written["event_id"]:
            raise ValueError("Memory read-back mismatch")
        steps.append({"participant":"memory","status":"verified","event_id":written["event_id"]})
        answer = request_json(llama+"/v1/chat/completions", {"model":"local","messages":[{"role":"user","content":"/no_think "+restored[0]["content"]}],"max_tokens":32,"temperature":0}, timeout=30)
        output = answer["choices"][0]["message"]["content"].strip()
        if output != "LOOP_COMPLETE":
            raise ValueError("Model did not return the expected verification marker")
        digest = hashlib.sha256(output.encode()).hexdigest()
        steps.append({"participant":"local model","status":"verified","output":output,"sha256":digest})
        event = {"session_id":run_id,"event_id":run_id+"-event","actor":"lead-first","slide":1,"note":"Synthetic model output sha256="+digest}
        receipt = request_json(relay+"/api/live/event",event)
        repeated = request_json(relay+"/api/live/event",event)
        session = request_json(relay+"/api/live/session/"+run_id)
        if not repeated.get("deduplicated") or len(session.get("receipts",[])) != 1:
            raise ValueError("Relay deduplication failed")
        receipt_id = receipt["record"]["receipt"]
        steps.append({"participant":"relay","status":"verified","receipt":receipt_id})
        result = {"status":"verified","run_id":run_id,"checked_at":datetime.now(timezone.utc).isoformat(),"steps":steps,"receipt":receipt_id,
                  "scope":"Local dashboard API, memory, model and relay. Other adapters are not certified by this test."}
        import json
        memory.store(json.dumps(result),category="receipt",project=run_id,source="lead-first",event_id=run_id+"-result")
        recovered = memory.recall(project=run_id,query=receipt_id)
        if len(recovered) != 1:
            raise ValueError("Final receipt read-back failed")
        return result
    except Exception as exc:
        return {"status":"failed","run_id":run_id,"checked_at":datetime.now(timezone.utc).isoformat(),"steps":steps,"error":str(exc)[:400]}
    finally:
        _lock.release()
