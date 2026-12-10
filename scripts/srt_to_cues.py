#!/usr/bin/env python3
"""Convert a reviewed SRT file into simple editable segment cues."""
import argparse
import json
import re
from pathlib import Path

TIME = re.compile(r"^(\d{2,}):(\d{2}):(\d{2})[,.](\d{3})$")


def seconds(value):
    match = TIME.fullmatch(value.strip())
    if not match:
        raise ValueError(f"Invalid SRT timestamp: {value}")
    hours, minutes, sec, millis = map(int, match.groups())
    if minutes > 59 or sec > 59:
        raise ValueError(f"Invalid SRT timestamp: {value}")
    return hours * 3600 + minutes * 60 + sec + millis / 1000


def parse_srt(content):
    content = content.lstrip('\ufeff').replace('\r\n', '\n').replace('\r', '\n').strip()
    if not content:
        raise ValueError('SRT contains no cues')
    cues = []
    for block in re.split(r'\n\s*\n', content):
        lines = block.splitlines()
        if len(lines) < 3 or not lines[0].strip().isdigit() or '-->' not in lines[1]:
            raise ValueError('Expected an SRT index, timestamp line and caption text')
        begin, end = lines[1].split('-->', 1)
        start, stop = seconds(begin), seconds(end)
        text = '\n'.join(lines[2:]).strip()
        if not text or stop <= start or (cues and start < cues[-1]['endSeconds']):
            raise ValueError('Cues need text and ordered, non-overlapping time ranges')
        cues.append({'id': f'C{len(cues)+1:03}', 'startSeconds': start, 'endSeconds': stop, 'text': text})
    return cues


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('srt', type=Path)
    parser.add_argument('output', type=Path)
    args = parser.parse_args()
    try:
        cues = parse_srt(args.srt.read_text(encoding='utf-8-sig'))
        with args.output.open('x', encoding='utf-8') as out:
            json.dump({'cues': cues}, out, indent=2, ensure_ascii=False)
            out.write('\n')
    except (OSError, ValueError) as error:
        parser.exit(1, f'{error}\n')
    print(f'Wrote {len(cues)} cues to {args.output}; review text and timing against the audio.')


if __name__ == '__main__':
    main()
