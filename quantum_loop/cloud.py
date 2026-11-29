"""Bounded Ollama cloud checks. Secrets remain in the local Ollama service."""
import json, threading, urllib.request, urllib.error, uuid
from datetime import datetime, timezone
from quantum_loop import memory
MODELS = {"muse-spark-open:cloud":"Creator", "mistral-large-4:cloud":"Analyst",
          "glm-5.3:cloud":"Engineer", "deepseek-v4.1-flash:cloud":"Reviewer"}
_gate = threading.Lock()
def matrix():
    return {"version":"0.1.0","principal":"user","concurrency":1,
      "concurrency_note":"One cloud test at a time on this runtime; account-wide scheduling is not implemented.",
      "contexts":[
       {"id":"A1","host":"S26 main","state":"local_runtime","executable_here":True},
       {"id":"A2","host":"S26 Knox","state":"not_verified","executable_here":False},
       {"id":"B1","host":"S25 main","state":"ollama_online_auth_required_dashboard_offline_at_2026-11-29T22:48Z","executable_here":False},
       {"id":"B2","host":"S25 Knox","state":"not_verified","executable_here":False}],
      "models":[{"id":k,"role":v,"state":"catalog_listed_not_execution_verified"} for k,v in MODELS.items()],
      "receipts":memory.recall(project="quantum-loop-cloud-checks",limit=12)}
def check(payload, ollama):
    model=payload.get("model")
    if model not in MODELS: raise ValueError("Choose a configured cloud model")
    if payload.get("context","A1") != "A1": raise ValueError("This runtime controls A1 only; remote contexts require verified adapters")
    if not _gate.acquire(blocking=False): return {"status":"busy","error":"A cloud check is already running"}
    result={"id":"ql-cloud-"+str(uuid.uuid4()),"model":model,"context":"A1",
            "checked_at":datetime.now(timezone.utc).isoformat(),"status":"failed"}
    try:
        request=urllib.request.Request(ollama+"/api/chat",data=json.dumps({
          "model":model,"messages":[{"role":"user","content":"Reply exactly QL_CLOUD_OK"}],
          "stream":False,"think":False,"options":{"num_predict":32}}).encode(),
          headers={"Content-Type":"application/json"})
        with urllib.request.urlopen(request,timeout=45) as r: answer=json.load(r)
        content=answer.get("message",{}).get("content","").strip()
        result.update(status="verified" if content=="QL_CLOUD_OK" else "unexpected_output",
                      response=content[:200],returned_model=answer.get("model"),
                      eval_count=answer.get("eval_count"))
    except urllib.error.HTTPError as exc:
        result.update(status="authentication_required" if exc.code==401 else "provider_error",
                      http_status=exc.code,error="Sign in to Ollama on this host." if exc.code==401 else "Provider rejected the request; check plan, quota and model availability.")
    except Exception as exc: result.update(status="unavailable",error=type(exc).__name__)
    finally: _gate.release()
    memory.store(json.dumps(result),category="receipt",project="quantum-loop-cloud-checks",
                 source="ollama-cloud-adapter",event_id=result["id"])
    return result
