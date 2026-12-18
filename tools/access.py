"""Access control for the GlobeCoach Academy pilot.
Locked chapters are AES-256-GCM encrypted with one content key K. K is wrapped once per buyer
with a key derived from  password + ":" + email  (PBKDF2-SHA256). The page only contains the
wrapped keys and a hash of each email; nothing readable. Buyers' passwords live ONLY in private/keys.json.
CLI:  python3 tools/access.py add EMAIL | remove EMAIL | list | rebuild
Every change rewrites data/access.json; then `git commit` + `git push` to publish it.
"""
import os, json, base64, hashlib, secrets, sys, datetime
from cryptography.hazmat.primitives.ciphers.aead import AESGCM
HERE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))   # repo root
KEYS = os.environ.get("GC_KEYS", os.path.join(HERE, "private", "keys.json"))
ACCESS = os.path.join(HERE, "data", "access.json")
ITER = 250000
ALPHA = "abcdefghjkmnpqrstuvwxyz23456789"   # no look-alike characters
b64 = lambda b: base64.b64encode(b).decode()

def _load():
    if os.path.exists(KEYS):
        return json.load(open(KEYS, encoding="utf-8"))
    d = {"K": b64(secrets.token_bytes(32)), "buyers": []}
    _save(d); return d
def _save(d):
    with open(KEYS, "w", encoding="utf-8") as f: json.dump(d, f, ensure_ascii=False, indent=1)
    os.chmod(KEYS, 0o600)
def norm(e): return e.strip().lower()
def ehash(e): return hashlib.sha256(("gc|" + norm(e)).encode()).hexdigest()[:32]
def newpass(): return "-".join("".join(secrets.choice(ALPHA) for _ in range(4)) for _ in range(3))

def add(email, password=None):
    d = _load(); email = norm(email)
    d["buyers"] = [b for b in d["buyers"] if b["email"] != email]
    pw = password or newpass()
    d["buyers"].append({"email": email, "password": pw, "added": datetime.date.today().isoformat()})
    _save(d); return pw
def remove(email):
    d = _load(); n = len(d["buyers"]); d["buyers"] = [b for b in d["buyers"] if b["email"] != norm(email)]; _save(d); return n - len(d["buyers"])

def access_list():
    d = _load(); K = base64.b64decode(d["K"]); out = []
    for b in d["buyers"]:
        salt, iv = secrets.token_bytes(16), secrets.token_bytes(12)
        dk = hashlib.pbkdf2_hmac("sha256", (b["password"] + ":" + b["email"]).encode(), salt, ITER, 32)
        out.append({"h": ehash(b["email"]), "s": b64(salt), "i": ITER, "n": b64(iv), "w": b64(AESGCM(dk).encrypt(iv, K, None))})
    return out

def write_access():
    os.makedirs(os.path.dirname(ACCESS), exist_ok=True)
    with open(ACCESS, "w", encoding="utf-8") as f: json.dump(access_list(), f, indent=1)

if __name__ == "__main__":
    a = sys.argv[1:]
    if a[:1] == ["add"] and len(a) > 1:
        pw = add(a[1]); write_access(); print("Student:", norm(a[1]), "\nPassword:", pw, "\n(data/access.json updated: commit and push to activate)")
    elif a[:1] == ["remove"] and len(a) > 1: print("removed", remove(a[1])); write_access()
    elif a[:1] == ["list"]:
        for b in _load()["buyers"]: print(b["email"], b["password"], b["added"])
    elif a[:1] == ["rebuild"]: write_access(); print("ok")
    else: print(__doc__)
