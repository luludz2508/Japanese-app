"""Publish this lesson library using your local GitHub CLI login."""

import argparse
import base64
import json
from pathlib import Path
import subprocess

from build_pages import ROOT, LESSONS, visible_file, render_index

REPO = "luludz2508/Japanese-app"


def api(path, method="GET", data=None):
    command = ["gh", "api", path, "--method", method]
    payload = None
    if data is not None:
        command += ["--input", "-"]
        payload = json.dumps(data)
    result = subprocess.run(command, input=payload, text=True, capture_output=True)
    if result.returncode:
        raise RuntimeError(result.stderr.strip())
    return json.loads(result.stdout) if result.stdout.strip() else {}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--dry-run", action="store_true")
    args = parser.parse_args()
    index, count = render_index()
    files = [ROOT / name for name in (
        "index.html", "README.md", ".gitignore", ".github/workflows/pages.yml",
        "scripts/build_pages.py", "scripts/publish_github.py",
    )]
    files += sorted(p for p in LESSONS.rglob("*") if p.is_file() and visible_file(p))
    print(f"Destination: {REPO}; {count} lessons; {len(files)} files", flush=True)
    if args.dry_run:
        for path in files:
            print(path.relative_to(ROOT))
        return

    login = api("user")["login"]
    if login.casefold() != "luludz2508":
        raise RuntimeError(f"Signed in as {login}. Sign in as luludz2508 before publishing.")
    repo = api(f"repos/{REPO}")
    if not repo.get("permissions", {}).get("push"):
        raise RuntimeError(f"The current login cannot write to {REPO}.")
    branch = repo["default_branch"]
    reference = f"repos/{REPO}/git/refs/heads/{branch}"
    parent = api(reference)["object"]["sha"]
    elements = []
    for path in files:
        content = index.encode("utf-8") if path.name == "index.html" and path.parent == ROOT else path.read_bytes()
        blob = api(f"repos/{REPO}/git/blobs", "POST", {
            "content": base64.b64encode(content).decode("ascii"), "encoding": "base64",
        })
        elements.append({"path": path.relative_to(ROOT).as_posix(),
                         "mode": "100644", "type": "blob", "sha": blob["sha"]})
    # A new tree replaces the old app; the parent preserves its complete history.
    tree = api(f"repos/{REPO}/git/trees", "POST", {"tree": elements})
    commit = api(f"repos/{REPO}/git/commits", "POST", {
        "message": "Replace app with static N4 lesson library and automatic Pages build",
        "tree": tree["sha"], "parents": [parent],
    })
    if api(reference)["object"]["sha"] != parent:
        raise RuntimeError("The remote branch changed during upload. Rerun to include its new history.")
    api(reference, "PATCH", {"sha": commit["sha"], "force": False})
    print(f"Published commit: https://github.com/{REPO}/commit/{commit['sha']}")
    print(f"Deployment: https://github.com/{REPO}/actions")


if __name__ == "__main__":
    main()
