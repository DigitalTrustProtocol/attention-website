#!/usr/bin/env python3
import json, sys

KINDS = {0, 10002, 37909, 37910, 37911, 37914}
MEMBERS = set()  # public keys that may write. Empty: everybody
LARGEST = 8192   # bytes

for line in sys.stdin:
    request = json.loads(line)
    if request.get("type") != "new":
        continue
    event = request["event"]
    if event["kind"] not in KINDS:
        reason = "blocked: only trust statements are accepted here"
    elif MEMBERS and event["pubkey"] not in MEMBERS:
        reason = "restricted: only members can write here"
    elif len(json.dumps(event)) > LARGEST:
        reason = "invalid: this is too large"
    else:
        reason = ""
    action = "reject" if reason else "accept"
    answer = {"id": event["id"], "action": action, "msg": reason}
    print(json.dumps(answer), flush=True)
