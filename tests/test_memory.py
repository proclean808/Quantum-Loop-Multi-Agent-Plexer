import tempfile
import unittest
from pathlib import Path
from quantum_loop import memory

class MemoryTests(unittest.TestCase):
    def test_store_recall_idempotency_and_scope(self):
        with tempfile.TemporaryDirectory() as d:
            db=Path(d)/"memory.sqlite3"
            first=memory.store("synthetic blue lantern", project="alpha",event_id="one",path=db)
            again=memory.store("synthetic blue lantern", project="alpha",event_id="one",path=db)
            self.assertFalse(first["deduplicated"])
            self.assertTrue(again["deduplicated"])
            self.assertEqual(memory.recall("LANTERN", project="alpha",path=db)[0]["event_id"],"one")
            self.assertEqual(memory.recall("lantern", project="other",path=db),[])
            with self.assertRaises(ValueError):
                memory.store("changed",project="alpha",event_id="one",path=db)
            self.assertEqual(db.stat().st_mode & 0o777, 0o600)

if __name__ == "__main__": unittest.main()
