"""
Preenche a coluna IPA (2ª coluna) das palavras do dia a partir do dicionário de pronúncia CMU
(inglês americano). Uso:
    python3 docs/preencher-ipa.py caminho/cmudict.dict src/content/words/d*.ts
Baixe o dicionário em https://github.com/cmusphinx/cmudict (arquivo cmudict.dict).
Só preenche linhas com a coluna IPA vazia; palavras fora do dicionário são listadas no fim.
"""
import re, sys

V = {'AA': 'ɑ', 'AE': 'æ', 'AO': 'ɔ', 'AW': 'aʊ', 'AY': 'aɪ', 'EH': 'ɛ', 'EY': 'eɪ', 'IH': 'ɪ', 'IY': 'i', 'OW': 'oʊ', 'OY': 'ɔɪ', 'UH': 'ʊ', 'UW': 'u'}
C = {'B': 'b', 'CH': 'tʃ', 'D': 'd', 'DH': 'ð', 'F': 'f', 'G': 'ɡ', 'HH': 'h', 'JH': 'dʒ', 'K': 'k', 'L': 'l', 'M': 'm', 'N': 'n', 'NG': 'ŋ', 'P': 'p', 'R': 'r', 'S': 's', 'SH': 'ʃ', 'T': 't', 'TH': 'θ', 'V': 'v', 'W': 'w', 'Y': 'j', 'Z': 'z', 'ZH': 'ʒ'}
ONSETS = {'pl', 'pr', 'tr', 'kr', 'bl', 'br', 'dr', 'fl', 'fr', 'ɡl', 'ɡr', 'kl', 'sk', 'sp', 'st', 'sl', 'sm', 'sn', 'sw', 'tw', 'kw', 'θr', 'ʃr', 'pj', 'bj', 'kj', 'fj', 'mj', 'vj', 'hj', 'dw'}

def load(path):
    d = {}
    for line in open(path, encoding='utf-8'):
        parts = line.split('#')[0].split()
        if not parts:
            continue
        w = parts[0]
        if '(' in w:
            continue  # só a primeira pronúncia
        d[w] = parts[1:]
    return d

def word_ipa(phones):
    segs = []  # (texto, é_vogal, acento)
    for p in phones:
        m = re.match(r'([A-Z]+)(\d)?', p)
        base, st = m.group(1), m.group(2)
        if base == 'ER':
            segs.append(('ɝ' if st == '1' else 'ɚ', True, st))
        elif base == 'AH':
            segs.append(('ʌ' if st in ('1', '2') else 'ə', True, st))
        elif base in V:
            segs.append((V[base], True, st))
        else:
            segs.append((C[base], False, None))
    nvow = sum(1 for s in segs if s[1])
    out = []
    i = 0
    while i < len(segs):
        t, isv, st = segs[i]
        if isv and nvow > 1 and st in ('1', '2'):
            mark = 'ˈ' if st == '1' else 'ˌ'
            # consoantes logo antes desta vogal (já escritas em out): decide onde começa a sílaba
            j = len(out)
            cons = []
            k = i - 1
            while k >= 0 and not segs[k][1]:
                cons.insert(0, segs[k][0]); k -= 1
            take = 0
            if cons:
                take = 1
                if len(cons) >= 2 and (cons[-2] + cons[-1]) in ONSETS:
                    take = 2
                if k < 0:
                    take = len(cons)  # início da palavra
            out.insert(j - take, mark)
        out.append(t)
        i += 1
    return ''.join(out)

def phrase_ipa(term, d, missing):
    words = re.findall(r"[a-zA-Z']+", term.lower().replace('-', ' '))
    res = []
    for w in words:
        key = w.strip("'")
        if key not in d and w in d:
            key = w
        if key not in d:
            missing.add(w)
            return ''
        res.append(word_ipa(d[key]))
    return ' '.join(res)

def main():
    d = load(sys.argv[1])
    missing = set()
    for path in sys.argv[2:]:
        src = open(path, encoding='utf-8').read()
        out = []
        for line in src.split('\n'):
            parts = line.split('|')
            if len(parts) == 5 and parts[1].strip() == '':
                parts[1] = phrase_ipa(parts[0], d, missing)
                line = '|'.join(parts)
            out.append(line)
        open(path, 'w', encoding='utf-8').write('\n'.join(out))
    if missing:
        print('Fora do dicionário (IPA vazio):', ', '.join(sorted(missing)))

main()
