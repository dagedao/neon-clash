#!/usr/bin/env python3
"""Commit the Neon Clash files to dagedao/neon-clash main via the Git Data API.
Usage: commit_game.py <repo-path> <file>...  (prints the commit sha)
No git push: the credential cannot leave the surrogate exchange.
"""
import base64
import datetime
import json
import sys
import urllib.error
import urllib.request

sys.path.insert(0, "/opt/muse/skills/custom-connector-setup/bin")
from dynamic_credentials import add_surrogate_to_request, read_json_response

OWNER = "dagedao"
REPO = "neon-clash"
WALLET = "HqxHNWQQKsFzcwszLoJGQTcHejbQZFno38k6C3orCUBy"


class NoRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, *args):
        raise RuntimeError("redirect refused, verify the endpoint")


def call(method, path, body=None):
    data = json.dumps(body).encode("utf-8") if body is not None else None
    request = urllib.request.Request(
        "https://api.github.com" + path,
        data=data,
        method=method,
        headers={"Accept": "application/vnd.github+json", "Content-Type": "application/json"},
    )
    add_surrogate_to_request(request, "custom.github", allowed_hosts=["api.github.com"])
    try:
        with urllib.request.build_opener(NoRedirect()).open(request, timeout=60) as response:
            return read_json_response(response)
    except urllib.error.HTTPError as e:
        raise RuntimeError(f"{method} {path} -> HTTP {e.code}: {e.read().decode('utf-8', 'replace')}") from e


def main(argv):
    repo_path, files = argv[1], argv[2:]
    now = datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
    author = {"name": WALLET, "email": WALLET + "@make.fun", "date": now}
    head = call("GET", f"/repos/{OWNER}/{REPO}/git/ref/heads/main")
    head_sha = head["object"]["sha"]
    print("main head:", head_sha)
    entries = []
    for rel in files:
        with open(f"{repo_path}/{rel}", "rb") as f:
            content = f.read()
        blob = call("POST", f"/repos/{OWNER}/{REPO}/git/blobs",
                    {"content": base64.b64encode(content).decode("ascii"), "encoding": "base64"})
        entries.append({"path": rel, "mode": "100644", "type": "blob", "sha": blob["sha"]})
        print("blob:", rel, blob["sha"], len(content), "bytes")
    tree = call("POST", f"/repos/{OWNER}/{REPO}/git/trees",
                {"base_tree": head_sha, "tree": entries})
    print("tree:", tree["sha"])
    commit = call("POST", f"/repos/{OWNER}/{REPO}/git/commits",
                  {"message": "Neon Clash — a two-player fighting game",
                   "tree": tree["sha"], "parents": [head_sha],
                   "author": author, "committer": author})
    print("commit:", commit["sha"])
    ref = call("PATCH", f"/repos/{OWNER}/{REPO}/git/refs/heads/main",
               {"sha": commit["sha"], "force": False})
    print("branch:", ref["ref"], ref["object"]["sha"])
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv))
