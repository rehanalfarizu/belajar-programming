import unittest
from pathlib import Path

from baca import read_config


class KonfigurasiTest(unittest.TestCase):
    def test_data_layanan(self):
        config = read_config(Path(__file__).with_name("latihan.yml"))
        self.assertIsInstance(config, dict)
        self.assertEqual(config, {
            "service": "inventaris",
            "health": {"path": "/status", "retries": 3},
            "checks": ["format", "smoke"],
        })
        self.assertIs(type(config["health"]["retries"]), int)


if __name__ == "__main__":
    unittest.main()
