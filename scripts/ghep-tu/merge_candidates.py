# Gộp các file ứng viên (HSK 1–2, 3–4, 5–6) thành một, và gắn lại nhãn HSK cho từng từ theo danh sách đầy đủ (app + file ngoài HSK 5–6).
# Chạy: python -I merge_cand.py REPO EXTRA_JSON OUT CAND1 CAND2 ...
import json, os, re, sys
REPO, EXTRA, OUT, files = sys.argv[1], sys.argv[2], sys.argv[3], sys.argv[4:]
UESC = re.compile(re.escape(chr(92)) + 'u([0-9a-fA-F]{4})')
hsk = {}
for lv in range(1, 8):  # hsk1..7Vocab.ts nay theo HSK 3.0 (7 = cấp 7–9); sau khi dựng lại dữ liệu chạy retag_hsk30.py
    raw = re.findall(r'hanzi: ["`]([^"`]+)["`]', open(os.path.join(REPO, 'src', 'data', f'hsk{lv}Vocab.ts'), encoding='utf-8').read())
    for w in raw:
        hsk.setdefault(UESC.sub(lambda m: chr(int(m.group(1), 16)), w), lv)
for w, lv in json.load(open(EXTRA, encoding='utf-8')).items():
    hsk.setdefault(w, int(lv))
out, retag = {}, 0
for f in files:
    for c, v in json.load(open(f, encoding='utf-8')).items():
        if c in out: continue
        for w in v['words']:
            lv = hsk.get(w['w'])
            if lv != w.get('hsk'):
                w['hsk'] = lv; retag += 1
        out[c] = v
json.dump(out, open(OUT, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print(f'{len(out)} chữ, gắn lại nhãn HSK cho {retag} từ')
