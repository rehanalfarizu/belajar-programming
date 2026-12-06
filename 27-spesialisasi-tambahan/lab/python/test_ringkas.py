import unittest

from ringkas import ringkas


class RingkasTest(unittest.TestCase):
    def test_menggabung_dan_mengurutkan(self):
        self.assertEqual(list(ringkas("Z,1\nA,3\nA,4\n").items()), [("A", 7), ("Z", 1)])
        self.assertEqual(ringkas(""), {})

    def test_menolak_angka_negatif(self):
        with self.assertRaisesRegex(ValueError, "baris 2"):
            ringkas("A,2\nZ,-1")


if __name__ == "__main__":
    unittest.main()
