"""Explicitly saved, device-local project memory."""
import hashlib
import json
import os
import sqlite3
import uuid
from datetime import datetime, timezone
from pathlib import Path

DEFAULT_DB = Path.home() / ".local" / "share" / "quantum-loop" / "memory.sqlite3"

def _connect(path):
    path = Path(path)
    path.parent.mkdir(mode=0o700, parents=True, exist_ok=True)
    conn = sqlite3.connect(path, timeout=10)
    os.chmod(path, 0o600)
    conn.execute("""CREATE TABLE IF NOT EXISTS memory (
        event_id TEXT PRIMARY KEY, project TEXT NOT NULL, category TEXT NOT NULL,
        content TEXT NOT NULL, source TEXT NOT NULL, created_at TEXT NOT NULL,
        payload_hash TEXT NOT NULL
    )""")
    conn.commit()
    return conn

def store(content, category="project", project="quantum-loop", source="dashboard",
          event_id=None, path=DEFAULT_DB):
    values = (content, category, project, source)
    if any(not isinstance(x, str) or not x.strip() for x in values):
        raise ValueError("content, category, project and source must be non-empty")
    if len(content) > 4000 or any(len(x) > 100 for x in values[1:]):
        raise ValueError("memory field too long")
    event_id = event_id or str(uuid.uuid4())
    if not isinstance(event_id, str) or not 1 <= len(event_id) <= 100:
        raise ValueError("invalid event id")
    content, category, project, source = (x.strip() for x in values)
    digest = hashlib.sha256(json.dumps([project, category, content, source],
                            ensure_ascii=False, separators=(",", ":")).encode()).hexdigest()
    created = datetime.now(timezone.utc).isoformat()
    with _connect(path) as conn:
        row = conn.execute("SELECT payload_hash FROM memory WHERE event_id=?", (event_id,)).fetchone()
        if row:
            if row[0] != digest:
                raise ValueError("event id already exists with different content")
            return {"event_id":event_id, "deduplicated":True, "sha256":digest}
        conn.execute("INSERT INTO memory VALUES (?,?,?,?,?,?,?)",
                     (event_id, project, category, content, source, created, digest))
    return {"event_id":event_id, "deduplicated":False, "sha256":digest, "created_at":created}

def recall(query="", project="quantum-loop", limit=20, path=DEFAULT_DB):
    if not isinstance(query, str) or len(query) > 500:
        raise ValueError("invalid query")
    if not isinstance(project, str) or not project.strip() or len(project) > 100:
        raise ValueError("invalid project")
    if type(limit) is not int or not 1 <= limit <= 50:
        raise ValueError("limit must be 1–50")
    with _connect(path) as conn:
        rows=conn.execute("""SELECT event_id,project,category,content,source,created_at,payload_hash
          FROM memory WHERE project=? AND instr(lower(content),lower(?))>0
          ORDER BY created_at DESC LIMIT ?""", (project.strip(), query.strip(), limit)).fetchall()
    keys=("event_id","project","category","content","source","created_at","sha256")
    return [dict(zip(keys,row)) for row in rows]
