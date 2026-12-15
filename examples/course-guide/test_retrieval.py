import unittest
from retrieval import chunk_words, format_context

class RetrievalTests(unittest.TestCase):
    def test_empty(self):
        self.assertEqual(chunk_words(""), [])
    def test_overlap(self):
        self.assertEqual(chunk_words("a b c d e f", 4, 2), ["a b c d", "c d e f"])
    def test_invalid(self):
        with self.assertRaises(ValueError):
            chunk_words("a b", 3, 3)
    def test_sources(self):
        self.assertEqual(format_context([(1, "text")]), "[P1] text")

if __name__ == "__main__":
    unittest.main()
