"""Bước 2b: với từ mà CC-CEDICT ghi nhiều cách đọc (vd 东西 dōngxī / dōngxi), hỏi mô hình cách đọc nào đúng với nghĩa đã gán.
Nếu cả hai cách đọc đều thông dụng và khác nghĩa, mô hình trả về cả hai (kèm tỷ lệ ước lượng) để tách thành hai dòng.
Kết quả ghi vào scripts/ghep-tu/pinyin_fix.json (nhỏ, đưa vào repo), build_output.py đọc file này.
Chạy: python fix_pinyin.py SRC CANDIDATES.json ANNOTDIR MODEL
"""
import json, os, re, sys, time, urllib.request
from concurrent.futures import ThreadPoolExecutor
sys.path.insert(0, os.path.dirname(__file__))

SRC, CAND, ANN, MODEL = sys.argv[1:5]
HERE = os.path.dirname(os.path.abspath(__file__))
REPO = os.path.abspath(os.path.join(HERE, '..', '..'))
OUT = os.path.join(HERE, 'pinyin_fix.json')
KEY = next(l.split('=', 1)[1].strip().strip('"') for l in open(os.path.join(REPO, '.env.local'), encoding='utf-8') if l.startswith('OPENROUTER_API_KEY='))

# pinyin số → có dấu (dùng lại hàm của bước 1)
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

readings = {}
for line in open(os.path.join(SRC, 'cedict_ts.u8'), encoding='utf-8'):
    m = re.match(r'^(\S+) (\S+) \[([^\]]+)\] /(.+)/$', line.strip())
    if not m or line.startswith('#') or m.group(3)[:1].isupper(): continue
    p = py(m.group(3)).lower()
    readings.setdefault(m.group(2), {}).setdefault(p, []).extend(m.group(4).split('/')[:4])

data = json.load(open(CAND, encoding='utf-8'))
jobs = {}
for c, d in data.items():
    p = os.path.join(ANN, f'{ord(c):x}.json')
    if not os.path.exists(p): continue
    vi = {x['w']: x.get('vi', '') for g in json.load(open(p, encoding='utf-8'))['groups'] for x in g['words']}
    ws = [w['w'] for w in d['words'] if len(readings.get(w['w'], {})) > 1]
    if ws: jobs[c] = [(w, vi.get(w, ''), readings[w]) for w in ws]
fix = json.load(open(OUT, encoding='utf-8')) if os.path.exists(OUT) else {}
todo = [c for c in jobs if c not in fix and (len(sys.argv) < 6 or c in sys.argv[5])]
print(f'{sum(len(v) for v in jobs.values())} từ / {len(jobs)} chữ cần hỏi, {len(todo)} chữ chưa có kết quả')

PROMPT = """Các từ tiếng Trung dưới đây có nhiều cách đọc trong từ điển CC-CEDICT. Với mỗi từ, chọn cách đọc khớp với nghĩa tiếng Việt đã gán (nghĩa này đang hiển thị cho người học).
Nếu hai cách đọc đều thông dụng trong tiếng Trung hiện đại và mang nghĩa khác nhau (vd 东西 dōngxī "phía đông và tây" / dōngxi "đồ vật"), trả về cả hai, mỗi cách đọc kèm nghĩa tiếng Việt ngắn và tỷ lệ sử dụng ước lượng (tổng = 1). Cách đọc cổ, hiếm, phương ngữ hoặc tên riêng thì bỏ.
Chỉ chọn trong các cách đọc đã cho, giữ nguyên cách viết pinyin.

{items}

Chỉ trả về JSON: {{"<từ>": [{{"py": "...", "vi": "...", "share": 1.0}}], ...}}"""

def ask(c):
    items = '\n\n'.join(f"Từ {w} (nghĩa đang gán: {vi or 'chưa có'})\n" + '\n'.join(f"  - {p}: {'; '.join(d[:4])}" for p, d in rd.items()) for w, vi, rd in jobs[c])
    body = json.dumps({'model': MODEL, 'temperature': 0, 'max_tokens': 1500, 'messages': [{'role': 'user', 'content': PROMPT.format(items=items)}]}).encode()
    for attempt in range(3):
        try:
            req = urllib.request.Request('https://openrouter.ai/api/v1/chat/completions', body, {'Authorization': f'Bearer {KEY}', 'Content-Type': 'application/json'})
            r = json.load(urllib.request.urlopen(req, timeout=120))
            j = json.loads(re.search(r'\{.*\}', r['choices'][0]['message']['content'], re.S).group(0))
            ok = {}
            for w, _, rd in jobs[c]:
                ents = [e for e in j.get(w, []) if e.get('py', '').lower() in rd]
                if ents:
                    s = sum(float(e.get('share', 1)) for e in ents) or 1
                    ok[w] = [{'py': e['py'].lower(), 'vi': e.get('vi', ''), 'share': round(float(e.get('share', 1)) / s, 2)} for e in ents]
            return c, ok, r.get('usage', {}).get('cost', 0) or 0
        except Exception as e:
            err = str(e)[:100]; time.sleep(3 * (attempt + 1))
    print(c, 'LỖI', err); return c, None, 0

cost = 0
with ThreadPoolExecutor(8) as ex:
    for c, ok, usd in ex.map(ask, todo):
        cost += usd
        if ok is not None: fix[c] = ok
json.dump(fix, open(OUT, 'w', encoding='utf-8'), ensure_ascii=False, indent=1, sort_keys=True)
print(f'xong, chi phí lượt này {cost:.4f} USD')
