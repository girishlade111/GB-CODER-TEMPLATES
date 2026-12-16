import unittest
from helpers import compute_summary


class SummaryTests(unittest.TestCase):
    def test_summary_values(self) -> None:
        result = compute_summary([10.0, 20.0, 30.0])
        self.assertEqual(result["count"], 3)
        self.assertEqual(result["mean_ms"], 20.0)


if __name__ == "__main__":
    unittest.main()
