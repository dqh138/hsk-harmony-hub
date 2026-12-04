"""Bước 3: gộp dữ liệu từ ghép (bước 1) với nhãn của mô hình (bước 2) thành JSON tĩnh cho web.
Ra: public/ghep-tu/<chữ>.json (mỗi chữ một file) và public/ghep-tu/index.json (danh sách chữ).
Chạy: python build_output.py CANDIDATES.json ANNOTDIR  (đọc thêm pinyin_fix.json của bước 2b nếu có)
"""
import json, os, sys
CAND, ANN = sys.argv[1], sys.argv[2]
REPO = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
OUT = os.path.join(REPO, 'public', 'ghep-tu')
os.makedirs(OUT, exist_ok=True)
# Tạm không xuất âm Hán Việt (chủ dự án quyết bỏ). Dữ liệu vẫn có trong kết quả bước 2, bật lại bằng True.
WITH_HV = False
data = json.load(open(CAND, encoding='utf-8'))
# Sửa tay âm Hán Việt của chữ gốc khi mô hình sai (đã soát).
HV_FIX = {'喝': ['hát']}

# Pinyin của từ nhiều cách đọc (bước 2b, fix_pinyin.py). Một từ có thể được hỏi ở nhiều chữ; gộp các câu trả lời,
# coi hai cách đọc chỉ khác thanh nhẹ là một, chỉ tách đôi khi cách đọc phụ chiếm từ 20% trở lên.
import unicodedata
def _base(x): return ''.join(ch for ch in unicodedata.normalize('NFD', x) if unicodedata.category(ch) != 'Mn')
def _marks(x): return sum(1 for ch in unicodedata.normalize('NFD', x) if unicodedata.category(ch) == 'Mn')
def _neutral_eq(a, b):
    """hai cách đọc giống nhau nếu từng âm tiết cùng vần và cùng thanh, hoặc một bên là thanh nhẹ (không dấu)"""
    sa, sb = a.split(), b.split()
    return len(sa) == len(sb) and all(_base(x) == _base(y) and (x == y or x == _base(x) or y == _base(y)) for x, y in zip(sa, sb))
WORD_FIX = {}
_fp = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'pinyin_fix.json')
if os.path.exists(_fp):
    votes = {}
    for per_char in json.load(open(_fp, encoding='utf-8')).values():
        for w, ents in per_char.items():
            for e in ents:
                v = votes.setdefault(w, {}).setdefault(e['py'], {'share': 0, 'vi': e.get('vi', '')})
                v['share'] += e['share']
    for w, d in votes.items():
        merged = {}
        for p, v in sorted(d.items(), key=lambda x: -x[1]['share']):
            key = next((m for m in merged if _neutral_eq(m, p)), None)
            if key:
                merged[key]['share'] += v['share']
                # giữ cách đọc nhiều phiếu hơn (地方 dì fang), trừ khi nó không có dấu thanh nào (chu lai → chū lái)
                if _marks(key) == 0 and _marks(p) > 0: merged[p] = merged.pop(key)
            else: merged[p] = dict(v)
        tot = sum(v['share'] for v in merged.values()) or 1
        ents = sorted(({'py': p, 'vi': v['vi'], 'share': v['share'] / tot} for p, v in merged.items()), key=lambda e: -e['share'])
        keep = [e for e in ents if e['share'] >= 0.2] or ents[:1]
        t = sum(e['share'] for e in keep)
        WORD_FIX[w] = [dict(e, share=e['share'] / t) for e in keep]

# Âm Hán Việt từng chữ (âm đầu tiên mô hình đưa cho chữ đó khi là chữ gốc).
CHAR_HV = {}
for c in data:
    p = os.path.join(ANN, f'{ord(c):x}.json')
    if os.path.exists(p):
        CHAR_HV[c] = HV_FIX.get(c) or json.load(open(p, encoding='utf-8')).get('hv') or []

def fix_hv(word, c, hv, char_hv):
    # Âm của chữ gốc trong từ phải nằm trong các âm của chữ đó. Nếu không (mô hình dịch nghĩa thay vì đọc âm,
    # vd 书记 → "bí thư"), ghép lại từ âm từng chữ; chữ nào chưa biết âm thì bỏ trống cả từ.
    s = hv.split()
    if not char_hv: return hv
    if len(s) == len(word) and s[word.index(c)].lower() in [h.lower() for h in char_hv]: return hv
    parts = [(char_hv if ch == c else CHAR_HV.get(ch) or [None])[0] for ch in word]
    return ' '.join(parts) if all(parts) else ''
_gf = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'group_fix.json')
GROUP_FIX = json.load(open(_gf, encoding='utf-8')) if os.path.exists(_gf) else {}
_wf = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'word_fix.json')
WORD_EDIT = json.load(open(_wf, encoding='utf-8')) if os.path.exists(_wf) else {}
index, skipped = [], []
for c, d in data.items():
    p = os.path.join(ANN, f'{ord(c):x}.json')
    if not os.path.exists(p) or len(d['words']) < 2:
        skipped.append(c); continue
    a = json.load(open(p, encoding='utf-8'))
    if c in HV_FIX: a['hv'] = HV_FIX[c]
    base = {w['w']: w for w in d['words']}
    seen, groups = set(), []
    for g in a['groups']:
        ws = []
        for x in g['words']:
            w = base.get(x['w'])
            if not w or x['w'] in seen: continue
            seen.add(x['w'])
            fx = WORD_FIX.get(w['w'])
            if not fx:
                ws.append({'w': w['w'], 'py': w['py'], 'hv': fix_hv(w['w'], c, x.get('hv', ''), a.get('hv', [])), 'vi': x.get('vi', ''), 'pct': w['pct'], 'hsk': w['hsk']})
            elif len(fx) == 1:  # chỉ sửa pinyin, giữ nghĩa đã gán
                ws.append({'w': w['w'], 'py': fx[0]['py'], 'hv': fix_hv(w['w'], c, x.get('hv', ''), a.get('hv', [])), 'vi': x.get('vi', ''), 'pct': w['pct'], 'hsk': w['hsk']})
            else:  # hai cách đọc thông dụng, khác nghĩa: tách hai dòng, chia % theo tỷ lệ ước lượng
                for e in fx:
                    ws.append({'w': w['w'], 'py': e['py'], 'hv': '', 'vi': e['vi'] or x.get('vi', ''), 'pct': round(w['pct'] * e['share'], 1), 'hsk': w['hsk']})
        if ws:
            groups.append({'label': g['label'], 'words': sorted(ws, key=lambda w: -w['pct'])})
    rest = [w for w in d['words'] if w['w'] not in seen]
    if rest:
        other = next((g for g in groups if g['label'].lower() in ('khác', 'nghĩa khác')), None)
        if not other: other = {'label': 'khác', 'words': []}; groups.append(other)
        other['words'] += [{'w': w['w'], 'py': w['py'], 'hv': '', 'vi': '', 'pct': w['pct'], 'hsk': w['hsk']} for w in rest]
    # Chuyển nhóm theo group_fix.json (đã duyệt sau khi Jev kiểm tra): {chữ: {"từ|pinyin": "tên nhóm"}}
    for key, label in GROUP_FIX.get(c, {}).items():
        dst = next((g for g in groups if g['label'] == label), None)
        if not dst: continue
        for g in groups:
            hit = [w for w in g['words'] if f"{w['w']}|{w['py']}" == key]
            if hit and g is not dst:
                g['words'] = [w for w in g['words'] if w not in hit]
                dst['words'] += hit
    groups = [g for g in groups if g['words']]
    # Sửa nghĩa / pinyin theo từ (word_fix.json, đã duyệt sau khi Jev kiểm tra): {"từ|pinyin": {"vi": ..., "py": ...}}
    for g in groups:
        for w in g['words']:
            fx2 = WORD_EDIT.get(f"{w['w']}|{w['py']}")
            if fx2:
                if fx2.get('vi'): w['vi'] = fx2['vi']
                if fx2.get('py'): w['py'] = fx2['py']
    for g in groups: g['words'].sort(key=lambda w: -w['pct'])
    for g in groups: g['pct'] = round(sum(w['pct'] for w in g['words']), 1)
    groups.sort(key=lambda g: (g['label'].lower() in ('khác', 'nghĩa khác'), -g['pct']))
    py = d['py']
    out = {'c': c, 'py': py, 'hv': a.get('hv', []), 'hsk': d['hsk'], 'groups': groups,
           'src': 'CC-CEDICT (CC BY-SA 4.0) · wordfreq · nhóm nghĩa, nghĩa Việt: ' + a.get('_model', 'AI')}
    if not WITH_HV:
        out.pop('hv')
        for g in groups:
            for w in g['words']: w.pop('hv')
    json.dump(out, open(os.path.join(OUT, f'{c}.json'), 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
    index.append({'c': c, 'py': py, **({'hv': (a.get('hv') or [''])[0]} if WITH_HV else {}), 'hsk': d['hsk'], 'n': sum(len(g['words']) for g in groups)})
json.dump(index, open(os.path.join(OUT, 'index.json'), 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
size = sum(os.path.getsize(os.path.join(OUT, f)) for f in os.listdir(OUT))
print(f'{len(index)} chữ ghi ra public/ghep-tu ({size/1024:.0f} KB), bỏ qua {len(skipped)}: {"".join(skipped)}')
