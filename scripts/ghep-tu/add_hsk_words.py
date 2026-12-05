"""Bổ sung từ song âm HSK 3.0 cấp 1–6 còn thiếu vào trang Ghép từ (không dựng lại từ đầu).
- Từ hai chữ cấp 1–6 phải có trong trang của CẢ HAI chữ; trang đã đủ 30 từ vẫn thêm (từ HSK luôn được giữ).
- pinyin, nghĩa Việt lấy từ src/data/hsk1..6Vocab.ts (đã soạn đủ theo HSK 3.0), không tốn tiền.
- % tính lại bằng wordfreq: % cũ nhân hệ số S_cũ / (S_cũ + S_mới), từ mới = tần suất / tổng.
- Nhóm nghĩa: Haiku chọn nhóm có sẵn của chữ cho từ mới (cache trong CACHE_DIR, chạy lại không tốn tiền).
- Chữ cấp 1–6 chưa có trang: tạo trang mới, Haiku đặt tên nhóm nghĩa.
Chạy: MSGPACK_PUREPYTHON=1 python -I add_hsk_words.py REPO COMPLETE_HSK_JSON CACHE_DIR [--write]
Khoá OPENROUTER_API_KEY đọc từ REPO/.env.local, không in ra.
"""
import gzip, json, os, re, sys, glob, importlib.util, urllib.request, unicodedata
from concurrent.futures import ThreadPoolExecutor
import msgpack
sys.stdout.reconfigure(encoding='utf-8')
REPO, SRC, CACHE = sys.argv[1:4]
WRITE = '--write' in sys.argv
OUT = os.path.join(REPO, 'public', 'ghep-tu')
MODEL = 'anthropic/claude-haiku-5.5'
SRC_NOTE = 'CC-CEDICT (CC BY-SA 4.0) · wordfreq · nhóm nghĩa, nghĩa Việt: anthropic/claude-haiku-5.5'
os.makedirs(CACHE, exist_ok=True)
dump = lambda o, f: open(f, 'w', encoding='utf-8', newline='\n').write(json.dumps(o, ensure_ascii=False, separators=(',', ':')))
han = lambda s: all('\u4e00' <= c <= '\u9fff' for c in s)
plain = lambda s: ''.join(c for c in unicodedata.normalize('NFD', s.lower()) if unicodedata.category(c) != 'Mn').replace(' ', '')

# --- tần suất wordfreq (giống build_candidates.py)
wf_dir = os.path.join(os.path.dirname(importlib.util.find_spec('wordfreq').origin), 'data')
cb = msgpack.load(gzip.open(os.path.join(wf_dir, 'large_zh.msgpack.gz')), raw=False, strict_map_key=False)
zipf = {}
for i, words in enumerate(cb[1:]):
    for w in words: zipf.setdefault(w, 9 - i / 100)
freq = lambda w: 10 ** zipf.get(w, 1.0)

# --- cấp HSK 3.0 và pinyin có dấu cách từ complete-hsk
lv, forms = {}, {}
for x in json.load(open(SRC, encoding='utf-8')):
    n = [int(l[1]) for l in x['l'] if l[0] == 'n']
    if not n: continue
    lv[x['s']] = min(n + [lv.get(x['s'], 9)])
    forms.setdefault(x['s'], []).extend((f.get('i') or {}).get('y', '') for f in x.get('f', []))

# --- nghĩa Việt + pinyin trong app
FIELD = lambda k: re.compile(k + r': (?:"((?:[^"\\]|\\.)*)"|`((?:[^`\\]|\\.)*)`)')
dec = lambda m: json.loads('"' + (m.group(1) if m.group(1) is not None else m.group(2)) + '"')
vocab = {}
for n in range(1, 7):
    for line in open(os.path.join(REPO, 'src', 'data', f'hsk{n}Vocab.ts'), encoding='utf-8'):
        if not line.startswith('  { id:'): continue
        h, p, m = (dec(FIELD(k).search(line)) for k in ('hanzi', 'pinyin', 'meaning'))
        vocab.setdefault(h, (p, m))
def spaced(w):
    p = vocab.get(w, ('', ''))[0]
    for y in forms.get(w, []):
        if plain(y) == plain(p): return y
    return (forms.get(w) or [p])[0]

# --- trang hiện có
pages = {}
for f in glob.glob(os.path.join(OUT, '*.json')):
    b = os.path.basename(f)
    if b in ('index.json', 'colloc.json'): continue
    d = json.load(open(f, encoding='utf-8')); pages[d['c']] = d
add = {}  # chữ -> [từ]
for w, l in lv.items():
    if len(w) != 2 or l > 6 or not han(w) or w not in vocab: continue
    for c in dict.fromkeys(w):
        if c in pages and any(x['w'] == w for g in pages[c]['groups'] for x in g['words']): continue
        add.setdefault(c, []).append(w)
newc = sorted(c for c in add if c not in pages)
print(f'{sum(len(v) for v in add.values())} lượt (chữ, từ) cần thêm; {len(add) - len(newc)} trang có sẵn; {len(newc)} trang mới: {"".join(newc)}')

# --- Haiku: chọn nhóm cho từ mới / đặt nhóm cho trang mới
KEY = next(l.split('=', 1)[1].strip().strip('"') for l in open(os.path.join(REPO, '.env.local'), encoding='utf-8') if l.startswith('OPENROUTER_API_KEY='))
def call(prompt):
    body = {'model': MODEL, 'temperature': 0, 'response_format': {'type': 'json_object'}, 'usage': {'include': True},
            'messages': [{'role': 'user', 'content': prompt}]}
    for _ in range(3):
        try:
            req = urllib.request.Request('https://openrouter.ai/api/v1/chat/completions', json.dumps(body).encode(),
                                         {'Authorization': 'Bearer ' + KEY, 'Content-Type': 'application/json'})
            r = json.load(urllib.request.urlopen(req, timeout=180))
            t = r['choices'][0]['message']['content'].strip()
            if t.startswith('```'): t = t.split('\n', 1)[1].rsplit('```', 1)[0]
            return json.loads(t), float(r['usage'].get('cost') or 0)
        except Exception: pass
    return None, 0
def job(c):
    cf = os.path.join(CACHE, f'{c}.json')
    if os.path.exists(cf): return c, json.load(open(cf, encoding='utf-8')), 0
    ws = '\n'.join(f'- {w} ({spaced(w)}): {vocab[w][1]}' for w in add[c])
    if c in pages:
        labels = [g['label'] for g in pages[c]['groups']]
        p = (f'Chữ Hán {c}. Các nhóm nghĩa của chữ này trong từ ghép:\n' + '\n'.join(f'[{i}] {l}' for i, l in enumerate(labels)) +
             f'\n\nXếp mỗi từ dưới đây vào nhóm mà nghĩa của chữ {c} trong từ khớp nhất (nếu không nhóm nào khớp thì chọn nhóm "khác"/"nghĩa khác" nếu có, không thì nhóm gần nhất).\n{ws}\n\n'
             'Chỉ trả JSON {"items":[{"w":"từ","g":số_nhóm}]}')
    else:
        p = (f'Chữ Hán {c}. Chia các từ ghép dưới đây thành 1–3 nhóm theo nghĩa của chữ {c} trong từ. Tên nhóm là nghĩa tiếng Việt ngắn (2–5 chữ) của chữ {c}.\n{ws}\n\n'
             'Chỉ trả JSON {"py":"pinyin của chữ","groups":[{"label":"...","words":["từ",...]}]}')
    res, cost = call(p)
    if res is not None: json.dump(res, open(cf, 'w', encoding='utf-8'), ensure_ascii=False)
    return c, res, cost
total = 0; ann = {}
with ThreadPoolExecutor(6) as ex:
    for c, res, cost in ex.map(job, list(add)):
        total += cost; ann[c] = res
print(f'chi phí lần này ${total:.4f}; lỗi gọi: {"".join(c for c, r in ann.items() if r is None)}')

def word(w, pct): return {'w': w, 'py': spaced(w), 'vi': vocab[w][1], 'pct': pct, 'hsk': lv[w]}
def finish(d):
    for g in d['groups']:
        g['words'].sort(key=lambda x: -x['pct']); g['pct'] = round(sum(x['pct'] for x in g['words']), 1)
    d['groups'].sort(key=lambda g: (g['label'].lower() in ('khác', 'nghĩa khác'), -g['pct']))
added = 0
for c, ws in add.items():
    res = ann.get(c)
    if res is None: continue
    if c in pages:
        d = pages[c]
        old = {x['w'] for g in d['groups'] for x in g['words']}
        s_old = sum(freq(w) for w in old); s_new = sum(freq(w) for w in ws); S = s_old + s_new
        for g in d['groups']:
            for x in g['words']: x['pct'] = round(x['pct'] * s_old / S, 1)
        pick = {it.get('w'): it.get('g') for it in res.get('items', [])}
        for w in ws:
            gi = pick.get(w)
            gi = gi if isinstance(gi, int) and 0 <= gi < len(d['groups']) else len(d['groups']) - 1
            d['groups'][gi]['words'].append(word(w, round(100 * freq(w) / S, 1))); added += 1
    else:
        S = sum(freq(w) for w in ws)
        groups, seen = [], set()
        for g in res.get('groups', []):
            gw = [w for w in g.get('words', []) if w in ws and w not in seen]; seen.update(gw)
            if gw: groups.append({'label': g['label'], 'words': [word(w, round(100 * freq(w) / S, 1)) for w in gw]})
        rest = [w for w in ws if w not in seen]
        if rest: groups.append({'label': 'nghĩa khác', 'words': [word(w, round(100 * freq(w) / S, 1)) for w in rest]})
        d = {'c': c, 'py': res.get('py', ''), 'hsk': min(l for w, l in lv.items() if c in w), 'src': SRC_NOTE, 'groups': groups}
        pages[c] = d; added += len(ws)
    finish(d)
print(f'đã thêm {added} lượt')
if not WRITE: sys.exit()
for c in add:
    if c in pages: dump(pages[c], os.path.join(OUT, f'{c}.json'))
index = json.load(open(os.path.join(OUT, 'index.json'), encoding='utf-8'))
have = {e['c'] for e in index}
for e in index:
    if e['c'] in add: e['n'] = sum(len(g['words']) for g in pages[e['c']]['groups'])
for c in newc:
    if c in pages and c not in have:
        d = pages[c]; index.append({'c': c, 'py': d['py'], 'hsk': d['hsk'], 'n': sum(len(g['words']) for g in d['groups'])})
index.sort(key=lambda e: e['hsk'] or 99)
dump(index, os.path.join(OUT, 'index.json'))
print('đã ghi', len(add), 'trang và index.json')
