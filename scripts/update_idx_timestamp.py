#!/usr/bin/env python3
"""Refresh IDX page timestamps after a successful listing-data import."""

import argparse
import re
from datetime import datetime
from pathlib import Path


SITE_ROOT = Path(__file__).resolve().parents[1]
IDX_PAGES = (
    Path("home-search/index.html"),
    Path("featured-listings/index.html"),
    Path("newpage/listing-detail-template.html"),
)
TIME_ELEMENT = re.compile(rb"<time\b(?P<attrs>[^>]*)>(?P<text>[^<]*)</time>")


def update_timestamp(html: bytes, timestamp: str) -> bytes:
    replacements = 0

    def replace_time(match: re.Match) -> bytes:
        nonlocal replacements
        attrs = match.group("attrs")
        if b"data-listing-updated-at" not in attrs:
            return match.group(0)

        attrs = re.sub(rb'\s+datetime="[^"]*"', b"", attrs)
        replacements += 1
        encoded_timestamp = timestamp.encode("ascii")
        return (
            b"<time"
            + attrs
            + b' datetime="'
            + encoded_timestamp
            + b'">'
            + encoded_timestamp
            + b"</time>"
        )

    updated = TIME_ELEMENT.sub(replace_time, html)
    if replacements == 0:
        raise ValueError("No data-listing-updated-at field found")
    return updated


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument(
        "--import-succeeded",
        action="store_true",
        help="confirm the listing-data transaction committed successfully",
    )
    args = parser.parse_args()
    if not args.import_succeeded:
        parser.error("only run after the listing-data transaction commits")

    timestamp = datetime.now().astimezone().isoformat(timespec="seconds")
    updates = []
    for relative_path in IDX_PAGES:
        path = SITE_ROOT / relative_path
        original = path.read_bytes()
        updates.append((path, update_timestamp(original, timestamp)))

    for path, content in updates:
        path.write_bytes(content)
        print("Updated {}".format(path.relative_to(SITE_ROOT)))


if __name__ == "__main__":
    main()
