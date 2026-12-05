import json, os, sys, urllib.request, concurrent.futures as cf
sys.stdout.reconfigure(encoding="utf-8")
KEY = os.environ["JEV_API_KEY"]  # đặt biến môi trường, không ghi khoá vào repo
URL = "https://api.typesafe.ai/v1/systemone"
Q = {"vo": {"type": "noul", "instructions":
  "In Mandarin Chinese, `phrase` is a verb + object combination where `verb` is an action verb and `object` is a complete noun that is the thing acted on "
  "(e.g. 吃饭 eat a meal, 打电话 make a phone call, 喝酒 drink alcohol, 打开窗户 open the window). "
  "It is FALSE if `phrase` (or a longer word containing it) is a fixed word with its own meaning that is not 'verb the object' (e.g. 开心 happy, 用途 purpose, 穿梭 shuttle, 吃力 strenuous, 喝彩 cheer, 看成 regard as), "
  "if `object` is only a fragment of a longer word (e.g. 打+印机 from 打印机), if it is a noun-noun compound (e.g. 准备工作 preparatory work, 准备情况 state of preparation), "
  "or if `object` is a time word or not something the verb acts on (e.g. 准备+时候, 学习+时)."}}
def ask(p):
    v, o = p
    body = json.dumps({"model": "jev-latest", "state": {"verb": v, "object": o, "phrase": v + o}, "questions": Q}).encode()
    for t in range(3):
        try:
            req = urllib.request.Request(URL, data=body, method="POST", headers={"Authorization": f"Bearer {KEY}", "Content-Type": "application/json"})
            with urllib.request.urlopen(req, timeout=60) as r:
                return v + "|" + o, json.load(r)["answers"]["vo"]["noul"]
        except Exception as e:
            err = str(e)
    return v + "|" + o, None
pairs = json.load(open(sys.argv[1], encoding="utf-8"))
out = sys.argv[2]
done = json.load(open(out, encoding="utf-8")) if os.path.exists(out) else {}
todo = [p for p in pairs if p[0] + "|" + p[1] not in done]
with cf.ThreadPoolExecutor(16) as ex:
    for i, (k, s) in enumerate(ex.map(ask, todo)):
        if s is not None: done[k] = s
        if i % 500 == 0: json.dump(done, open(out, "w", encoding="utf-8"), ensure_ascii=False); print(i, flush=True)
json.dump(done, open(out, "w", encoding="utf-8"), ensure_ascii=False)
print("xong", len(done), "/", len(pairs))
