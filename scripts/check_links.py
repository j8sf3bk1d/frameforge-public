#!/usr/bin/env python3
"""Check local Markdown links in this starter with the Python standard library."""
from pathlib import Path
import os
import re
import sys
from urllib.parse import unquote, urlsplit

ROOT = Path(__file__).resolve().parent.parent
LINK = re.compile(r"!?\[[^\]]*\]\(([^)]+)\)")
errors = []
files = []
for directory, dirs, names in os.walk(ROOT):
    dirs[:] = [d for d in dirs if d not in {".git", "node_modules", "out"}]
    files.extend(Path(directory) / name for name in names if name.endswith(".md"))
files.sort()
for file in files:
    if ".git" in file.parts:
        continue
    for raw in LINK.findall(file.read_text(encoding="utf-8")):
        target = raw.strip().split(maxsplit=1)[0].strip("<>")
        parsed = urlsplit(target)
        if parsed.scheme or parsed.netloc or not parsed.path:
            continue
        path = (file.parent / unquote(parsed.path)).resolve()
        if not path.is_relative_to(ROOT) or not path.exists():
            errors.append(f"{file.relative_to(ROOT)}: {target}")

if errors:
    print("Broken or out-of-repository links:")
    print("\n".join(errors))
    sys.exit(1)
print(f"Local links checked in {len(files)} Markdown files.")
