"""Brasileirão: campeões, elencos marcantes e vices (2.0.35).

Junta em esc228.json:
- jogos reais com súmula (finais do Mundial de Clubes / Intercontinental e a final
  da Libertadores 2026), vindos das páginas da Wikipédia em inglês;
- "time-base" (os 11 mais usados da temporada, por jogos ou minutos) só para os
  elencos que não têm jogo marcante com escalação no banco.
Marca com b=1 as finais de Libertadores / Copa do Brasil já existentes dos elencos da lista.
Fonte bruta: bra_raw.json (gerado no navegador a partir da Wikipédia en/pt).
"""
import json, os, sys

H = os.path.dirname(os.path.abspath(__file__))
ESC = os.path.join(H, '..', 'modules', 'esc228.json')
raw = json.load(open(os.path.join(H, 'bra_raw.json'), encoding='utf-8'))
db = json.load(open(ESC, encoding='utf-8'))
M = [m for m in db['m'] if m.get('c') != 'bra' and not m.get('k', '').startswith('lib2026')]

EL = [["Cruzeiro",2003,"c"],["Santos",2004,"c"],["Corinthians",2005,"c"],["São Paulo",2006,"c"],["São Paulo",2007,"c"],["São Paulo",2008,"c"],["Flamengo",2009,"c"],["Fluminense",2010,"c"],["Corinthians",2011,"c"],["Fluminense",2012,"c"],["Cruzeiro",2013,"c"],["Cruzeiro",2014,"c"],["Corinthians",2015,"c"],["Palmeiras",2016,"c"],["Corinthians",2017,"c"],["Palmeiras",2018,"c"],["Flamengo",2019,"c"],["Flamengo",2020,"c"],["Atlético Mineiro",2021,"c"],["Palmeiras",2022,"c"],["Palmeiras",2023,"c"],["Botafogo",2024,"c"],["Flamengo",2025,"c"],["Flamengo",2026,"c"],["Corinthians",2012,"m"],["Santos",2011,"m"],["Santos",2010,"m"],["Internacional",2006,"m"],["São Paulo",2005,"m"],["Grêmio",2017,"m"],["Atlético Mineiro",2013,"m"],["Internacional",2010,"m"],["Palmeiras",2020,"m"],["Palmeiras",2021,"m"],["Fluminense",2023,"m"],["Flamengo",2022,"m"],["Palmeiras",2026,"v"],["Vasco da Gama",2011,"v"],["Athletico Paranaense",2019,"m"],["Botafogo",2023,"v"],["Internacional",2009,"v"],["Grêmio",2013,"v"]]
ALIAS = {'Vasco da Gama': 'Vasco'}
ELS = {(ALIAS.get(c, c), y) for c, y, _ in EL}
TAG = {(ALIAS.get(c, c), y): t for c, y, t in EL}
TXT = {'c': 'Campeão brasileiro', 'm': 'Elenco marcante', 'v': 'Vice brasileiro'}

FINE = {'GK': 'G', 'G': 'G'}
for p in 'RB CB LB RWB LWB SW DF Z LD LE'.split(): FINE[p] = 'D'
for p in 'DM CM AM RM LM MF V M'.split(): FINE[p] = 'M'
for p in 'RW LW CF ST SS RF LF FW A'.split(): FINE[p] = 'F'
RIGHT = set('RB RWB RM RW RF LD'.split()); LEFT = set('LB LWB LM LW LF LE'.split())

# lados (0 direita, 1 centro, 2 esquerda) e trocas para as bases só com DF/MF/FW
SIDE = {
 'Santos2004': {'Paulo César': 0, 'Léo': 2, 'Elano': 0, 'Robinho': 2},
 'Cruzeiro2014': {'Ceará': 0, 'Egídio': 2, 'Everton Ribeiro': 0, 'Willian': 2},
 'Corinthians2015': {'Fagner': 0, 'Uendel': 2, 'Malcom': 0},
 'Corinthians2017': {'Fagner': 0, 'Guilherme Arana': 2, 'Jádson': 0, 'Ángel Romero': 2},
 'Santos2010': {'Pará': 0, 'Neymar': 2, 'Wesley': 2, 'Madson': 0},
 'Palmeiras2016': {'Dudu': 2, 'Gabriel Jesus': 0},
 'Palmeiras2022': {'Gustavo Scarpa': 2, 'Dudu': 0},
 'Flamengo2026': {'Bruno Henrique': 1},
 'Flamengo2020': {'Bruno Henrique': 2},
}
SWAP = {  # dois laterais do mesmo lado: sai o de menos jogos, entra o próximo da lista
 'Cruzeiro2014': ('Mayke', [None, 'FW', 'Willian', 'Willian Farias']),
 'Palmeiras2016': ('Egídio', [None, 'A', 'Róger Guedes', 'Róger Guedes']),
}


def row(p, key):
    no, pos, name = p[0], p[1], p[2]
    full = p[3] if len(p) > 3 else name
    g = FINE.get(pos, 'M')
    sd = 0 if pos in RIGHT else 2 if pos in LEFT else 1
    sd = SIDE.get(key, {}).get(name, sd)
    r = [no, g, name, sd]
    if full and full != name:
        r.append(full)
    return r


reais = set()
for m in M:
    if m.get('c') in ('lib', 'cdb') and (m['t'], m['y']) in ELS:
        m['b'] = 1
        reais.add((m['t'], m['y']))
    elif 'b' in m:
        del m['b']

novos = []
for f in raw['fin']:
    lib = f['t'].startswith('2026 Copa Libertadores')
    st = 'Final da Libertadores' if lib else ('Final do Intercontinental' if 'Intercontinental' in f['t'] else 'Final do Mundial de Clubes')
    e = {'k': ('lib' if lib else 'bra') + str(f['y']) + f['club'].replace(' ', ''), 'c': 'lib' if lib else 'bra', 'y': f['y'],
         'st': st, 't': f['club'], 'f': '', 'vs': f['vs'], 'vf': '', 'sc': f['sc'], 'b': 1,
         'x': [row(p, '') for p in f['x']]}
    assert len(e['x']) == 11, f['t']
    novos.append(e)
    reais.add((f['club'], f['y']))
    if f['club'] == 'Palmeiras' and f['y'] == 2022:
        reais.add(('Palmeiras', 2021))  # Mundial de 2021 jogado em fev/2022

for key, v in raw['tb'].items():
    club, y = v['c'], v['y']
    if (club, y) in reais:
        continue  # há jogo real marcante: não usa time-base
    xs = [list(p) for p in v['x']]
    if key in SWAP:
        out, new = SWAP[key]
        xs = [p for p in xs if p[2] != out] + [new]
    e = {'k': 'bra' + str(y) + club.replace(' ', '') + 'tb', 'c': 'bra', 'y': y,
         'st': TXT[TAG[(club, y)]], 't': club, 'f': '', 'vs': '', 'vf': '', 'sc': '', 'tb': 1, 'b': 1,
         'x': [row(p, key) for p in xs]}
    gs = [r[1] for r in e['x']]
    assert len(e['x']) == 11 and gs.count('G') == 1 and 3 <= gs.count('D') <= 5, (key, gs)
    novos.append(e)

for e in novos:  # o vice/marcante do Mundial usa o rótulo do elenco
    if e['c'] == 'bra' and not e.get('tb'):
        e['st'] = e['st']


def from_lines(lines):
    """Ficha no formato brasileiro (goleiro; defesa; meio; ataque), sem número de camisa.
    Em cada linha com 3+ nomes, o primeiro é o lado direito e o último o esquerdo."""
    xs = []
    n = len(lines)
    for i, L in enumerate(lines):
        g = 'G' if i == 0 else 'D' if i == 1 else 'F' if i == n - 1 else 'M'
        row_ = []
        for j, p in enumerate(L):
            name, alt = (p[0], p[1]) if isinstance(p, list) else (p, None)
            sd = 1 if len(L) < 3 else 0 if j == 0 else 2 if j == len(L) - 1 else 1
            r = [None, g, name, sd]
            if alt: r.append(alt)
            row_.append(r)
        xs += row_[::-1]  # empates de lado ficam da esquerda para a direita na tela
    assert len(xs) == 11 and sum(1 for r in xs if r[1] == 'G') == 1, lines
    return xs


for f in raw.get('news', []):
    t = TAG[(ALIAS.get(f['club'], f['club']), f['y'])]
    e = {'k': 'bra' + str(f['y']) + f['club'].replace(' ', '') + 'j', 'c': 'bra', 'y': f['y'],
         'st': TXT[t] + (' · jogo do título' if f['title'] else ''), 't': f['club'], 'f': '', 'vs': f['vs'], 'vf': '',
         'sc': f['sc'], 'b': 1, 'src': f['src'], 'x': from_lines(f['lines'])}
    novos.append(e)
for f in raw.get('tbn', []):
    t = TAG[(ALIAS.get(f['club'], f['club']), f['y'])]
    novos.append({'k': 'bra' + str(f['y']) + f['club'].replace(' ', '') + 'tb', 'c': 'bra', 'y': f['y'], 'st': TXT[t],
                  't': f['club'], 'f': '', 'vs': '', 'vf': '', 'sc': '', 'tb': 1, 'b': 1, 'src': f['src'], 'x': from_lines(f['lines'])})
ks = [e['k'] for e in novos]
assert len(ks) == len(set(ks)), 'chave repetida'
db['m'] = M + novos
db['src'] = db['src'].split(' · Brasileirão')[0] + ' · Brasileirão: Wikipédia en/pt (súmulas das finais e tabelas de jogos/minutos da temporada), 12/2026'
json.dump(db, open(ESC, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
tot = {}
for m in db['m']:
    tot[m['c']] = tot.get(m['c'], 0) + 1
print('total', len(db['m']), tot, 'bra-chip', sum(1 for m in db['m'] if m.get('b')))
for e in novos:
    print(e['k'], e['st'], len(e['x']), [r[2] for r in e['x']][:4])
