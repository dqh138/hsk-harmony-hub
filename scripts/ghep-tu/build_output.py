"""Bước 3: gộp dữ liệu từ ghép (bước 1) với nhãn của mô hình (bước 2) thành JSON tĩnh cho web.
Ra: public/ghep-tu/<chữ>.json (mỗi chữ một file) và public/ghep-tu/index.json (danh sách chữ).
Chạy: python build_output.py CANDIDATES.json ANNOTDIR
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
            ws.append({'w': w['w'], 'py': w['py'], 'hv': fix_hv(w['w'], c, x.get('hv', ''), a.get('hv', [])), 'vi': x.get('vi', ''), 'pct': w['pct'], 'hsk': w['hsk']})
        if ws:
            groups.append({'label': g['label'], 'words': sorted(ws, key=lambda w: -w['pct'])})
    rest = [w for w in d['words'] if w['w'] not in seen]
    if rest:
        other = next((g for g in groups if g['label'].lower() in ('khác', 'nghĩa khác')), None)
        if not other: other = {'label': 'khác', 'words': []}; groups.append(other)
        other['words'] += [{'w': w['w'], 'py': w['py'], 'hv': '', 'vi': '', 'pct': w['pct'], 'hsk': w['hsk']} for w in rest]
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
