"""Chạy thử: bắt cặp động từ + tân ngữ cho 50 động từ HSK 1–2, theo luật trên nhãn từ loại của jieba.
Dùng: python -I vo_pilot.py <spoken|written> <out.json> <file...>
  spoken: file .txt.gz OpenSubtitles (mỗi dòng một câu, lấy 1 dòng trong mỗi STEP dòng)
  written: file .tar.gz Leipzig (đọc *-sentences.txt bên trong, cột 2)
"""
import sys, gzip, tarfile, io, json, re, collections
from multiprocessing import Pool

VERBS = ("吃 喝 看 买 卖 做 打 开 写 读 听 学 学习 喜欢 打开 坐 洗 穿 找 给 送 等 帮助 玩 问 回答 准备 "
         "介绍 认识 叫 想 爱 唱 告诉 开始 欢迎 帮 进 出 拿 用 换 关 教").split()
VSET = set(VERBS)
# Bỏ qua giữa động từ và danh từ: trợ từ động thái, số từ, lượng từ, tính từ, khu biệt từ, 的
SKIP = {"ul", "ug", "uz", "m", "q", "mq", "a", "b", "uj", "ad"}
NOUN = {"n", "nz", "ng"}
COMPL = {"到", "出", "进", "开", "给", "关"}  # bỏ khi đứng sau một động từ khác (bổ ngữ kết quả/xu hướng)
SKIPW = {"着", "著", "了", "过"}
DEMO = {"这", "那", "这个", "那个", "这些", "那些", "一个", "这种", "那种"}
STEP = 1

_cut = None; _tags = {}
def init():
    global _cut
    import jieba, jieba.posseg as pseg
    jieba.setLogLevel(60)
    _cut = pseg.cut
    global _tags; _tags = pseg.dt.word_tag_tab

TRAD = set("著們這個說還過來時會對們麼為與從應當後開關門車書買賣見")
def work(lines):
    c = collections.Counter(); vc = collections.Counter(); fused = collections.Counter()
    for s in lines:
        if TRAD & set(s): continue
        toks = [(w, f) for w, f in _cut(s, HMM=False)]
        for i, (w, f) in enumerate(toks):
            if w not in VSET:
                # từ dính liền kiểu 吃饭 = 吃 + 饭: tách nếu phần sau là danh từ trong từ điển
                if 2 <= len(w) <= 3 and w[0] in VSET and f in ("v", "l", "n") and _tags.get(w[1:], "")[:1] == "n":
                    c[(w[0], w[1:])] += 1; fused[(w[0], w[1:])] += 1; vc[w[0]] += 1
                continue
            # phải là động từ (用 hay bị gán giới từ, 穿 bị gán zg); 等 nghĩa "vân vân" bị loại ở đây
            if w == "等":
                # jieba luôn gán 等 là trợ từ: coi là động từ "đợi" khi đứng đầu câu, sau đại từ/phó từ/động từ, hoặc có 了/着/过 theo sau
                prev = toks[i - 1][1] if i else ""
                nxt = toks[i + 1][1] if i + 1 < len(toks) else ""
                if not (i == 0 or prev[:1] in ("r", "d") or (prev[:1] == "v" and prev != "vn") or nxt in ("ul", "uz", "ug")):
                    continue
            elif not (f.startswith("v") or (w == "用" and f == "p") or (w == "穿" and f == "zg")):
                continue
            if w in COMPL and i and toks[i - 1][1].startswith("v"):
                continue
            vc[w] += 1
            j = i + 1; steps = 0
            while j < len(toks) and steps < 4:
                w2, f2 = toks[j]
                if w2 in SKIPW:
                    j += 1; steps += 1; continue
                if f2 in NOUN and len(w2) >= 1:
                    c[(w, w2)] += 1; break
                if f2 in SKIP or w2 in DEMO or w2 in SKIPW:
                    j += 1; steps += 1; continue
                break
    return c, vc, fused

HAN = re.compile(r"[一-鿿]")
def spoken_lines(paths):
    for p in paths:
        with gzip.open(p, "rt", encoding="utf-8", errors="ignore") as f:
            for k, line in enumerate(f):
                if k % STEP: continue
                for part in re.split(r"[\s\-]+", line):
                    if len(part) >= 2 and HAN.search(part):
                        yield part

T2S = None
def written_lines(paths):
    global T2S
    for p in paths:
        tr = None
        if "trad" in p or "-mo_" in p:  # kho phồn thể: đổi từng chữ sang giản thể theo CC-CEDICT
            if T2S is None:
                import os
                T2S = str.maketrans(json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "t2s.json"), encoding="utf-8")))
            tr = T2S
        with tarfile.open(p, "r:gz") as t:
            for m in t:
                if m.name.endswith("-sentences.txt"):
                    f = io.TextIOWrapper(t.extractfile(m), encoding="utf-8", errors="ignore")
                    for line in f:
                        s = line.split("\t", 1)[-1].strip()
                        if s: yield s.translate(tr) if tr else s

def chunks(it, n=4000):
    buf = []
    for x in it:
        buf.append(x)
        if len(buf) >= n: yield buf; buf = []
    if buf: yield buf

if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")
    mode, out, paths = sys.argv[1], sys.argv[2], sys.argv[3:]
    src = spoken_lines(paths) if mode == "spoken" else written_lines(paths)
    total = collections.Counter(); vtot = collections.Counter(); ftot = collections.Counter(); n = 0
    with Pool(11, initializer=init) as pool:
        for c, vc, fu in pool.imap_unordered(work, chunks(src)):
            total.update(c); vtot.update(vc); ftot.update(fu); n += 1
            if n % 100 == 0: print(n * 4000, "câu", flush=True)
    res = {v: {"n": vtot[v], "pairs": {}, "fused": {}} for v in VERBS}
    for (v, o), k in total.items():
        if k >= 2:
            res[v]["pairs"][o] = k
            if ftot[(v, o)]: res[v]["fused"][o] = ftot[(v, o)]
    for v in res:
        res[v]["pairs"] = dict(sorted(res[v]["pairs"].items(), key=lambda x: -x[1])[:200])
        res[v]["fused"] = {o: k for o, k in res[v]["fused"].items() if o in res[v]["pairs"]}
    json.dump({"sentences": n * 4000, "verbs": res}, open(out, "w", encoding="utf-8"), ensure_ascii=False)
    print("xong", out)
