#!/usr/bin/env python3
"""Transforme le document « Fiches de révision – Partiels » (Claude Docs) en données pour l'appli.

Usage : python3 tools/doc2app.py <export.json|export.xml>
  - export.json : la réponse de l'outil de lecture du document (champ data.xml)
  - écrit revisions/matieres/fiches.js (window.FICHES)

Chaque titre de niveau 2 « Lun 21/12 – Matière : sujet » devient une fiche du planning.
Dans une fiche :
  - les listes à cocher deviennent la liste « À faire » du jour ;
  - les tableaux et les puces « **Terme** : explication » deviennent des cartes de révision ;
  - le type de carte vient du titre de section (Définitions, Théorèmes, Formules, Exercices types…).
"""
import json, re, sys, html, hashlib, unicodedata, datetime, pathlib
import xml.etree.ElementTree as ET
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from texify import texify

ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT = ROOT / 'revisions' / 'matieres' / 'fiches.js'
YEAR_START = 2026  # septembre → décembre = 2026, janvier → août = 2027

# Matières connues : nom affiché, icône, couleur. Une matière inconnue reçoit des valeurs automatiques.
SUBJECTS = {
    'methodes-numeriques': ('Méthodes numériques', 'y′', '#2f6df0'),
    'analyse-de-fourier': ('Analyse de Fourier', 'ℱ', '#bf5af2'),
    'bdd': ('Bases de données', 'BDD', '#ff9f0a'),
    'python': ('Python', 'Py', '#30b158'),
    'calcul-des-structures': ('Calcul des structures', 'Δ', '#e0243c'),
    'optimisation': ('Optimisation', '∇', '#13a0b5'),
    'marche-financier': ('Marché financier', '€', '#c9a227'),
    'quantique': ('Physique quantique', 'ψ', '#5856d6'),
    'eco-conception': ('Éco-conception', '♻', '#1d8f5a'),
}
ALIASES = {'methodes-num': 'methodes-numeriques', 'fourier': 'analyse-de-fourier', 'bases-de-donnees': 'bdd',
           'marche-fin': 'marche-financier', 'marches-financiers': 'marche-financier', 'physique-quantique': 'quantique',
           'mecanique-quantique': 'quantique', 'eco-conception': 'eco-conception', 'ecoconception': 'eco-conception'}
# Matières annoncées mais pas encore dans le document (affichées « Bientôt »)
COMING = ['calcul-des-structures', 'optimisation', 'marche-financier', 'quantique', 'eco-conception']
# Matières où les formules écrites dans le texte sont converties en LaTeX
MATH_SUBJECTS = {'methodes-numeriques', 'analyse-de-fourier', 'calcul-des-structures', 'optimisation', 'marche-financier', 'quantique'}
MATH = [False]
PALETTE = ['#ff375f', '#40c8e0', '#ff9f0a', '#30d158', '#bf5af2', '#2f6df0', '#e0243c']
DAYS = {'lun': 'Lundi', 'mar': 'Mardi', 'mer': 'Mercredi', 'jeu': 'Jeudi', 'ven': 'Vendredi', 'sam': 'Samedi', 'dim': 'Dimanche'}


def slug(s):
    s = unicodedata.normalize('NFKD', s).encode('ascii', 'ignore').decode().lower()
    s = re.sub(r'[^a-z0-9]+', '-', s).strip('-')
    return ALIASES.get(s, s)


def esc(s):
    return html.escape(s, quote=False)


def segs(t, kind='p'):
    """Morceaux (type, texte) d'un élément <text> : p = normal, b = gras, c = code."""
    out = []
    if t.text:
        out.append((kind, t.text))
    for c in t:
        if c.tag == 'code':
            out.append(('c', ''.join(c.itertext())))
        elif c.tag == 'italic':  # dans les maths, l'italique vient de « _…_ » mal lu : on remet les « _ »
            out.append((kind, '_' + ''.join(c.itertext()) + '_'))
        else:
            out += segs(c, 'b' if c.tag == 'bold' else kind)
        if c.tail:
            out.append((kind, c.tail))
    return out


def inline_math(el):
    parts = []
    for t in el:
        if t.tag == 'text':
            parts += segs(t)
        elif t.tag == 'date':
            parts.append(('p', t.get('value', '')))
    merged = []
    for k, v in parts:
        if merged and merged[-1][0] == k and k != 'c':
            merged[-1] = (k, merged[-1][1] + v)
        else:
            merged.append((k, v))
    return ''.join('<code>' + esc(v) + '</code>' if k == 'c' else ('<b>' + texify(v) + '</b>' if k == 'b' else texify(v)) for k, v in merged)


def inline(el):
    """HTML d'un paragraphe (gras, italique, code, maths $…$)."""
    if MATH[0]:
        return inline_math(el)
    out = []
    for t in el:
        if t.tag == 'text':
            out.append(text_html(t))
        elif t.tag == 'date':
            out.append(esc(t.get('value', '')))
    return ''.join(out)


def text_html(t):
    s = ''
    if t.text:
        s += fmt(t.text)
    for c in t:
        inner = text_html(c)
        if c.tag == 'bold':
            s += '<b>' + inner + '</b>'
        elif c.tag == 'italic':
            s += '<i>' + inner + '</i>'
        elif c.tag == 'code':
            s += '<code>' + esc(''.join(c.itertext())) + '</code>'
        else:
            s += inner
        if c.tail:
            s += fmt(c.tail)
    return s


def fmt(raw):
    return texify(raw) if MATH[0] else math_inline(esc(raw))


def math_inline(s):
    return re.sub(r'\$([^$\n]+)\$', lambda m: '<span class="tex" data-tex="' + html.escape(html.unescape(m.group(1))) + '"></span>', s)


def plain(el):
    return re.sub(r'\s+', ' ', ''.join(el.itertext())).strip()


def card_type(*hints):
    h = ' '.join(hints).lower()
    if re.search(r'exercice', h): return 'Exercice type'
    if re.search(r'th[ée]or[èe]me|lebesgue', h): return 'Théorème'
    if re.search(r'formule|sch[ée]ma|m[ée]thode|ordre|code|besoin', h): return 'Formule'
    if re.search(r'd[ée]finition', h): return 'Définition'
    return 'À retenir'


def cid(*parts):
    return hashlib.sha1('|'.join(parts).encode()).hexdigest()[:10]


class Day:
    def __init__(self, label, subj, title):
        self.label, self.subj, self.title = label, subj, title
        self.html, self.todo, self.cards, self.sec = [], [], [], ''


def table_cards(day, tb):
    rows = [[inline(c.find('paragraph')) if c.find('paragraph') is not None else '' for c in r.findall('cell')] for r in tb.findall('row')]
    heads = [plain(c) for c in tb.findall('row')[0].findall('cell')]
    hh = [re.sub(r'…(?=(</[^>]+>)*$)', '', ''.join(inline(p) for p in c.findall('paragraph'))) for c in tb.findall('row')[0].findall('cell')]
    if len(rows) < 2 or len(heads) < 2:
        return
    body = rows[1:]
    sec = day.sec
    if not heads[0]:  # tableau à double entrée (ex. compatibilité des verrous)
        for r in body:
            for j in range(1, len(heads)):
                if j < len(r) and r[j]:
                    q = f'<b>{r[0]}</b> · <b>{hh[j]}</b> ?'
                    day.cards.append({'type': card_type(sec), 'sec': sec, 'q': q, 'a': r[j]})
        return
    k = 1
    while k < len(heads) - 1 and heads[k - 1].endswith('…') and not heads[k].lower().startswith('alors'):
        k += 1
    typ = card_type(heads[0], sec)
    for r in body:
        if not r or not r[0]:
            continue
        if k == 1:
            q = f'<b>{r[0]}</b> — ' + ', '.join(hh[1:]) + ' ?'
        else:
            q = ' · '.join(f'{hh[i]} <b>{r[i]}</b>' for i in range(k) if r[i]) + ' — ' + ', '.join(hh[k:]) + ' ?'
        a = '<br>'.join(f'<b>{hh[i]}</b> : {r[i]}' for i in range(k, len(heads)) if i < len(r) and r[i])
        if a:
            day.cards.append({'type': typ, 'sec': sec, 'q': q, 'a': a})


def item_card(day, p):
    """Puce « **Terme** : explication » → carte."""
    kids = list(p)
    if not kids or kids[0].tag != 'text':
        return
    first = kids[0]
    b = first.find('bold')
    if b is None or (first.text or '').strip():
        return
    term = plain(b)
    rest_html = inline(p)
    m = re.match(r'^<b>.*?</b>\s*:\s*', rest_html)
    if not m or len(term) > 80:
        return
    ans = rest_html[m.end():].strip()
    if not ans:
        return
    if day.sec.lower().startswith(('ce qui tombe', 'à faire', 'a faire')):
        return
    day.cards.append({'type': card_type(day.sec, term), 'sec': day.sec, 'q': f'<b>{esc(term)}</b> ?', 'a': ans})


def block(day, el):
    tag = el.tag
    if tag == 'paragraph':
        h = el.get('heading')
        txt = inline(el)
        if h:
            day.sec = plain(el)
            day.html.append(f'<h3>{txt}</h3>')
        elif txt.strip():
            day.html.append(f'<p>{txt}</p>')
    elif tag == 'list':
        kind = el.get('kind', 'bullet')
        if kind == 'check':
            start = len(day.todo)
            items = []
            for i, li in enumerate(el.findall('listItem')):
                p = li.find('paragraph')
                t = inline(p) if p is not None else ''
                day.todo.append(t)
                items.append(f'<li><label><input type="checkbox" data-todo="{start + i}"><span>{t}</span></label></li>')
            day.html.append('<ul class="todo">' + ''.join(items) + '</ul>')
            return
        tagn = 'ol' if kind == 'ordered' else 'ul'
        items = []
        for li in el.findall('listItem'):
            parts = []
            for c in li:
                if c.tag == 'paragraph':
                    parts.append(inline(c))
                    item_card(day, c)
                else:
                    sub = Day('', '', ''); sub.sec = day.sec
                    block(sub, c)
                    parts.append(''.join(sub.html)); day.cards += sub.cards
            items.append('<li>' + ''.join(parts) + '</li>')
        day.html.append(f'<{tagn}>' + ''.join(items) + f'</{tagn}>')
    elif tag == 'table':
        rows = []
        for i, r in enumerate(el.findall('row')):
            cells = []
            for c in r.findall('cell'):
                tg = 'th' if c.get('header') == 'true' else 'td'
                cells.append(f'<{tg}>' + ''.join(inline(p) for p in c.findall('paragraph')) + f'</{tg}>')
            rows.append('<tr>' + ''.join(cells) + '</tr>')
        day.html.append('<div class="tw"><table>' + ''.join(rows) + '</table></div>')
        table_cards(day, el)
    elif tag == 'codeBlock':
        lang = el.get('language', '')
        code = ''.join(el.itertext())
        if lang in ('latex', 'tex', 'math'):
            day.html.append('<div class="tex d" data-tex="' + html.escape(code) + '"></div>')
        else:
            day.html.append(f'<pre data-lang="{esc(lang)}"><code>{esc(code)}</code></pre>')
    else:
        for c in el:
            block(day, c)


def parse(xml):
    root = ET.fromstring(xml)
    days, cur, title = [], None, ''
    for el in root:
        if el.tag == 'paragraph' and el.get('heading') == '1':
            title = plain(el); continue
        if el.tag == 'paragraph' and el.get('heading') == '2':
            t = plain(el)
            m = re.match(r'^(\w+)\.?\s+(\d{1,2})/(\d{1,2})\s*[–—-]\s*([^:]+?)\s*:\s*(.*)$', t)
            if m:
                cur = Day(t, m.group(4), m.group(5))
                MATH[0] = slug(m.group(4)) in MATH_SUBJECTS
                dd, mm = int(m.group(2)), int(m.group(3))
                cur.date = f'{YEAR_START if mm >= 8 else YEAR_START + 1}-{mm:02d}-{dd:02d}'
                cur.wd = DAYS.get(m.group(1).lower()[:3], m.group(1))
                days.append(cur)
            else:
                cur = None
            continue
        if cur is not None:
            block(cur, el)
    return title, days


def build(xml):
    title, days = parse(xml)
    subjects, out_days = {}, []
    for d in days:
        sid = slug(d.subj)
        if sid not in subjects:
            name, icon, color = SUBJECTS.get(sid, (d.subj.strip(), ''.join(w[0] for w in d.subj.split()[:2]).upper(), PALETTE[len(subjects) % len(PALETTE)]))
            subjects[sid] = {'id': sid, 'name': name, 'icon': icon, 'color': color}
        did = f'{d.date}-{sid}'
        cards = []
        seen = set()
        for c in d.cards:
            c['id'] = cid(sid, re.sub(r'<[^>]+>', '', re.sub(r'<span class="tex[^"]*" data-tex="([^"]*)"></span>', r'\1', c['q'])))
            if c['id'] in seen:
                continue
            seen.add(c['id']); c['day'] = did
            if sid == 'python' and c['type'] in ('Formule', 'À retenir'):
                c['type'] = 'Code'
            cards.append(c)
        out_days.append({'id': did, 'date': d.date, 'wd': d.wd, 'label': esc(d.label), 'subject': sid, 'title': texify(d.title) if sid in MATH_SUBJECTS else esc(d.title),
                         'html': ''.join(d.html), 'todo': d.todo, 'cards': cards})
    out_days.sort(key=lambda x: x['date'])
    coming = [{'id': s, 'name': SUBJECTS[s][0], 'icon': SUBJECTS[s][1], 'color': SUBJECTS[s][2], 'soon': True}
              for s in COMING if s not in subjects]
    return {'title': title, 'updated': datetime.datetime.now(datetime.timezone.utc).strftime('%Y-%m-%dT%H:%MZ'),
            'subjects': list(subjects.values()) + coming, 'days': out_days}


def main():
    src = pathlib.Path(sys.argv[1]).read_text()
    xml = json.loads(src)['data']['xml'] if src.lstrip().startswith('{') else src
    data = build(xml)
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text('/* Généré par tools/doc2app.py depuis le document de fiches. Ne pas modifier à la main. */\nwindow.FICHES=' +
                   json.dumps(data, ensure_ascii=False, separators=(',', ':')) + ';\n')
    n = sum(len(d['cards']) for d in data['days'])
    print(f"{len(data['days'])} fiches, {n} cartes, matières : " + ', '.join(s['name'] + (' (bientôt)' if s.get('soon') else '') for s in data['subjects']))


if __name__ == '__main__':
    main()
