"""Gộp kết quả Haiku thành dữ liệu cho trang Ghép từ.
Chạy: python -I build_colloc.py V2DIR V1DIR
  V2DIR/haiku/<động từ>.json   chiều động từ → tân ngữ (haiku_vo.py)
  V1DIR/haiku_n/<danh từ>.json chiều danh từ → động từ đi trước (colloc_nv.py)
Xuất:
  public/ghep-tu/colloc/<chữ>.json  {từ: {"v": [tân ngữ…], "n": [động từ…]}}, mỗi từ nằm trong file của từng chữ trong nó
  public/ghep-tu/words.json         [[từ, pinyin, nghĩa, cấp HSK, cờ]] các từ 2–3 chữ trên trang Ghép từ; cờ 1 = có tân ngữ, 2 = có động từ đi trước
% là phần của cặp đó trong mọi cặp (đã qua Jev) của từ, tính riêng phụ đề (s) và báo/web (w).

Quy trình đầy đủ:
  vo_v2.py        bắt cặp động từ + tân ngữ từ kho câu (jieba, miễn phí); COLLOC_VERBS=hsk_verbs1.json cho động từ một chữ
  jev_vo.py       Jev lọc cặp sai (cần biến môi trường JEV_API_KEY)
  haiku_vo.py     Haiku viết nghĩa, pinyin cho chiều động từ (OPENROUTER_API_KEY trong .env.local)
  colloc_nv.py    chiều danh từ: prep → jev_vo.py → haiku
  build_colloc.py xuất file cho web
"""
import json, os, sys, glob, shutil, collections
sys.stdout.reconfigure(encoding="utf-8")

ROOT = os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "..", "public", "ghep-tu"))
V2, V1 = sys.argv[1], sys.argv[2]
DROP = {"吃屎"}  # thô tục, không đưa vào trang học

res = collections.defaultdict(dict)
for f in glob.glob(os.path.join(V2, "haiku", "*.json")):
    v = os.path.basename(f)[:-5]
    j = json.load(open(f, encoding="utf-8"))
    items = [{"o": i["o"], "py": i["py"], "vi": i["vi"], "s": j["spoken"].get(i["o"], 0), "w": j["written"].get(i["o"], 0)}
             for i in j["items"] if i.get("ok") and v + i["o"] not in DROP]
    items = [x for x in items if x["s"] or x["w"]]
    if items: res[v]["v"] = items
for f in glob.glob(os.path.join(V1, "haiku_n", "*.json")):
    n = os.path.basename(f)[:-5]
    j = json.load(open(f, encoding="utf-8"))
    keep = set(j.get("keep", []))
    items = [{"o": i["v"], "py": i["py"], "vi": i["vi"], "s": j["spoken"].get(i["v"], 0), "w": j["written"].get(i["v"], 0)}
             for i in j["items"] if i.get("ok") and i["v"] in keep and i["v"] + n not in DROP]
    items = [x for x in items if x["s"] or x["w"]]
    if len(items) >= 2: res[n]["n"] = items

out = os.path.join(ROOT, "colloc")
shutil.rmtree(out, ignore_errors=True); os.makedirs(out)
shard = collections.defaultdict(dict)
for w, d in res.items():
    for ch in set(w): shard[ch][w] = d
for ch, d in shard.items():
    json.dump(d, open(os.path.join(out, f"{ch}.json"), "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
old = os.path.join(ROOT, "colloc.json")
if os.path.exists(old): os.remove(old)

# Danh sách từ 2–3 chữ để tra và liệt kê: lấy từ các trang chữ (đã có pinyin, nghĩa Việt, cấp HSK)
words = {}
for f in glob.glob(os.path.join(ROOT, "*.json")):
    if os.path.basename(f) in ("index.json", "words.json"): continue
    for g in json.load(open(f, encoding="utf-8"))["groups"]:
        for x in g["words"]:
            w = x["w"]
            if 2 <= len(w) <= 3 and w not in words and (x.get("hsk") or w in res):
                flag = (1 if "v" in res.get(w, {}) else 0) | (2 if "n" in res.get(w, {}) else 0)
                words[w] = [w, x["py"], x["vi"], x.get("hsk") or 0, flag]
lst = sorted(words.values(), key=lambda r: (r[3] or 99, r[1]))
json.dump(lst, open(os.path.join(ROOT, "words.json"), "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))

nv = sum("v" in d for d in res.values()); nn = sum("n" in d for d in res.values())
print(f"{nv} động từ có tân ngữ, {nn} danh từ có động từ đi trước, {len(shard)} file chữ, {len(lst)} từ trong words.json")
