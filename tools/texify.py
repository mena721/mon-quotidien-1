"""Repère les formules écrites « à la main » dans le texte (y_i + h·f(t_i, y_i), ‖f‖_p, L¹, ε^(−N)…)
et les convertit en LaTeX, pour qu'elles soient affichées par KaTeX dans l'appli.
Les formules déjà écrites entre $…$ sont gardées telles quelles."""
import re, html, unicodedata

SUP = dict(zip('⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻⁼⁽⁾ⁿⁱᵖᵏᴺᵃᵇᶜᵈᵉᶠᵍʰʲˡᵐᵒʳˢᵗᵘᵛʷˣʸᶻᵅᵝᵞᵟᵋᶿᵠᵡ',
               '0123456789+-=()nipkNabcdefghjlmorstuvwxyz') )
SUP.update({'ᵅ': r'\alpha ', 'ᵝ': r'\beta ', 'ᵞ': r'\gamma ', 'ᵟ': r'\delta ', 'ᵋ': r'\varepsilon ', 'ᶿ': r'\theta ', 'ᵠ': r'\varphi ', 'ᵡ': r'\chi '})
SUB = dict(zip('₀₁₂₃₄₅₆₇₈₉₊₋₌₍₎ₐₑₒₓₕₖₗₘₙₚₛₜᵢⱼᵣᵤᵥ', '0123456789+-=()aeoxhklmnpstijruv'))
GREEK = {'α': 'alpha', 'β': 'beta', 'γ': 'gamma', 'δ': 'delta', 'ε': 'varepsilon', 'ζ': 'zeta', 'η': 'eta', 'θ': 'theta',
         'κ': 'kappa', 'λ': 'lambda', 'μ': 'mu', 'ν': 'nu', 'ξ': 'xi', 'π': 'pi', 'ρ': 'rho', 'σ': 'sigma', 'τ': 'tau',
         'φ': 'varphi', 'ϕ': 'phi', 'χ': 'chi', 'ψ': 'psi', 'ω': 'omega', 'Γ': 'Gamma', 'Δ': 'Delta', 'Θ': 'Theta',
         'Λ': 'Lambda', 'Ξ': 'Xi', 'Π': 'Pi', 'Σ': 'Sigma', 'Φ': 'Phi', 'Ψ': 'Psi', 'Ω': 'Omega'}
SYM = {'·': r'\cdot ', '∗': '*', '−': '-', '–': '-', '’': "'", '′': "'", '…': r'\dots ', '→': r'\to ', '⟶': r'\to ',
       '⇒': r'\Rightarrow ', '⇔': r'\Leftrightarrow ', '↦': r'\mapsto ', '≤': r'\le ', '≥': r'\ge ', '≠': r'\neq ',
       '≈': r'\approx ', '∼': r'\sim ', '≡': r'\equiv ', '∈': r'\in ', '∉': r'\notin ', '⊂': r'\subset ', '⊆': r'\subseteq ',
       '∩': r'\cap ', '∪': r'\cup ', '∅': r'\emptyset ', '×': r'\times ', '∞': r'\infty ', '∂': r'\partial ',
       '∇': r'\nabla ', '∫': r'\int ', '∬': r'\iint ', '∑': r'\sum ', '∏': r'\prod ', '√': r'\sqrt ', '±': r'\pm ',
       '∀': r'\forall ', '∃': r'\exists ', '‖': r'\|', 'ℝ': r'\mathbb{R}', 'ℕ': r'\mathbb{N}', 'ℤ': r'\mathbb{Z}',
       'ℂ': r'\mathbb{C}', 'ℚ': r'\mathbb{Q}', '⊥': r'\perp ', '∘': r'\circ ', '⊗': r'\otimes ', '⟨': r'\langle ',
       '⟩': r'\rangle ', '%': r'\%', '&': r'\&', '#': r'\#', '÷': r'\div '}
FUNCS = ['cos', 'sin', 'tan', 'exp', 'ln', 'log', 'max', 'min', 'sup', 'inf', 'lim', 'det', 'arg', 'cosh', 'sinh', 'tanh']
OPS = {'supp': r'\operatorname{supp}', 'Re': r'\operatorname{Re}', 'Im': r'\operatorname{Im}', 'div': r'\operatorname{div}',
       'rot': r'\operatorname{rot}', 'grad': r'\operatorname{grad}', 'tr': r'\operatorname{tr}', 'Var': r'\operatorname{Var}'}
ALLOWED = set(FUNCS) | set(OPS) | {'loc', 'dx', 'dy', 'dz', 'dt', 'ds', 'dθ', 'fg', 'xy'}
STRONG = set('_^=≤≥<>→⟶⇒⇔↦∫∬‖∈∉∗·∂∞ℝℕℤℂℚ≈≠⊂⊆∩∪∅×∑∏√±∀∃∇⊥∘⟨⟩') | set(SUP) | set(SUB) | set(GREEK)
CLOSE = '.,;:!?'


def _word_ok(tok):
    """Un mot peut-il faire partie d'une formule ? (pas de mot français)"""
    core = tok.strip(CLOSE + '()[]{}|')
    if tok in ('p.p.', 'p.p', 'ssi', 'si', 'et', 'ou', 'avec', 'pour', 'a', 'à', '«', '»') or '«' in tok or '»' in tok:
        return False
    for w in re.findall(r'[a-zàâäéèêëîïôöùûüç]{2,}', core.replace('\u0302', '')):
        if w not in ALLOWED:
            return False
    for w in re.findall(r'[A-Z][a-zàâäéèêëîïôöùûüç]+', core):  # Mot avec majuscule (On, Il, Euler…)
        if w not in OPS:
            return False
    if re.search(r'[àâäéèêëîïôöùûüç]', core):
        return False
    return bool(core) or tok in '+-−·*=/'


def _strong(tok):
    if any(ch in STRONG for ch in tok) or '\u0302' in tok:
        return True
    core = tok.strip(CLOSE)
    if re.fullmatch(r'[(\[|]?[A-Za-z][)\]|]?', core) and core not in ('a', 'y', 'A', 'à'):
        return True  # variable seule : f, g, x, L, N…
    if re.match(r'^[\[(].*[A-Za-z]', core) and re.search(r'[)\]]$', core) and ',' in core:
        return True  # (t, y)  [a, b]
    if re.fullmatch(r'[A-Za-z]+\(.*\)?', core) and len(core) <= 8 and core.split('(')[0] in FUNCS + list(OPS) + list('fgyuvhkFGYKDLC'):
        return True  # f(x), cos(ωx), D(Ω)
    return False


def _braces_after(s, i):
    """s[i] == '(' : renvoie l'indice de la parenthèse fermante correspondante."""
    d = 0
    for j in range(i, len(s)):
        d += s[j] == '('
        d -= s[j] == ')'
        if d == 0:
            return j
    return -1


def to_tex(s):
    s = unicodedata.normalize('NFD', s.strip())
    s = re.sub(r'[\u0300\u0301\u0308\u0327]', '', s)
    # ^( … ) et _( … ) → ^{…}
    for op in '^_':
        i = 0
        while True:
            i = s.find(op + '(', i)
            if i < 0:
                break
            j = _braces_after(s, i + 1)
            if j < 0:
                break
            s = s[:i] + op + '{' + s[i + 2:j] + '}' + s[j + 1:]
    s = re.sub(r'\(([^()]*)\)\^(?=\s|$|[,.;])', r'\\widehat{\1}', s)           # (f ∗ g)^  → transformée
    s = re.sub(r'(\S)\u0302', r'\\hat{\1}', s)                                  # f̂
    out, i = [], 0
    while i < len(s):
        ch = s[i]
        if ch in SUP:
            j = i
            while j < len(s) and s[j] in SUP:
                j += 1
            out.append('^{' + ''.join(SUP[c] for c in s[i:j]) + '}'); i = j; continue
        if ch in SUB:
            j = i
            while j < len(s) and s[j] in SUB:
                j += 1
            out.append('_{' + ''.join(SUB[c] for c in s[i:j]) + '}'); i = j; continue
        if ch in GREEK:
            out.append('\\' + GREEK[ch] + ' '); i += 1; continue
        if ch in SYM:
            out.append(SYM[ch]); i += 1; continue
        out.append(ch); i += 1
    t = ''.join(out)
    t = re.sub(r'_([A-Za-z]{2,})', lambda m: '_{\\mathrm{' + m.group(1) + '}}', t)
    t = re.sub(r'\^([A-Za-z]{2,})', lambda m: '^{\\mathrm{' + m.group(1) + '}}', t)
    t = re.sub(r'(?<![\\A-Za-z])(' + '|'.join(sorted(FUNCS, key=len, reverse=True)) + r')(?![A-Za-z])', r'\\\1', t)
    for k, v in OPS.items():
        t = re.sub(r'(?<![\\A-Za-z])' + k + r'(?![A-Za-z])', lambda m: v, t)
    t = t.replace('\\int \\int ', '\\iint ').replace('\\|', '\\|')
    return re.sub(r'\s+', ' ', t).strip()


def span(tex, display=False):
    return '<span class="tex' + (' d' if display else '') + '" data-tex="' + html.escape(tex) + '"></span>'


def texify(raw):
    """Texte brut → HTML avec les formules en <span class="tex">."""
    parts = re.split(r'(\$[^$\n]+\$)', raw)
    res = []
    for p in parts:
        if p.startswith('$') and p.endswith('$') and len(p) > 2:
            res.append(span(p[1:-1])); continue
        toks = re.split(r'(\s+)', p)
        words = [(k, t) for k, t in enumerate(toks) if t and not t.isspace()]
        ok = [_word_ok(t) for _, t in words]
        for n, (_, t) in enumerate(words):  # « a » ou « à » entre deux opérateurs : c'est une variable
            if t.strip(CLOSE) == 'a' and not ok[n]:
                prv = words[n - 1][1] if n else ''
                nxt = words[n + 1][1] if n + 1 < len(words) else ''
                if (prv and prv[-1] in '=+−-·*/([,' and ok[n - 1]) or (nxt and nxt[0] in '+−-=·*/)]'):
                    ok[n] = True
        # suites de mots « formule »
        runs, cur = [], []
        for n, (k, t) in enumerate(words):
            if ok[n]:
                cur.append(n)
                if t.endswith('.') and not t.endswith('...') and not t.endswith('p.p.'):
                    runs.append(cur); cur = []  # fin de phrase
            else:
                if cur: runs.append(cur)
                cur = []
        if cur: runs.append(cur)
        keep = {}
        for r in runs:
            if not any(_strong(words[n][1]) for n in r):
                continue
            # on ne garde pas une ponctuation finale dans la formule
            first, last = words[r[0]][0], words[r[-1]][0]
            keep[first] = last
        out, k = [], 0
        while k < len(toks):
            if k in keep:
                last = keep[k]
                chunk = ''.join(toks[k:last + 1])
                tail = ''
                m = re.search(r'[.,;:!?]+$', chunk)
                if m and not chunk.endswith('...'):
                    tail, chunk = m.group(0), chunk[:m.start()]
                # parenthèse ouvrante isolée au début / fermante en trop à la fin
                lead = ''
                if chunk.count('(') < chunk.count(')') and chunk.endswith(')'):
                    chunk, tail = chunk[:-1], ')' + tail
                if chunk.count('(') > chunk.count(')') and chunk.startswith('('):
                    lead, chunk = '(', chunk[1:]
                res_chunk = span(to_tex(chunk)) if chunk.strip() else ''
                out.append(html.escape(lead, quote=False) + res_chunk + html.escape(tail, quote=False))
                k = last + 1
            else:
                out.append(html.escape(toks[k], quote=False)); k += 1
        res.append(''.join(out))
    return ''.join(res)
