"""Notify IndexNow of changes to the deployed Astro sitemap's pages."""

import hashlib
import json
import sys
from pathlib import Path
from urllib.request import Request, urlopen
from xml.etree import ElementTree

HOST = "zetatype.com"
ROOT = f"https://{HOST}/"
KEY_URL = ROOT + "indexnow.txt"
ENDPOINT = "https://api.indexnow.org/indexnow"
HEADERS = {"User-Agent": "ZetaSite/1.0 (+https://github.com/lxbme/zeta-site)"}


def fetch(url):
    if not url.startswith(ROOT):
        raise ValueError(f"Unexpected sitemap URL: {url}")
    with urlopen(Request(url, headers=HEADERS), timeout=20) as response:
        if response.status != 200 or response.url != url:
            raise ValueError(f"Unexpected response for {url}: {response.status} {response.url}")
        return response.read()


def locations(url, entry):
    xml = ElementTree.fromstring(fetch(url))
    urls = {loc.text for loc in xml.findall(f"{{*}}{entry}/{{*}}loc")}
    if not urls:
        raise ValueError(f"Empty or invalid sitemap: {url}")
    return urls


def snapshot():
    pages = set()
    for sitemap in locations(ROOT + "sitemap-index.xml", "sitemap"):
        pages.update(locations(sitemap, "url"))
    return {url: hashlib.sha256(fetch(url)).hexdigest() for url in sorted(pages)}


def submit(key, urls):
    payload = {"host": HOST, "key": key, "keyLocation": KEY_URL, "urlList": urls}
    request = Request(
        ENDPOINT,
        data=json.dumps(payload).encode(),
        headers={**HEADERS, "Content-Type": "application/json"},
    )
    with urlopen(request, timeout=30) as response:
        if response.status not in (200, 202) or response.url != ENDPOINT:
            raise ValueError(f"Unexpected IndexNow response: {response.status} {response.url}")
        print(f"IndexNow HTTP {response.status}: {', '.join(urls)}")


def notify(state):
    key = Path("public/indexnow.txt").read_text().strip()
    if not key or fetch(KEY_URL).decode().strip() != key:
        raise ValueError("The live IndexNow verification file does not match this deployment")

    previous = json.loads(state.read_text()) if state.exists() else {}
    current = snapshot()
    # Include pages removed from the sitemap, so search engines can revisit them.
    changes = sorted(
        url for url in previous.keys() | current.keys()
        if previous.get(url) != current.get(url)
    )
    if not changes:
        print("No page changes. Skipping IndexNow.")
        return
    for start in range(0, len(changes), 10_000):
        submit(key, changes[start:start + 10_000])
    state.write_text(json.dumps(current, sort_keys=True))


if __name__ == "__main__":
    notify(Path(sys.argv[1]))
