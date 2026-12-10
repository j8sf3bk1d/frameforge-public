import unittest
from srt_to_cues import parse_srt

class SrtTests(unittest.TestCase):
    def test_parses_crlf_and_multiline(self):
        self.assertEqual(parse_srt('1\r\n00:00:00,250 --> 00:00:01,500\r\nHello\r\nworld\r\n')[0],
            {'id': 'C001', 'startSeconds': .25, 'endSeconds': 1.5, 'text': 'Hello\nworld'})

    def test_rejects_bad_and_overlapping_times(self):
        for text in ['', '1\n00:00:61,000 --> 00:01:02,000\nBad',
                     '1\n00:00:00,000 --> 00:00:02,000\nOne\n\n2\n00:00:01,000 --> 00:00:03,000\nTwo']:
            with self.assertRaises(ValueError): parse_srt(text)

if __name__ == '__main__': unittest.main()
