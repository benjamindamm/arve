"""Narrow real PTY, including revision, back, validation and cancellation."""
import fcntl
import hashlib
import json
import os
import pty
import re
import select
import struct
import sys
import termios

def exercise(answers, status, args=("init","--no-install"), secret=False):
    pid, fd = pty.fork()
    if not pid:
        fcntl.ioctl(0, termios.TIOCSWINSZ, struct.pack("HHHH", 25, 38, 0, 0))
        os.environ["NO_COLOR"] = "1"
        if secret:
            os.environ.pop("CI", None)
        os.execvp(sys.argv[1], [sys.argv[1], *args])
    buffer = b""
    last = 0
    try:
        while True:
            if not select.select([fd], [], [], 25)[0]:
                raise AssertionError("Dialog blockiert" if secret else "Dialog blockiert: " + repr(buffer[-180:]))
            try:
                part = os.read(fd, 4096)
            except OSError:
                break
            if not part:
                break
            buffer += part
            if not secret and b"> " in buffer[last:]:
                assert answers, repr(buffer[-300:])
                os.write(fd, answers.pop(0).encode() + b"\n")
                last = len(buffer)
    finally:
        os.close(fd)
        _, code = os.waitpid(pid, 0)
    assert not answers, repr(buffer[-400:])
    assert os.waitstatus_to_exitcode(code) == status, "Zugang" if secret else repr(buffer[-400:])
    assert not re.search(rb"\x1b\[[0-9;]+m", buffer)
    return re.sub(r"\x1b\[[0-9;]*[A-Za-z]", "", buffer.decode()).replace("\r", "")

access = json.loads(exercise([], 0, ["studio", "admin", "key"], secret=True))
assert re.fullmatch("[a-f0-9]{64}", access["token"])
assert access["tokenHash"] == hashlib.sha256(access["token"].encode()).hexdigest()
del access
exercise([], 2, ["init", "--yes"])
direct = ["init", "--system", "atlas", "--title", "Atlas", "--content", "docs/atlas", "--no-install"]
assert "Anlegen  arve.config.ts" in exercise([], 0, direct + ["--dry-run"])
print(exercise(["1", "Abbrechen", "q"], 130))
corrected = exercise(["1", "Alt", "", "", "1", "1", "1", "2", "2", "Büro Süd", "", "", "", "", "", "3"], 130)
assert "docs/alt/index.md" in corrected and "docs/buero-sued/index.md" in corrected
assert "npx arve dev" in corrected
assert not os.path.exists("arve.config.ts")
text = exercise(["1", "Atlas", "falsch!", "atlas", "z", "", "docs/atlas", "1", "1", "1",
                 "2", "3", "atlas", "", "", "", "", "1"], 0)
assert "2 bis 49 Zeichen" in text
assert text.count("Anlegen  arve.config.ts") == 2
assert "docs/atlas/foundation/index.md" in text
exercise([], 0, direct + ["--yes"])
print(text)
