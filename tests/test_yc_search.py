import io,json,unittest
from unittest.mock import patch
from quantum_loop import server

class SearchTests(unittest.TestCase):
    def setUp(self):
        server._yc_cache.update(data=None,loaded_at=0)
    def test_search_batch_and_escaping(self):
        records=[{"name":"Acme Voice","one_liner":"voice agents","batch":"W24","slug":"acme-voice"},{"name":"Other","one_liner":"robots","batch":"S25","slug":"other"}]
        with patch("quantum_loop.server.urllib.request.urlopen",return_value=io.BytesIO(json.dumps(records).encode())):
            result=server.search_yc("voice","W24")
        self.assertEqual(result["total"],1)
        self.assertEqual(result["results"][0]["slug"],"acme-voice")
        self.assertEqual(server.search_yc("voice","S25")["total"],0)
    def test_validation(self):
        with self.assertRaises(ValueError): server.search_yc("a"*201)
        with self.assertRaises(ValueError): server.search_yc("voice",limit=0)

if __name__=="__main__": unittest.main()
