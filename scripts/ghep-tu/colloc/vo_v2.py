"""Bắt cặp động từ hai chữ + tân ngữ (từ hai chữ trở lên) cho động từ HSK, theo luật trên nhãn từ loại của jieba.
Dùng: python -I vo_v2.py <spoken|written> <out.json> <file...>
  spoken: file .txt.gz OpenSubtitles (mỗi dòng một câu, lấy 1 dòng trong mỗi STEP dòng)
  written: file .tar.gz Leipzig (đọc *-sentences.txt bên trong, cột 2)
"""
import sys, gzip, tarfile, io, json, re, collections
from multiprocessing import Pool

import os
# Động từ hai chữ trong HSK 1–6 bản cũ hoặc HSK 3.0 cấp 1–6: từ loại v theo complete-hsk-vocabulary (MIT), nghĩa có "to …"
# COLLOC_VERBS=hsk_verbs1.json: động từ một chữ (chỉ dùng cho chiều danh từ → động từ đi trước)
VFILE = os.environ.get("COLLOC_VERBS", "hsk_verbs2.json")
VERBS = list(json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), VFILE), encoding="utf-8")))
CAP = int(os.environ.get("COLLOC_CAP", "200"))  # số tân ngữ giữ lại mỗi động từ
# bổ ngữ xu hướng/kết quả: động từ một chữ đứng ngay sau một động từ khác thì bỏ (走进, 拿出…)
COMPL = set("到出进开关上下来去回起成完住")
VSET = set(VERBS)
# Bỏ qua giữa động từ và danh từ: trợ từ động thái, số từ, lượng từ, tính từ, khu biệt từ, 的
SKIP = {"ul", "ug", "uz", "m", "q", "mq", "a", "b", "uj", "ad"}
NOUN = {"n", "nz", "ng"}
SKIPW = {"着", "著", "了", "过"}
DEMO = {"这", "那", "这个", "那个", "这些", "那些", "一个", "这种", "那种"}
STEP = 1

_cut = None
def init():
    global _cut
    import jieba, jieba.posseg as pseg
    jieba.setLogLevel(60)
    _cut = pseg.cut

TRAD = set("著們這個說還過來時會對們麼為與從應當後開關門車書買賣見")
def work(lines):
    c = collections.Counter(); vc = collections.Counter()
    for s in lines:
        if TRAD & set(s): continue
        toks = [(w, f) for w, f in _cut(s, HMM=False)]
        for i, (w, f) in enumerate(toks):
            if w not in VSET:
                continue
            if len(w) == 1:
                if not (f.startswith("v") or (w == "用" and f == "p") or (w == "穿" and f == "zg")):
                    continue
                if w in COMPL and i and toks[i - 1][1].startswith("v"):
                    continue
            elif not f.startswith("v"):
                # jieba gán một số động từ là danh từ (vd 利用 = n): chỉ nhận khi không đứng sau 的, danh từ hay tính từ
                prev = toks[i - 1][1] if i else ""
                if f != "n" or prev[:1] in ("u", "n", "a", "m", "q"):
                    continue
            vc[w] += 1
            j = i + 1; steps = 0
            while j < len(toks) and steps < 4:
                w2, f2 = toks[j]
                if w2 in SKIPW:
                    j += 1; steps += 1; continue
                if f2 in NOUN and len(w2) >= 2:
                    c[(w, w2)] += 1; break
                if f2 in SKIP or w2 in DEMO or w2 in SKIPW:
                    j += 1; steps += 1; continue
                break
    return c, vc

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
    total = collections.Counter(); vtot = collections.Counter(); n = 0
    with Pool(11, initializer=init) as pool:
        for c, vc in pool.imap_unordered(work, chunks(src)):
            total.update(c); vtot.update(vc); n += 1
            if n % 100 == 0: print(n * 4000, "câu", flush=True)
    res = {v: {"n": vtot[v], "pairs": {}} for v in VERBS}
    for (v, o), k in total.items():
        if k >= 2:
            res[v]["pairs"][o] = k
    for v in res:
        res[v]["pairs"] = dict(sorted(res[v]["pairs"].items(), key=lambda x: -x[1])[:CAP])
    json.dump({"sentences": n * 4000, "verbs": res}, open(out, "w", encoding="utf-8"), ensure_ascii=False)
    print("xong", out)
