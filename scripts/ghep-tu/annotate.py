"""Bước 2: gọi mô hình qua OpenRouter để chia từ ghép theo nhóm nghĩa của chữ, viết nghĩa tiếng Việt ngắn và âm Hán Việt.
Khoá OPENROUTER_API_KEY đọc từ .env.local (không in ra). Kết quả từng chữ lưu riêng trong OUTDIR để chạy lại không tốn tiền.
Chạy: python annotate.py CANDIDATES.json OUTDIR MODEL [chữ1chữ2... | all] [số luồng]
"""
import json, os, re, sys, time, urllib.request
from concurrent.futures import ThreadPoolExecutor

CAND, OUTDIR, MODEL = sys.argv[1], sys.argv[2], sys.argv[3]
PICK = sys.argv[4] if len(sys.argv) > 4 else 'all'
WORKERS = int(sys.argv[5]) if len(sys.argv) > 5 else 4
REPO = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
KEY = next(l.split('=', 1)[1].strip().strip('"') for l in open(os.path.join(REPO, '.env.local'), encoding='utf-8') if l.startswith('OPENROUTER_API_KEY='))
os.makedirs(OUTDIR, exist_ok=True)
data = json.load(open(CAND, encoding='utf-8'))
chars = list(data) if PICK == 'all' else [c for c in PICK if c in data]

PROMPT = """Bạn là biên soạn viên từ điển Trung–Việt cho người Việt học HSK.
Chữ gốc: {char} (pinyin {py}; gợi ý âm đọc Unihan, có thể sai hoặc là âm Nôm: {hv})
Nghĩa tiếng Anh của chữ (CC-CEDICT): {en}

Các từ ghép chứa chữ này (kèm nghĩa tiếng Anh CC-CEDICT):
{words}

Việc cần làm:
1. Xác định 2–5 nhóm nghĩa của CHỮ GỐC thể hiện trong các từ trên (ví dụ chữ 打: "đánh, đập" / "làm, tiến hành" / "gọi (điện)"). Nhãn nhóm bằng tiếng Việt, ngắn (2–5 chữ). Chữ chỉ có một nghĩa thì một nhóm.
2. Xếp mỗi từ vào đúng một nhóm theo việc chữ gốc mang nghĩa nào trong từ đó. Từ nào chữ gốc chỉ đóng vai trò âm (phiên âm, tên riêng) hoặc không xếp được thì cho vào nhóm "khác".
3. Mỗi từ: nghĩa tiếng Việt ngắn gọn, tự nhiên (1–6 chữ, dùng dấu ; nếu nhiều nghĩa), và âm Hán Việt chuẩn của cả từ (viết thường, cách nhau dấu cách; ví dụ 学生 → "học sinh", 女儿 → "nữ nhi"). Không dùng âm Nôm.
4. Âm Hán Việt chuẩn của chữ gốc (có thể nhiều âm nếu đa âm, âm thông dụng nhất trước).

Chỉ trả về JSON, không giải thích:
{{"hv": ["..."], "groups": [{{"label": "...", "words": [{{"w": "...", "vi": "...", "hv": "..."}}]}}]}}"""

def ask(c):
    path = os.path.join(OUTDIR, f'{ord(c):x}.json')
    if os.path.exists(path): return c, 'cached'
    d = data[c]
    words = '\n'.join(f"- {w['w']} ({w['py']}): {'; '.join(w['en'][:3])}" for w in d['words'])
    body = json.dumps({'model': MODEL, 'temperature': 0.2, 'max_tokens': 4000,
                       'messages': [{'role': 'user', 'content': PROMPT.format(char=c, py=d['py'], hv=', '.join(d['hv']) or 'không có', en='; '.join(d['en']), words=words)}]}).encode()
    for attempt in range(3):
        try:
            req = urllib.request.Request('https://openrouter.ai/api/v1/chat/completions', body,
                                         {'Authorization': f'Bearer {KEY}', 'Content-Type': 'application/json'})
            r = json.load(urllib.request.urlopen(req, timeout=180))
            txt = r['choices'][0]['message']['content']
            j = json.loads(re.search(r'\{.*\}', txt, re.S).group(0))
            got = {w['w'] for g in j['groups'] for w in g['words']}
            want = {w['w'] for w in d['words']}
            j['_missing'] = sorted(want - got); j['_extra'] = sorted(got - want)
            j['_usage'] = r.get('usage', {}); j['_model'] = MODEL
            json.dump(j, open(path, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
            return c, f"ok {len(j['groups'])} nhóm, thiếu {len(j['_missing'])}"
        except Exception as e:
            err = str(e)[:120]; time.sleep(3 * (attempt + 1))
    return c, 'LỖI ' + err

with ThreadPoolExecutor(WORKERS) as ex:
    for c, s in ex.map(ask, chars):
        print(c, s, flush=True)
