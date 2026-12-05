"""Chiều danh từ → động từ đi trước (打电话, 解决问题): đảo số liệu động từ + tân ngữ.
Dùng dữ liệu của vo_v2.py cho động từ hai chữ (V2DIR) và động từ một chữ (V1DIR, chạy với COLLOC_VERBS=hsk_verbs1.json).

  python -I colloc_nv.py prep V2DIR V1DIR      -> V1DIR/need_jev.json (cặp cần Jev soát), rồi chạy jev_vo.py need_jev.json jev_n.json trong V1DIR
  python -I colloc_nv.py haiku V2DIR V1DIR     -> V1DIR/haiku_n/<danh từ>.json (Haiku viết nghĩa cho cặp chưa có, có lưu để chạy lại không tốn tiền)
"""
import json, os, re, sys, time, glob, collections, urllib.request
from concurrent.futures import ThreadPoolExecutor
sys.stdout.reconfigure(encoding="utf-8")

MODE, V2, V1 = sys.argv[1], sys.argv[2], sys.argv[3]
HSK = "D:/Codebase/corpora-raw/complete-hsk/complete.min.json"
LV = {f"o{i}" for i in range(1, 7)} | {f"n{i}" for i in range(1, 7)}
# Động từ quá chung, không giúp người học biết danh từ hay đi với gì
STOPV = set("没 没有 有关 成为 作为 属于 叫做 等于 包括 来自 位于 就是 还有 只有 关于 通过 根据".split())
CAND, TOP, TH, MIN = 20, 10, 0.6, 5

nouns = {w["s"] for w in json.load(open(HSK, encoding="utf-8"))
         if len(w["s"]) >= 2 and set(w.get("l", [])) & LV and "n" in w.get("p", [])}

def load(d, name):
    return json.load(open(os.path.join(d, name), encoding="utf-8"))["verbs"]

inv = {"s": collections.defaultdict(collections.Counter), "w": collections.defaultdict(collections.Counter)}
for d in (V2, V1):
    for reg, fn in (("s", "spoken.json"), ("w", "written.json")):
        for v, x in load(d, fn).items():
            if v in STOPV: continue
            for o, k in x["pairs"].items():
                if o in nouns: inv[reg][o][v] += k

def jev():
    j = {}
    for f in (os.path.join(V2, "jev_out.json"), os.path.join(V1, "jev_n.json")):
        if os.path.exists(f): j.update(json.load(open(f, encoding="utf-8")))
    return j

def cands(n):
    t = inv["s"][n] + inv["w"][n]
    return [v for v, k in t.most_common(CAND) if k >= MIN]

if MODE == "prep":
    J = jev()
    need = [[v, n] for n in nouns for v in cands(n) if f"{v}|{n}" not in J]
    json.dump(need, open(os.path.join(V1, "need_jev.json"), "w", encoding="utf-8"), ensure_ascii=False)
    print(len(nouns), "danh từ,", sum(1 for n in nouns if cands(n)), "có cặp,", len(need), "cặp cần Jev")
    sys.exit()

# ---- haiku ----
J = jev()
def top(n):
    ok = [v for v in cands(n) if J.get(f"{v}|{n}", 0) >= TH]
    res = {}
    for reg in ("s", "w"):
        t = sum(inv[reg][n][v] for v in ok) or 1
        res[reg] = {v: round(inv[reg][n][v] / t * 100, 1) for v in ok if inv[reg][n][v]}
    keep = sorted(ok, key=lambda v: -(res["s"].get(v, 0) + res["w"].get(v, 0)))[:TOP]
    return keep, res

# Nghĩa đã có từ chiều động từ (haiku_vo.py): dùng lại, khỏi hỏi lần nữa
known = {}
for f in glob.glob(os.path.join(V2, "haiku", "*.json")):
    v = os.path.basename(f)[:-5]
    for i in json.load(open(f, encoding="utf-8"))["items"]:
        known[f"{v}|{i['o']}"] = i

KEY = next(l.split("=", 1)[1].strip().strip('"') for l in open("D:/Codebase/hsk-harmony-hub/.env.local", encoding="utf-8") if l.startswith("OPENROUTER_API_KEY="))
OUT = os.path.join(V1, "haiku_n"); os.makedirs(OUT, exist_ok=True)
PROMPT = """Bạn là biên soạn viên từ điển Trung–Việt cho người Việt học HSK.
Danh từ: {n}
Dưới đây là các động từ hay đứng ngay trước danh từ này, lấy tự động từ phụ đề phim (khẩu ngữ) và báo/web (văn viết). Máy có thể bắt nhầm.
{lines}
Với MỖI dòng, xét cụm động từ+{n}:
- "ok": true nếu động từ đó thật sự tác động lên {n} (quan hệ động–tân) và là cụm tự nhiên, đáng dạy người học. false nếu là danh từ ghép (vd 行动电话 = điện thoại di động, 合作关系 = quan hệ hợp tác), lỗi tách từ, hoặc từ cố định có nghĩa riêng.
- "vi": nghĩa tiếng Việt tự nhiên của cả cụm (2–6 chữ), kể cả khi ok=false.
- "py": pinyin của cả cụm, có dấu thanh, các âm tiết cách nhau dấu cách.
Không dùng dấu ngoặc kép bên trong giá trị chuỗi. Chỉ trả về JSON, không giải thích:
{{"items": [{{"v": "...", "ok": true, "vi": "...", "py": "..."}}]}}"""

def ask(n):
    keep, pct = top(n)
    if len(keep) < 2: return n, "bỏ qua"
    path = os.path.join(OUT, f"{n}.json")
    old = json.load(open(path, encoding="utf-8")) if os.path.exists(path) else {"items": []}
    have = {i["v"] for i in old["items"]}
    for v in keep:  # lấy lại nghĩa từ chiều động từ
        k = known.get(f"{v}|{n}")
        if k and v not in have:
            old["items"].append({"v": v, "ok": k["ok"], "vi": k["vi"], "py": k["py"]}); have.add(v)
    old["spoken"], old["written"], old["keep"] = pct["s"], pct["w"], keep
    miss = [v for v in keep if v not in have]
    if not miss:
        json.dump(old, open(path, "w", encoding="utf-8"), ensure_ascii=False, indent=1); return n, "đủ"
    lines = "\n".join(f"- {v}{n} (khẩu ngữ {pct['s'].get(v, 0)}%, văn viết {pct['w'].get(v, 0)}%)" for v in miss)
    body = json.dumps({"model": "anthropic/claude-haiku-5.5", "temperature": 0.2, "max_tokens": 2500, "reasoning": {"enabled": False},
                       "messages": [{"role": "user", "content": PROMPT.format(n=n, lines=lines)}]}).encode()
    err = ""
    for attempt in range(3):
        try:
            req = urllib.request.Request("https://openrouter.ai/api/v1/chat/completions", body, {"Authorization": f"Bearer {KEY}", "Content-Type": "application/json"})
            r = json.load(urllib.request.urlopen(req, timeout=180))
            txt = r["choices"][0]["message"]["content"] or ""
            try:
                j = json.loads(re.search(r"\{.*\}", txt, re.S).group(0))
            except Exception:
                # câu trả lời bị cắt giữa chừng: giữ các mục đã đủ, lần chạy sau hỏi lại phần thiếu
                j = {"items": [json.loads(m) for m in re.findall(r'\{"v":[^{}]*\}', txt)]}
                if not j["items"]: raise

            for i in j["items"]:  # Haiku hay trả cả cụm (打电话) thay vì động từ (打)
                v = i.get("v", "")
                if v.endswith(n) and len(v) > len(n): i["v"] = v[: -len(n)]
            old["items"] += [i for i in j["items"] if i.get("v") in miss]
            old["_usage"] = r.get("usage", {})
            json.dump(old, open(path, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
            return n, f"ok {len(miss)}"
        except Exception as e:
            err = str(e)[:120]; time.sleep(3 * (attempt + 1))
    return n, "LỖI " + err

todo = sys.argv[4:] or sorted(nouns)
with ThreadPoolExecutor(6) as ex:
    for n, s in ex.map(ask, todo): print(n, s, flush=True)
