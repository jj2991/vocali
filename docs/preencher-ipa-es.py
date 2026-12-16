#!/usr/bin/env python3
"""Preenche a pronúncia (AFI) das palavras em espanhol da América Latina.

Uso: python3 docs/preencher-ipa-es.py src/content/es/words/d01.ts [outros arquivos]

Cada linha de palavra tem o formato  termo|AFI|tradução|exemplo|tradução do exemplo.
Linhas com o campo AFI vazio são preenchidas; as já preenchidas ficam como estão.
Regras: seseo (c/z = s), yeísmo (ll/y = ʝ), h muda, acento pela ortografia.
"""
import re
import sys

VOWELS = set('aeiouáéíóúü')
STRONG = set('aeoáéóíú')  # í e ú acentuados formam hiato
ONSETS = {'pr', 'br', 'tr', 'dr', 'kr', 'gr', 'fr', 'pl', 'bl', 'kl', 'gl', 'fl'}
UNSTRESSED = {
    'el', 'la', 'los', 'las', 'lo', 'de', 'del', 'al', 'a', 'en', 'por', 'con', 'sin', 'que',
    'se', 'me', 'te', 'nos', 'le', 'les', 'y', 'o', 'mi', 'tu', 'su', 'mis', 'tus', 'sus', 'para',
}
PLAIN = str.maketrans('áéíóú', 'aeiou')


def units(word):
    """Divide a palavra em unidades (letra ou dígrafo) já com o som."""
    w = word.lower()
    out = []
    i = 0
    while i < len(w):
        c = w[i]
        nxt = w[i + 1] if i + 1 < len(w) else ''
        nxt2 = w[i + 2] if i + 2 < len(w) else ''
        if c == 'c' and nxt == 'h':
            out.append(('C', 'tʃ', 'ch')); i += 2; continue
        if c == 'l' and nxt == 'l':
            out.append(('C', 'ʝ', 'll')); i += 2; continue
        if c == 'r' and nxt == 'r':
            out.append(('C', 'r', 'rr')); i += 2; continue
        if c == 'q' and nxt == 'u':
            out.append(('C', 'k', 'q')); i += 2; continue
        if c == 'g' and nxt == 'u' and nxt2 in 'eéií':
            out.append(('C', 'ɡ', 'g')); i += 2; continue
        if c == 'g' and nxt == 'ü':
            out.append(('C', 'ɡ', 'g')); out.append(('V', 'u', 'u')); i += 2; continue
        if c == 'h':
            i += 1; continue
        if c == 'y':
            if i == len(w) - 1 or (not out and nxt == ''):
                out.append(('V', 'i', 'y'))
            elif out and out[-1][0] == 'V' and nxt not in VOWELS:
                out.append(('V', 'i', 'y'))
            else:
                out.append(('C', 'ʝ', 'y'))
            i += 1; continue
        if c in VOWELS:
            out.append(('V', c.translate(PLAIN).replace('ü', 'u'), c)); i += 1; continue
        if c == 'c':
            out.append(('C', 's' if nxt in 'eéií' else 'k', 'c')); i += 1; continue
        if c == 'g':
            out.append(('C', 'x' if nxt in 'eéií' else 'ɡ', 'g')); i += 1; continue
        if c == 'x':
            if w.startswith(('méxic', 'mexic', 'oaxac')):
                out.append(('C', 'x', 'j'))
            else:
                out.append(('C', 'k', 'k')); out.append(('C', 's', 's'))
            i += 1; continue
        m = {'z': 's', 'j': 'x', 'v': 'b', 'ñ': 'ɲ', 'r': 'ɾ'}
        out.append(('C', m.get(c, c), c)); i += 1
    # r forte no início e depois de n, l, s
    for k, u in enumerate(out):
        if u[2] == 'r' and (k == 0 or out[k - 1][2] in ('n', 'l', 's')):
            out[k] = ('C', 'r', 'r')
    return out


def syllables(us):
    """Agrupa as unidades em sílabas."""
    # 1) núcleos: separa hiatos entre vogais fortes
    groups = []  # lista de ('V', [unidades]) ou ('C', unidade)
    for u in us:
        if u[0] == 'V':
            if groups and groups[-1][0] == 'V':
                prev = groups[-1][1][-1]
                if prev[2] in STRONG and u[2] in STRONG:
                    groups.append(('V', [u]))
                else:
                    groups[-1][1].append(u)
            else:
                groups.append(('V', [u]))
        else:
            groups.append(('C', u))
    # 2) distribui as consoantes entre núcleos
    sylls = []
    cur = []
    pending = []
    for g in groups:
        if g[0] == 'C':
            pending.append(g[1])
            continue
        if not sylls and not cur:
            cur = pending + g[1]
        else:
            n = len(pending)
            if n == 0:
                coda, onset = [], []
            elif n == 1:
                coda, onset = [], pending
            else:
                last2 = ''.join(p[2] for p in pending[-2:]).replace('c', 'k')
                if last2 in ONSETS:
                    coda, onset = pending[:-2], pending[-2:]
                else:
                    coda, onset = pending[:-1], pending[-1:]
            cur += coda
            sylls.append(cur)
            cur = onset + g[1]
        pending = []
    cur += pending
    if cur:
        sylls.append(cur)
    return sylls


def stressed_index(word, sylls):
    for k, s in enumerate(sylls):
        if any(u[2] in 'áéíóú' for u in s):
            return k
    if len(sylls) == 1:
        return 0
    last = word.lower()[-1]
    return len(sylls) - 2 if last in 'aeiouns' else len(sylls) - 1


def ipa_syllable(s):
    vs = [u for u in s if u[0] == 'V']
    out = []
    for u in s:
        if u[0] == 'C':
            out.append(u[1])
            continue
        if len(vs) > 1 and u[1] in 'iu' and u[2] not in 'íú':
            # semivogal quando há outra vogal mais forte no núcleo
            others = [v for v in vs if v is not u]
            if any(v[1] in 'aeo' or v[2] in 'íú' for v in others) or u is vs[0]:
                out.append('j' if u[1] == 'i' else 'w')
                continue
        out.append(u[1])
    return ''.join(out)


def word_ipa(word, mark=True):
    us = units(word)
    if not us:
        return ''
    sylls = syllables(us)
    k = stressed_index(word, sylls)
    parts = [ipa_syllable(s) for s in sylls]
    if mark and len(parts) > 1:
        parts[k] = 'ˈ' + parts[k]
    return ''.join(parts)


def term_ipa(term):
    words = re.findall(r"[a-záéíóúüñ]+", term.lower())
    res = []
    for w in words:
        res.append(word_ipa(w, mark=w not in UNSTRESSED))
    return ' '.join(res)


def main(paths):
    for p in paths:
        lines = open(p, encoding='utf-8').read().split('\n')
        out = []
        for l in lines:
            parts = l.split('|')
            if len(parts) == 5 and not parts[1].strip():
                parts[1] = term_ipa(parts[0])
                l = '|'.join(parts)
            out.append(l)
        open(p, 'w', encoding='utf-8').write('\n'.join(out))


if __name__ == '__main__':
    if len(sys.argv) > 1 and sys.argv[1] == '--teste':
        for t in sys.argv[2:]:
            print(t, '→', term_ipa(t))
    else:
        main(sys.argv[1:])
