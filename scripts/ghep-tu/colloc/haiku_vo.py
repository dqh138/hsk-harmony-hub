"""Haiku (OpenRouter) viết nghĩa tiếng Việt cho các cặp động từ + tân ngữ đầu bảng và đánh dấu cặp sai.
Chạy: python -I haiku_vo.py OUTDIR [động từ...]   (khoá đọc từ .env.local của repo, không in ra; mỗi động từ lưu 1 file để chạy lại không tốn tiền)"""
import json, os, re, sys, time, urllib.request
from concurrent.futures import ThreadPoolExecutor
sys.stdout.reconfigure(encoding="utf-8")
KEY = next(l.split("=", 1)[1].strip().strip('"') for l in open("D:/Codebase/hsk-harmony-hub/.env.local", encoding="utf-8") if l.startswith("OPENROUTER_API_KEY="))
MODEL = "anthropic/claude-haiku-5.5"
OUT = sys.argv[1]; os.makedirs(OUT, exist_ok=True)
S = json.load(open("spoken.json", encoding="utf-8")); W = json.load(open("written.json", encoding="utf-8")); J = json.load(open("jev_out.json", encoding="utf-8"))
TOP, TH = 12, 0.6
def top(d, v):
    p = {o: k for o, k in d["pairs"].items() if k >= 5 and J.get(v + "|" + o, 0) >= TH}
    t = sum(p.values()) or 1
    return {o: round(k / t * 100, 1) for o, k in sorted(p.items(), key=lambda x: -x[1])[:TOP]}
PROMPT = """Bạn là biên soạn viên từ điển Trung–Việt cho người Việt học HSK.
Động từ: {v}
Dưới đây là các tân ngữ hay đi sau động từ này, lấy tự động từ phụ đề phim (khẩu ngữ) và báo/web (văn viết). Máy có thể bắt nhầm.

{lines}

Với MỖI dòng, xét cụm {v}+tân ngữ:
- "ok": true nếu đây đúng là động từ {v} tác động lên tân ngữ đó và là cụm tự nhiên, đáng dạy người học. false nếu là lỗi tách từ (tân ngữ chỉ là mảnh của từ dài hơn), danh từ ghép (vd 学习计划 = kế hoạch học tập), {v} mang nghĩa khác không phải động từ (vd 等 = vân vân), hoặc từ cố định có nghĩa riêng không phải "{v} + tân ngữ".
- "vi": nghĩa tiếng Việt tự nhiên của cả cụm (2–6 chữ), kể cả khi ok=false (để người soát hiểu).
- "py": pinyin của cả cụm, có dấu thanh, các âm tiết cách nhau dấu cách.

Không dùng dấu ngoặc kép bên trong giá trị chuỗi. Chỉ trả về JSON, không giải thích:
{{"items": [{{"o": "...", "ok": true, "vi": "...", "py": "..."}}]}}"""
def ask(v):
    path = os.path.join(OUT, f"{v}.json")
    a, b = top(S["verbs"][v], v), top(W["verbs"][v], v)
    objs = list(dict.fromkeys(list(a) + list(b)))
    if len(objs) < 2: return v, "bỏ qua (quá ít cặp)"
    old = json.load(open(path, encoding="utf-8")) if os.path.exists(path) else None
    if old:
        # đã có: chỉ hỏi các tân ngữ mới lọt vào đầu bảng, cập nhật % theo dữ liệu mới
        done = {i["o"] for i in old["items"]}
        old["spoken"], old["written"] = a, b
        objs = [o for o in objs if o not in done]
        if not objs:
            json.dump(old, open(path, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
            return v, "cached"
    lines = "\n".join(f"- {o} (khẩu ngữ {a.get(o, 0)}%, văn viết {b.get(o, 0)}%)" for o in objs)
    body = json.dumps({"model": MODEL, "temperature": 0.2, "max_tokens": 3000, "reasoning": {"enabled": False},
                       "messages": [{"role": "user", "content": PROMPT.format(v=v, lines=lines)}]}).encode()
    for attempt in range(3):
        try:
            req = urllib.request.Request("https://openrouter.ai/api/v1/chat/completions", body, {"Authorization": f"Bearer {KEY}", "Content-Type": "application/json"})
            r = json.load(urllib.request.urlopen(req, timeout=180))
            txt = r["choices"][0]["message"]["content"] or ""
            try:
                j = json.loads(re.search(r"\{.*\}", txt, re.S).group(0))
            except Exception:
                # câu trả lời bị cắt giữa chừng: giữ các mục đã đủ, lần chạy sau hỏi lại phần thiếu
                j = {"items": [json.loads(m) for m in re.findall(r'\{"o":[^{}]*\}', txt)]}
                if not j["items"]: raise

            j["spoken"], j["written"], j["_usage"] = a, b, r.get("usage", {})
            if old: j["items"] = old["items"] + j["items"]
            json.dump(j, open(path, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
            return v, f"ok {len(j['items'])}/{len(objs)}"
        except Exception as e:
            err = str(e)[:120]; time.sleep(3 * (attempt + 1))
    return v, "LỖI " + err
verbs = sys.argv[2:] or list(S["verbs"])
with ThreadPoolExecutor(6) as ex:
    for v, s in ex.map(ask, verbs): print(v, s, flush=True)
