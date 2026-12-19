import json
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch

import indexnow


class IndexNowTest(unittest.TestCase):
    def setUp(self):
        tmp = tempfile.TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        self.state = Path(tmp.name) / "state.json"
        self.key = Path("public/indexnow.txt").read_bytes()

    def test_incremental_submission_and_retry(self):
        home = indexnow.ROOT
        zh = home + "zh/"
        docs = home + "docs/"
        pages = {home: "en", zh: "zh"}
        with (patch.object(indexnow, "fetch", return_value=self.key),
              patch.object(indexnow, "snapshot", return_value=pages),
              patch.object(indexnow, "submit") as submit):
            indexnow.notify(self.state)
            self.assertEqual(submit.call_args.args[1], [home, zh])
            indexnow.notify(self.state)
            submit.assert_called_once()

            del pages[zh]
            pages[docs] = "added"
            submit.side_effect = OSError("offline")
            with self.assertRaises(OSError):
                indexnow.notify(self.state)
            self.assertIn(zh, json.loads(self.state.read_text()))

            submit.side_effect = None
            indexnow.notify(self.state)
            self.assertEqual(submit.call_args.args[1], [docs, zh])
            pages[home] = "edited"
            indexnow.notify(self.state)
            self.assertEqual(submit.call_args.args[1], [home])

    def test_invalid_deployment_does_not_submit(self):
        with patch.object(indexnow, "submit") as submit:
            for responses in ([b"wrong key"], [self.key, b"<sitemapindex/>"]):
                with patch.object(indexnow, "fetch", side_effect=responses):
                    with self.assertRaises(ValueError):
                        indexnow.notify(self.state)
            submit.assert_not_called()
            self.assertFalse(self.state.exists())

    def test_indexnow_request(self):
        with patch.object(indexnow, "urlopen") as send:
            response = send.return_value.__enter__.return_value
            response.url = indexnow.ENDPOINT
            for status in (200, 202):
                response.status = status
                indexnow.submit("examplekey", [indexnow.ROOT])
                request = send.call_args.args[0]
                self.assertEqual(request.get_method(), "POST")
                self.assertEqual(json.loads(request.data), {
                    "host": "zetatype.com",
                    "key": "examplekey",
                    "keyLocation": "https://zetatype.com/indexnow.txt",
                    "urlList": ["https://zetatype.com/"],
                })
