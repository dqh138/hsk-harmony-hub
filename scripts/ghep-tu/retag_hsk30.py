# Gắn lại cấp HSK cho dữ liệu trang Ghép từ theo chuẩn HSK 3.0 (cấp 1–6, 7 = nhóm 7–9).
# Nguồn: complete-hsk-vocabulary (MIT), trường `l`: n1…n7 là HSK 3.0.
# - Cấp của từ ghép = cấp HSK 3.0 thấp nhất của từ đó (không có trong 3.0 → null).
# - Cấp của chữ = cấp thấp nhất trong các từ HSK 3.0 có chứa chữ đó (cùng cách tính với build_candidates.py).
# Chỉ sửa trường "hsk" trong public/ghep-tu/*.json (trừ colloc.json), xếp lại index.json theo cấp mới.
# Chạy: python -I scripts/ghep-tu/retag_hsk30.py REPO COMPLETE_HSK_JSON [REPORT_JSON]
import json, os, sys
sys.stdout.reconfigure(encoding="utf-8")
REPO, SRC = sys.argv[1], sys.argv[2]
REPORT = sys.argv[3] if len(sys.argv) > 3 else None
OUT = os.path.join(REPO, 'public', 'ghep-tu')
dump = lambda o, f: open(f, 'w', encoding='utf-8', newline='\n').write(json.dumps(o, ensure_ascii=False, separators=(',', ':')))

word_lv = {}
for x in json.load(open(SRC, encoding='utf-8')):
    n = [int(l[1]) for l in x['l'] if l[0] == 'n']
    if n: word_lv[x['s']] = min(n + [word_lv.get(x['s'], 9)])
char_lv = {}
for w, lv in word_lv.items():
    for ch in w: char_lv[ch] = min(lv, char_lv.get(ch, 9))

index = json.load(open(os.path.join(OUT, 'index.json'), encoding='utf-8'))
moves, words_changed, no_lv = {}, 0, []
for e in index:
    c = e['c']
    f = os.path.join(OUT, f'{c}.json')
    d = json.load(open(f, encoding='utf-8'))
    new = char_lv.get(c)
    if new is None: no_lv.append(c)
    moves[c] = (e['hsk'], new)
    e['hsk'] = d['hsk'] = new
    for g in d['groups']:
        for w in g['words']:
            lv = word_lv.get(w['w'])
            if lv != w.get('hsk'): words_changed += 1
            w['hsk'] = lv
    dump(d, f)
index.sort(key=lambda e: e['hsk'] or 99)  # sắp ổn định: giữ thứ tự cũ trong cùng cấp
dump(index, os.path.join(OUT, 'index.json'))

have = set(moves)
missing = {lv: sorted({ch for w, l in word_lv.items() if l == lv for ch in w if '一' <= ch <= '鿿' and char_lv[ch] == lv} - have) for lv in range(1, 8)}
changed = sum(1 for o, n in moves.values() if o != n)
print(f'{len(index)} chữ, đổi cấp {changed} chữ, gắn lại {words_changed} nhãn từ ghép; chữ không có trong HSK 3.0: {len(no_lv)}')
print('Chữ HSK 3.0 chưa có trang Ghép từ theo cấp:', {lv: len(v) for lv, v in missing.items()})
if REPORT:
    json.dump({'moves': moves, 'no_level': no_lv, 'missing_chars': missing}, open(REPORT, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
