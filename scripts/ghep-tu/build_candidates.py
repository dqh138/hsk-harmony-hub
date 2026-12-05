"""Bước 1 của pipeline Ghép từ: với mỗi chữ, liệt kê từ ghép chứa chữ đó kèm pinyin, nghĩa Anh, Hán Việt, tần suất.

Nguồn (tải về thư mục SRC, không đưa vào repo):
  - CC-CEDICT  cedict_ts.u8            (mdbg.net, CC BY-SA 4.0)
  - Unihan     unihan/Unihan_Readings.txt   (unicode.org, trường kVietnamese = âm Hán Việt)
  - wordfreq   large_zh.msgpack.gz     (gói wordfreq, đọc thẳng file dữ liệu)
Chạy: MSGPACK_PUREPYTHON=1 python build_candidates.py SRC OUT.json HSKLEVELS(vd 1,2)
"""
import gzip, json, os, re, sys, importlib.util
import msgpack

SRC, OUT, LEVELS = sys.argv[1], sys.argv[2], [int(x) for x in sys.argv[3].split(',')]
REPO = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
MAX_WORDS = 30          # tối đa từ ghép mỗi chữ
MIN_ZIPF = 2.5          # bỏ từ quá hiếm (zipf < 2.5 ≈ dưới 0,3 lần / triệu từ)

# --- tần suất wordfreq (định dạng cB: danh sách theo centibel, zipf = 9 - i/100)
wf_dir = os.path.join(os.path.dirname(importlib.util.find_spec('wordfreq').origin), 'data')
cb = msgpack.load(gzip.open(os.path.join(wf_dir, 'large_zh.msgpack.gz')), raw=False, strict_map_key=False)
zipf = {}
for i, words in enumerate(cb[1:]):
    for w in words:
        zipf.setdefault(w, 9 - i / 100)

# --- CC-CEDICT (giản thể)
TONE = {'a': 'āáǎà', 'e': 'ēéěè', 'i': 'īíǐì', 'o': 'ōóǒò', 'u': 'ūúǔù', 'ü': 'ǖǘǚǜ'}
def syl(s):
    s = s.replace('u:', 'ü').replace('U:', 'Ü')
    m = re.match('^([a-zA-ZüÜ]+)([1-5])$', s)
    if not m: return s
    b, t = m.group(1), int(m.group(2))
    if t == 5: return b
    low = b.lower()
    for v in ('a', 'e'):
        if v in low: k = low.index(v); break
    else:
        vs = [i for i, c in enumerate(low) if c in 'aeiouü']
        if not vs: return b
        k = low.index('ou') if 'ou' in low else vs[-1]
    return b[:k] + TONE[low[k]][t - 1] + b[k + 1:]
def py(p): return ' '.join(syl(x) for x in p.split())

cedict = {}
for line in open(os.path.join(SRC, 'cedict_ts.u8'), encoding='utf-8'):
    if line.startswith('#'): continue
    m = re.match(r'^(\S+) (\S+) \[([^\]]+)\] /(.+)/$', line.strip())
    if not m: continue
    simp, pin, defs = m.group(2), m.group(3), m.group(4).split('/')
    if any(d.startswith(('surname ', 'variant of', 'old variant', 'see ')) for d in defs[:1]) and simp in cedict: continue
    if re.search(r'[A-Z]', pin.split()[0][:1]):  # tên riêng (pinyin viết hoa)
        cedict.setdefault(simp, {'py': py(pin), 'en': defs, 'proper': True}); continue
    e = cedict.get(simp)
    if e is None or e.get('proper'):
        cedict[simp] = {'py': py(pin), 'en': defs, 'proper': False}
    else:
        e['en'] = e['en'] + defs

# --- Hán Việt (Unihan kVietnamese)
hv = {}
for line in open(os.path.join(SRC, 'unihan', 'Unihan_Readings.txt'), encoding='utf-8'):
    p = line.rstrip('\n').split('\t')
    if len(p) == 3 and p[1] == 'kVietnamese':
        hv[chr(int(p[0][2:], 16))] = p[2].split()

# --- danh sách từ HSK trong app
# File từ vựng ghi chữ Hán theo nhiều kiểu: "学生", `学生` hoặc mã \uXXXX (HSK 3), nên phải giải mã.
UESC = re.compile(re.escape(chr(92)) + 'u([0-9a-fA-F]{4})')
def app_words(lv):
    f = os.path.join(REPO, 'src', 'data', f'hsk{lv}Vocab.ts')
    raw = re.findall(r'hanzi: ["`]([^"`]+)["`]', open(f, encoding='utf-8').read())
    return [UESC.sub(lambda m: chr(int(m.group(1), 16)), w) for w in raw]
hsk = {}
for lv in range(1, 8):  # hsk1..7Vocab.ts nay theo HSK 3.0 (7 = cấp 7–9); sau khi dựng lại dữ liệu chạy retag_hsk30.py
    for w in app_words(lv):
        hsk.setdefault(w, lv)
# Cấp chưa có trong app (vd HSK 5–6) lấy từ file ngoài: HSK_EXTRA=đường dẫn JSON {"từ": cấp}
if os.environ.get('HSK_EXTRA'):
    for w, lv in json.load(open(os.environ['HSK_EXTRA'], encoding='utf-8')).items():
        hsk.setdefault(w, int(lv))
char_lv = {}
for w, lv in hsk.items():
    for ch in w: char_lv[ch] = min(lv, char_lv.get(ch, 9))
# Cấp của chữ = cấp thấp nhất có từ chứa nó; chỉ lấy chữ có cấp trong LEVELS (chữ cấp thấp hơn đã làm ở lượt trước)
chars = []
for w, lv in hsk.items():
    for c in w:
        if '\u4e00' <= c <= '\u9fff' and char_lv.get(c) in LEVELS and c not in chars: chars.append(c)

out = {}
for c in chars:
    cands = []
    for w, e in cedict.items():
        if c not in w or len(w) < 2 or len(w) > 4 or e.get('proper'): continue
        z = zipf.get(w, 0)
        if z < MIN_ZIPF and w not in hsk: continue
        cands.append((z, w, e))
    cands.sort(key=lambda x: -x[0])
    cands = cands[:MAX_WORDS]
    total = sum(10 ** x[0] for x in cands) or 1
    ce = cedict.get(c, {})
    # Âm đọc của chữ: âm hay gặp nhất của chữ đó trong các từ ghép (CC-CEDICT có thể để âm hiếm lên đầu, vd 打 dá).
    votes = {}
    for z, w, e in cands:
        sy = e['py'].split()
        if len(sy) == len(w):
            r = sy[w.index(c)]
            if r.islower(): votes[r] = votes.get(r, 0) + 10 ** z
    out[c] = {
        'char': c, 'py': max(votes, key=votes.get) if votes else ce.get('py', ''), 'hv': hv.get(c, []), 'en': ce.get('en', [])[:6],
        'hsk': char_lv.get(c), 'zipf': round(zipf.get(c, 0), 2),
        'words': [{'w': w, 'py': e['py'], 'en': e['en'][:4], 'hv': ' '.join((hv.get(ch) or ['?'])[0] for ch in w),
                   'zipf': round(z, 2), 'pct': round(100 * 10 ** z / total, 1), 'hsk': hsk.get(w)} for z, w, e in cands],
    }
json.dump(out, open(OUT, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
n = [len(v['words']) for v in out.values()]
print(f'{len(out)} chữ, trung bình {sum(n)/len(n):.1f} từ ghép/chữ, {sum(1 for x in n if x < 3)} chữ có < 3 từ ghép')
