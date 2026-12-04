# -*- coding: utf-8 -*-
# नवे बुद्धिमत्ता प्रश्न प्रकार (मराठी + कन्नड), नियमांनी बनवलेले – उत्तर गणिताने काढलेले
# १ विधाने/निष्कर्ष  २ नातेसंबंध  ३ रंगमालिका  ४ चिन्ह/अक्षरसंख्या कोड  ५ शब्दांची आरशातील / जलप्रतिमा
import random, itertools, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

SYL_MR = [('कमळ','क म ळ'),('आई','आ ई'),('पुस्तक','पु स्त क'),('शाळा','शा ळा'),('महाराष्ट्र','म हा रा ष्ट्र'),('विद्यार्थी','वि द्या र्थी'),('पतंग','प तं ग'),('फुलपाखरू','फु ल पा ख रू'),('सफरचंद','स फ र चं द'),('मोर','मो र'),('हत्ती','ह त्ती'),('झाड','झा ड'),('फूल','फू ल'),('घर','घ र'),('आंबा','आं बा'),('केळी','के ळी'),('चिंच','चिं च'),('टोपी','टो पी'),('कुत्रा','कु त्रा'),('मांजर','मां ज र'),('सूर्य','सू र्य'),('चंद्र','चं द्र'),('पाऊस','पा ऊ स'),('घड्याळ','घ ड्या ळ'),('दप्तर','द प्त र'),('पेन्सिल','पे न्सि ल'),('शिक्षक','शि क्ष क'),('गुलाब','गु ला ब'),('नदी','न दी'),('डोंगर','डों ग र'),('भारत','भा र त'),('सागर','सा ग र'),('वाघ','वा घ'),('सिंह','सिं ह'),('हरीण','ह री ण'),('चिमणी','चि म णी'),('कबूतर','क बू त र'),('बैल','बै ल'),('गाय','गा य'),('कलिंगड','क लिं ग ड')]
SYL_KN = [('ಕಮಲ','ಕ ಮ ಲ'),('ಮನೆ','ಮ ನೆ'),('ಹೂವು','ಹೂ ವು'),('ಗಿಡ','ಗಿ ಡ'),('ಪುಸ್ತಕ','ಪು ಸ್ತ ಕ'),('ಶಾಲೆ','ಶಾ ಲೆ'),('ನಕ್ಷತ್ರ','ನ ಕ್ಷ ತ್ರ'),('ಸೂರ್ಯ','ಸೂ ರ್ಯ'),('ವಿದ್ಯಾರ್ಥಿ','ವಿ ದ್ಯಾ ರ್ಥಿ'),('ಚಿಟ್ಟೆ','ಚಿ ಟ್ಟೆ'),('ಗುಲಾಬಿ','ಗು ಲಾ ಬಿ'),('ಅಜ್ಜಿ','ಅ ಜ್ಜಿ'),('ತಾಯಿ','ತಾ ಯಿ'),('ಮಲ್ಲಿಗೆ','ಮ ಲ್ಲಿ ಗೆ'),('ಹಕ್ಕಿ','ಹ ಕ್ಕಿ'),('ಕನ್ನಡಿ','ಕ ನ್ನ ಡಿ'),('ಮರ','ಮ ರ'),('ಆನೆ','ಆ ನೆ'),('ನವಿಲು','ನ ವಿ ಲು'),('ಕತ್ತೆ','ಕ ತ್ತೆ'),('ಪರ್ವತ','ಪ ರ್ವ ತ'),('ಹಣ್ಣು','ಹ ಣ್ಣು'),('ಅಕ್ಕಿ','ಅ ಕ್ಕಿ'),('ಬೆಟ್ಟ','ಬೆ ಟ್ಟ'),('ಸಮುದ್ರ','ಸ ಮು ದ್ರ'),('ಚಂದ್ರ','ಚಂ ದ್ರ'),('ಗೆಳೆಯ','ಗೆ ಳೆ ಯ'),('ಕಲ್ಲಂಗಡಿ','ಕ ಲ್ಲಂ ಗ ಡಿ'),('ನದಿ','ನ ದಿ'),('ಹುಲಿ','ಹು ಲಿ'),('ಸಿಂಹ','ಸಿಂ ಹ'),('ಜಿಂಕೆ','ಜಿಂ ಕೆ'),('ಕೋಗಿಲೆ','ಕೋ ಗಿ ಲೆ'),('ಹಸು','ಹ ಸು'),('ಗಡಿಯಾರ','ಗ ಡಿ ಯಾ ರ'),('ತರಕಾರಿ','ತ ರ ಕಾ ರಿ'),('ಪಕ್ಷಿ','ಪ ಕ್ಷಿ')]
for _w, _a in SYL_MR + SYL_KN:
    assert ''.join(_a.split()) == _w, _w

TERMS = {
 'mr': [('मांजरी','मांजर'),('कुत्रे','कुत्रा'),('पक्षी','पक्षी'),('मासे','मासा'),('फुले','फूल'),('झाडे','झाड'),('पुस्तके','पुस्तक'),('वह्या','वही'),('पेन्सिली','पेन्सिल'),('फळे','फळ'),('खुर्च्या','खुर्ची'),('चेंडू','चेंडू'),('दगड','दगड'),('घड्याळे','घड्याळ')],
 'kn': [('ಬೆಕ್ಕುಗಳು','ಬೆಕ್ಕು'),('ನಾಯಿಗಳು','ನಾಯಿ'),('ಹಕ್ಕಿಗಳು','ಹಕ್ಕಿ'),('ಮೀನುಗಳು','ಮೀನು'),('ಹೂವುಗಳು','ಹೂವು'),('ಗಿಡಗಳು','ಗಿಡ'),('ಪುಸ್ತಕಗಳು','ಪುಸ್ತಕ'),('ಪೆನ್ನುಗಳು','ಪೆನ್ನು'),('ಹಣ್ಣುಗಳು','ಹಣ್ಣು'),('ಕುರ್ಚಿಗಳು','ಕುರ್ಚಿ'),('ಚೆಂಡುಗಳು','ಚೆಂಡು'),('ಕಲ್ಲುಗಳು','ಕಲ್ಲು'),('ಗಡಿಯಾರಗಳು','ಗಡಿಯಾರ'),('ಹಾಳೆಗಳು','ಹಾಳೆ')]}
# (मराठी नाव, लिंग) ; कन्नड (नाव, षष्ठी, चतुर्थी)
NAMES_MR = [('रवी','m'),('सीमा','f'),('अमित','m'),('प्रिया','f'),('राहुल','m'),('गीता','f'),('मोहन','m'),('नेहा','f'),('किरण','m'),('अनिता','f'),('सागर','m'),('शोभा','f')]
NAMES_KN = [('ರವಿ','ರವಿಯ','ರವಿಗೆ'),('ಸೀಮಾ','ಸೀಮಾಳ','ಸೀಮಾಳಿಗೆ'),('ಅಮಿತ್','ಅಮಿತ್‌ನ','ಅಮಿತ್‌ಗೆ'),('ಪ್ರಿಯಾ','ಪ್ರಿಯಾಳ','ಪ್ರಿಯಾಳಿಗೆ'),('ರಾಜು','ರಾಜುವಿನ','ರಾಜುವಿಗೆ'),('ಗೀತಾ','ಗೀತಾಳ','ಗೀತಾಳಿಗೆ'),('ಮೋಹನ','ಮೋಹನನ','ಮೋಹನನಿಗೆ'),('ಶೋಭಾ','ಶೋಭಾಳ','ಶೋಭಾಳಿಗೆ'),('ಕಿರಣ','ಕಿರಣನ','ಕಿರಣನಿಗೆ'),('ಅನಿತಾ','ಅನಿತಾಳ','ಅನಿತಾಳಿಗೆ'),('ಸಾಗರ','ಸಾಗರನ','ಸಾಗರನಿಗೆ'),('ಸುನೀಲ','ಸುನೀಲನ','ಸುನೀಲನಿಗೆ')]

# ---------- तर्कशास्त्र तपासक (वेन-प्रदेश मॉडेल) ----------
def _ev(kind, x, y, model):
    if kind == 'all':
        return all((not (r >> x) & 1) or ((r >> y) & 1) for r in range(8) if model[r])
    if kind == 'some':
        return any(((r >> x) & 1) and ((r >> y) & 1) for r in range(8) if model[r])
    return not any(((r >> x) & 1) and ((r >> y) & 1) for r in range(8) if model[r])
MODELS = list(itertools.product([0, 1], repeat=8))
def classify(prem, concl):
    """ 'V' (नेहमी खरे), 'X' (खरे असेलच असे नाही), None (केवळ रिकामे-गट-नाहीत गृहीतकावर अवलंबून -> टाळा) """
    allm = [m for m in MODELS if all(_ev(k, x, y, m) for k, x, y in prem)]
    ne = [m for m in allm if all(any((r >> t) & 1 for r in range(8) if m[r]) for t in range(3))]
    if not ne:
        return 'bad'
    k, x, y = concl
    if all(_ev(k, x, y, m) for m in allm):
        return 'V'
    if any(not _ev(k, x, y, m) for m in ne):
        return 'X'
    return None

def build(lang):
    mr = lang == 'mr'
    R = random.Random(4044 if mr else 4045)
    D = '०१२३४५६७८९' if mr else '೦೧೨೩೪೫೬೭೮೯'
    def d(x): return ''.join(D[int(c)] for c in str(x))
    OUT = []; SEEN = set()
    def push(c, u, q, o, a):
        if q in SEEN: return
        if len(set(o)) != 4: return
        SEEN.add(q)
        OUT.append({'c': c, 'u': u, 'q': q, 'o': o, 'a': a})
    def add(c, u, q, right, wrong):
        wrong = [w for w in dict.fromkeys(wrong) if w != right][:3]
        if len(wrong) < 3: return
        o = wrong + [right]; R.shuffle(o)
        push(c, u, q, o, o.index(right))
    C_LOGIC = 'तर्कसंगती व अनुमान' if mr else 'ತರ್ಕಸಂಗತಿ ಹಾಗೂ ಅನುಮಾನ'
    C_ORDER = 'क्रम ओळखणे' if mr else 'ಕ್ರಮ ಗುರುತಿಸುವುದು'
    C_CODE = 'सांकेतिक भाषा' if mr else 'ಸಾಂಕೇತಿಕ ಭಾಷೆ'
    C_MIR = 'आरशातील प्रतिमा' if mr else 'ಕನ್ನಡಿಯಲ್ಲಿಯ ಪ್ರತಿಮೆ'
    C_WAT = 'जलप्रतिबिंब' if mr else 'ಜಲಪ್ರತಿಬಿಂಬ'

    # ===== १ विधाने व निष्कर्ष =====
    U1 = 'भाषिक: वय, तुलना, नावात बदल, नाती' if mr else 'ಭಾಷಿಕ: ವಯಸ್ಸು, ಹೋಲಿಕೆ, ಹೆಸರಿನಲ್ಲಿ ಬದಲಾವಣೆ, ಸಂಬಂಧಗಳು'
    T = TERMS[lang]
    def st(kind, x, y, tr):
        X, Y = tr[x], tr[y]
        if mr:
            return {'all': 'सर्व %s %s आहेत.' % (X[0], Y[0]), 'some': 'काही %s %s आहेत.' % (X[0], Y[0]), 'none': 'एकही %s %s नाही.' % (X[1], Y[1])}[kind]
        return {'all': 'ಎಲ್ಲಾ %s %s ಆಗಿವೆ.' % (X[0], Y[0]), 'some': 'ಕೆಲವು %s %s ಆಗಿವೆ.' % (X[0], Y[0]), 'none': 'ಯಾವುದೇ %s %s ಅಲ್ಲ.' % (X[1], Y[1])}[kind]
    OPT1 = (['फक्त निष्कर्ष I बरोबर आहे', 'फक्त निष्कर्ष II बरोबर आहे', 'निष्कर्ष I व II दोन्ही बरोबर आहेत', 'एकही निष्कर्ष बरोबर नाही'] if mr else
            ['ತೀರ್ಮಾನ I ಮಾತ್ರ ಸರಿ', 'ತೀರ್ಮಾನ II ಮಾತ್ರ ಸರಿ', 'ತೀರ್ಮಾನ I ಮತ್ತು II ಎರಡೂ ಸರಿ', 'ಯಾವುದೇ ತೀರ್ಮಾನ ಸರಿಯಲ್ಲ'])
    HEAD = ('खालील विधाने खरी मानून, दिलेल्या निष्कर्षांपैकी कोणते निष्कर्ष बरोबर ठरतात ते ओळखा.\nविधाने :\n' if mr else
            'ಕೆಳಗಿನ ಹೇಳಿಕೆಗಳನ್ನು ಸತ್ಯವೆಂದು ಭಾವಿಸಿ, ನೀಡಿರುವ ತೀರ್ಮಾನಗಳಲ್ಲಿ ಯಾವುದು ಸರಿ ಎಂದು ಗುರುತಿಸಿ.\nಹೇಳಿಕೆಗಳು :\n')
    KINDS = ['all', 'some', 'none']
    cache = {}
    tries = 0
    quota = [0, 0, 0, 0]
    while sum(quota) < 320 and tries < 60000:
        tries += 1
        k1, k2 = R.choice(KINDS), R.choice(KINDS)
        f1, f2 = R.random() < .5, R.random() < .5
        p1 = (k1, 0, 1) if f1 else (k1, 1, 0)
        p2 = (k2, 1, 2) if f2 else (k2, 2, 1)
        prem = [p1, p2]
        key = tuple(prem)
        if key not in cache:
            V = []; X = []
            for k in KINDS:
                for cc in ((k, 0, 2), (k, 2, 0)):
                    r = classify(prem, cc)
                    if r == 'bad': V = X = None; break
                    if r == 'V': V.append(cc)
                    elif r == 'X': X.append(cc)
                if V is None: break
            cache[key] = (V, X)
        V, X = cache[key]
        if V is None: continue
        tgt = R.randrange(4)
        if quota[tgt] >= 80: continue
        need = [(1, 0), (0, 1), (1, 1), (0, 0)][tgt]
        pools = [V if need[0] else X, V if need[1] else X]
        if not pools[0] or not pools[1]: continue
        c1 = R.choice(pools[0]); c2 = R.choice(pools[1])
        if c1 == c2: continue
        tr = R.sample(T, 3)
        q = HEAD + '\n'.join('%s. %s' % (d(i + 1), st(p[0], p[1], p[2], tr)) for i, p in enumerate(prem)) + \
            ('\nनिष्कर्ष :\n' if mr else '\nತೀರ್ಮಾನಗಳು :\n') + 'I. ' + st(c1[0], c1[1], c1[2], tr) + '\nII. ' + st(c2[0], c2[1], c2[2], tr)
        n0 = len(OUT)
        push(C_LOGIC, U1, q, list(OPT1), tgt)
        if len(OUT) > n0: quota[tgt] += 1

    # ===== २ नातेसंबंध =====
    U2 = U1
    # (मराठी साखळी, कन्नड साखळी, उत्तर-कळ)
    CH = [
     ('आईच्या वडिलांचा मुलगा', 'ತಾಯಿಯ ತಂದೆಯ ಮಗ', 'mama'),
     ('आईच्या आईचा मुलगा', 'ತಾಯಿಯ ತಾಯಿಯ ಮಗ', 'mama'),
     ('वडिलांच्या आईची मुलगी', 'ತಂದೆಯ ತಾಯಿಯ ಮಗಳು', 'atya'),
     ('वडिलांच्या वडिलांची मुलगी', 'ತಂದೆಯ ತಂದೆಯ ಮಗಳು', 'atya'),
     ('आईच्या भावाचे वडील', 'ತಾಯಿಯ ಸಹೋದರನ ತಂದೆ', 'ajoba'),
     ('आईच्या भावाची आई', 'ತಾಯಿಯ ಸಹೋದರನ ತಾಯಿ', 'aji'),
     ('वडिलांच्या बहिणीचे वडील', 'ತಂದೆಯ ಸಹೋದರಿಯ ತಂದೆ', 'ajoba'),
     ('वडिलांच्या बहिणीची आई', 'ತಂದೆಯ ಸಹೋದರಿಯ ತಾಯಿ', 'aji'),
     ('आईच्या बहिणीचे वडील', 'ತಾಯಿಯ ಸಹೋದರಿಯ ತಂದೆ', 'ajoba'),
     ('आईच्या बहिणीची आई', 'ತಾಯಿಯ ಸಹೋದರಿಯ ತಾಯಿ', 'aji'),
     ('वडिलांच्या भावाचे वडील', 'ತಂದೆಯ ಸಹೋದರನ ತಂದೆ', 'ajoba'),
     ('वडिलांच्या भावाची आई', 'ತಂದೆಯ ಸಹೋದರನ ತಾಯಿ', 'aji'),
     ('आईच्या आईच्या मुलाचा मुलगा', 'ತಾಯಿಯ ತಾಯಿಯ ಮಗನ ಮಗ', 'mamebhau'),
     ('वडिलांच्या आईच्या मुलीचा मुलगा', 'ತಂದೆಯ ತಾಯಿಯ ಮಗಳ ಮಗ', 'atebhau'),
     ('आईच्या वडिलांच्या मुलाचा मुलगा', 'ತಾಯಿಯ ತಂದೆಯ ಮಗನ ಮಗ', 'mamebhau'),
     ('वडिलांच्या बहिणीचा मुलगा', 'ತಂದೆಯ ಸಹೋದರಿಯ ಮಗ', 'atebhau'),
     ('आईच्या भावाचा मुलगा', 'ತಾಯಿಯ ಸಹೋದರನ ಮಗ', 'mamebhau'),
    ]
    if mr:
        TERM = {'mama': 'मामा', 'atya': 'आत्या', 'ajoba': 'आजोबा', 'aji': 'आजी', 'mamebhau': 'मामेभाऊ', 'atebhau': 'आतेभाऊ', 'chulat': 'चुलतभाऊ', 'masav': 'मावसभाऊ'}
        EXTRA = ['काका', 'मावशी', 'भाऊ', 'चुलतभाऊ', 'मावसभाऊ']
        FEM = {'atya', 'aji'}
        for nm, g in NAMES_MR:
            for a, b, key in CH:
                q = '%sच्या %s %sचा कोण लागतो?' % (nm, a, nm) if key not in FEM else '%sच्या %s %sची कोण लागते?' % (nm, a, nm)
                pool = [v for k2, v in TERM.items() if k2 != key and k2 not in ('masav',)] + EXTRA
                pool = [x for x in dict.fromkeys(pool) if x != TERM[key]]
                near = {'mama': ['काका', 'आजोबा', 'आत्या'], 'atya': ['मावशी', 'आजी', 'मामा'], 'ajoba': ['मामा', 'काका', 'आत्या'], 'aji': ['आत्या', 'मावशी', 'आई'], 'mamebhau': ['आतेभाऊ', 'चुलतभाऊ', 'मावसभाऊ'], 'atebhau': ['मामेभाऊ', 'चुलतभाऊ', 'मावसभाऊ']}[key]
                add(C_LOGIC, U2, q, TERM[key], near)
        INTRO = ['एका पुरुषाकडे बोट दाखवून {n} म्हणाला, "{s}" तर तो पुरुष {n}चा कोण लागतो?', 'फोटोतील एका पुरुषाकडे बोट दाखवून {n} म्हणाला, "{s}" तर तो पुरुष {n}चा कोण लागतो?']
        PT = [('त्याच्या आईचा एकुलता एक भाऊ माझे वडील आहेत.', 'atebhau'), ('त्याचे वडील माझ्या आईचे एकुलते एक भाऊ आहेत.', 'mamebhau'), ('त्याचे वडील माझ्या वडिलांचे एकुलते एक भाऊ आहेत.', 'chulat'),
              ('त्याची आई माझ्या आईची एकुलती एक बहीण आहे.', 'masav'), ('माझी आई त्याच्या वडिलांची एकुलती एक बहीण आहे.', 'mamebhau'), ('माझे वडील त्याच्या आईचे एकुलते एक भाऊ आहेत.', 'atebhau')]
        OPS = ['मामेभाऊ', 'आतेभाऊ', 'चुलतभाऊ', 'मावसभाऊ']
        for nm, g in NAMES_MR:
            for it in INTRO:
                for s, key in PT:
                    ans = TERM[key]
                    add(C_LOGIC, U2, it.format(n=nm, s=s), ans, [x for x in OPS if x != ans])
    else:
        TERM = {'mama': 'ಸೋದರಮಾವ', 'atya': 'ಅತ್ತೆ', 'ajoba': 'ಅಜ್ಜ', 'aji': 'ಅಜ್ಜಿ', 'mamebhau': 'ಸೋದರಮಾವನ ಮಗ', 'atebhau': 'ಅತ್ತೆಯ ಮಗ', 'chulat': 'ಚಿಕ್ಕಪ್ಪ ಅಥವಾ ದೊಡ್ಡಪ್ಪನ ಮಗ'}
        for nm, gen, dat in NAMES_KN:
            for a, b, key in CH:
                near = {'mama': ['ಚಿಕ್ಕಪ್ಪ', 'ಅಜ್ಜ', 'ಅತ್ತೆ'], 'atya': ['ಚಿಕ್ಕಮ್ಮ', 'ಅಜ್ಜಿ', 'ಸೋದರಮಾವ'], 'ajoba': ['ಸೋದರಮಾವ', 'ಚಿಕ್ಕಪ್ಪ', 'ತಂದೆ'], 'aji': ['ಅತ್ತೆ', 'ಚಿಕ್ಕಮ್ಮ', 'ತಾಯಿ'],
                        'mamebhau': ['ಅತ್ತೆಯ ಮಗ', 'ಚಿಕ್ಕಪ್ಪ ಅಥವಾ ದೊಡ್ಡಪ್ಪನ ಮಗ', 'ಸಹೋದರ'], 'atebhau': ['ಸೋದರಮಾವನ ಮಗ', 'ಚಿಕ್ಕಪ್ಪ ಅಥವಾ ದೊಡ್ಡಪ್ಪನ ಮಗ', 'ಸಹೋದರ']}[key]
                add(C_LOGIC, U2, '%s %s %s ಏನಾಗಬೇಕು?' % (gen, b, dat), TERM[key], near)
        INTRO = ['ಒಬ್ಬ ಪುರುಷನತ್ತ ಬೆರಳು ಮಾಡಿ {n} ಹೀಗೆ ಹೇಳಿದನು/ಳು: "{s}" ಹಾಗಾದರೆ ಆ ಪುರುಷನು {d} ಏನಾಗಬೇಕು?', 'ಛಾಯಾಚಿತ್ರದಲ್ಲಿನ ಒಬ್ಬ ಪುರುಷನತ್ತ ಬೆರಳು ಮಾಡಿ {n} ಹೀಗೆ ಹೇಳಿದನು/ಳು: "{s}" ಹಾಗಾದರೆ ಆ ಪುರುಷನು {d} ಏನಾಗಬೇಕು?']
        PT = [('ಅವನ ತಾಯಿಯ ಒಬ್ಬನೇ ಸಹೋದರ ನನ್ನ ತಂದೆ.', 'atebhau'), ('ಅವನ ತಂದೆ ನನ್ನ ತಾಯಿಯ ಒಬ್ಬನೇ ಸಹೋದರ.', 'mamebhau'), ('ಅವನ ತಂದೆ ನನ್ನ ತಂದೆಯ ಒಬ್ಬನೇ ಸಹೋದರ.', 'chulat'),
              ('ನನ್ನ ತಾಯಿ ಅವನ ತಂದೆಯ ಒಬ್ಬಳೇ ಸಹೋದರಿ.', 'mamebhau'), ('ನನ್ನ ತಂದೆ ಅವನ ತಾಯಿಯ ಒಬ್ಬನೇ ಸಹೋದರ.', 'atebhau')]
        OPS = ['ಸೋದರಮಾವನ ಮಗ', 'ಅತ್ತೆಯ ಮಗ', 'ಚಿಕ್ಕಪ್ಪ ಅಥವಾ ದೊಡ್ಡಪ್ಪನ ಮಗ', 'ಸಹೋದರ']
        for nm, gen, dat in NAMES_KN:
            for it in INTRO:
                for s, key in PT:
                    ans = TERM[key]
                    add(C_LOGIC, U2, it.format(n=nm, s=s, d=dat), ans, [x for x in OPS if x != ans])

    # ===== ३ रंगमालिका =====
    U3 = 'चिन्हांची मालिका' if mr else 'ಚಿಹ್ನೆಗಳ ಮಾಲಿಕೆ'
    COL = (['लाल', 'पिवळा', 'निळा', 'हिरवा', 'पांढरा', 'काळा', 'गुलाबी', 'जांभळा', 'केशरी', 'तपकिरी'] if mr else
           ['ಕೆಂಪು', 'ಹಳದಿ', 'ನೀಲಿ', 'ಹಸಿರು', 'ಬಿಳಿ', 'ಕಪ್ಪು', 'ಗುಲಾಬಿ', 'ನೇರಳೆ', 'ಕೇಸರಿ', 'ಕಂದು'])
    OBL = {'पिवळा': 'पिवळ्या', 'निळा': 'निळ्या', 'हिरवा': 'हिरव्या', 'पांढरा': 'पांढऱ्या', 'काळा': 'काळ्या', 'जांभळा': 'जांभळ्या'}
    for _ in range(3000):
        if len([1 for o in OUT if o['u'] == U3]) >= 300: break
        L = R.choice([3, 3, 4, 4, 5])
        pat = R.sample(COL, L)
        idx = R.randrange(L)
        lst = ', '.join(pat)
        form = R.choice('ABC')
        if form == 'A':
            n = R.randint(L + 2, 60)
            if mr:
                q = '%s या रंगांचे मणी याच क्रमाने पुन्हा पुन्हा ओवून एक माळ तयार केली आहे. तर %s व्या मण्याचा रंग कोणता?' % (lst, d(n))
            else:
                q = '%s ಬಣ್ಣದ ಮಣಿಗಳನ್ನು ಇದೇ ಕ್ರಮದಲ್ಲಿ ಮತ್ತೆ ಮತ್ತೆ ಪೋಣಿಸಿ ಒಂದು ಮಾಲೆ ಮಾಡಲಾಗಿದೆ. ಹಾಗಾದರೆ %sನೇ ಮಣಿಯ ಬಣ್ಣ ಯಾವುದು?' % (lst, d(n))
            right = pat[(n - 1) % L]
            others = [c for c in pat if c != right] + [c for c in COL if c not in pat]
            wrong = (others[:3] if L >= 4 else others[:2] + [R.choice([c for c in COL if c not in pat])])
            add(C_ORDER, U3, q, right, wrong)
        elif form == 'B':
            n = R.randint(L + 3, 50)
            col = pat[idx]; col = OBL.get(col, col) if mr else col
            cnt = n // L + (1 if n % L > idx else 0)
            if mr:
                q = '%s या रंगांचे मणी याच क्रमाने पुन्हा पुन्हा ओवून माळ तयार केली आहे. पहिल्या %s मण्यांत %s रंगाचे मणी किती असतील?' % (lst, d(n), col)
            else:
                q = '%s ಬಣ್ಣದ ಮಣಿಗಳನ್ನು ಇದೇ ಕ್ರಮದಲ್ಲಿ ಮತ್ತೆ ಮತ್ತೆ ಪೋಣಿಸಿ ಮಾಲೆ ಮಾಡಲಾಗಿದೆ. ಮೊದಲ %s ಮಣಿಗಳಲ್ಲಿ %s ಬಣ್ಣದ ಮಣಿಗಳು ಎಷ್ಟು?' % (lst, d(n), col)
            add(C_ORDER, U3, q, d(cnt), [d(x) for x in (cnt - 1, cnt + 1, cnt + 2, cnt - 2) if x > 0])
        else:
            k = R.randint(2, 9)
            col = pat[idx]; col = OBL.get(col, col) if mr else col
            pos = (k - 1) * L + idx + 1
            if mr:
                q = '%s या रंगांचे मणी याच क्रमाने पुन्हा पुन्हा ओवून माळ तयार केली आहे. %s रंगाचा %s वा मणी माळेत कितव्या क्रमांकावर असेल?' % (lst, col, d(k))
                right = d(pos) + ' वा'
                wr = [d(x) + ' वा' for x in (pos - L, pos + L, pos - 1, pos + 1, pos + 2) if x > 0]
            else:
                q = '%s ಬಣ್ಣದ ಮಣಿಗಳನ್ನು ಇದೇ ಕ್ರಮದಲ್ಲಿ ಮತ್ತೆ ಮತ್ತೆ ಪೋಣಿಸಿ ಮಾಲೆ ಮಾಡಲಾಗಿದೆ. %s ಬಣ್ಣದ %sನೇ ಮಣಿ ಮಾಲೆಯಲ್ಲಿ ಎಷ್ಟನೇ ಸ್ಥಾನದಲ್ಲಿರುತ್ತದೆ?' % (lst, col, d(k))
                right = d(pos) + 'ನೇ'
                wr = [d(x) + 'ನೇ' for x in (pos - L, pos + L, pos - 1, pos + 1, pos + 2) if x > 0]
            add(C_ORDER, U3, q, right, wr)
    # ===== ४ चिन्ह / अक्षरसंख्या कोड =====
    U4 = 'शब्द, संख्या, चिन्हे यांचा परस्पर वापर' if mr else 'ಪದ, ಸಂಖ್ಯೆ, ಚಿಹ್ನೆಗಳ ಪರಸ್ಪರ ಬಳಕೆ'
    SYM = ['$', '@', '#', '%', '&', '*', '!', '?', '£', '€']
    for _ in range(3000):
        if len([1 for o in OUT if o['u'] == U4]) >= 230: break
        s4 = R.sample(SYM, 4); v = R.sample(range(1, 10), 4)
        mp = dict(zip(s4, v))
        a, b, c = R.sample(s4, 3)
        mapt = ', '.join('%s = %s' % (s, d(mp[s])) for s in s4)
        form = R.choice(['add', 'mul', 'add3', 'mix', 'rev'])
        if form == 'rev':
            pairs = list(itertools.combinations(s4, 2))
            R.shuffle(pairs)
            tp = pairs[0]; tv = mp[tp[0]] + mp[tp[1]]
            wrong = [p for p in pairs[1:] if mp[p[0]] + mp[p[1]] != tv][:3]
            if len(wrong) < 3: continue
            q = ('%s अशी चिन्हांची किंमत दिली आहे. तर %s ही संख्या कोणत्या चिन्हांच्या बेरजेने मिळते?' % (mapt, d(tv))) if mr else \
                ('%s ಎಂದು ಚಿಹ್ನೆಗಳ ಬೆಲೆ ನೀಡಲಾಗಿದೆ. ಹಾಗಾದರೆ %s ಸಂಖ್ಯೆಯು ಯಾವ ಚಿಹ್ನೆಗಳ ಮೊತ್ತದಿಂದ ಸಿಗುತ್ತದೆ?' % (mapt, d(tv)))
            fm = lambda p: '%s + %s' % p
            add(C_CODE, U4, q, fm(tp), [fm(p) for p in wrong])
            continue
        if form == 'add': ex = '%s + %s' % (a, b); val = mp[a] + mp[b]
        elif form == 'mul': ex = '%s × %s' % (a, b); val = mp[a] * mp[b]
        elif form == 'add3': ex = '%s + %s + %s' % (a, b, c); val = mp[a] + mp[b] + mp[c]
        else: ex = '(%s + %s) × %s' % (a, b, c); val = (mp[a] + mp[b]) * mp[c]
        q = ('%s असे चिन्हांचे मूल्य आहे. तर %s = ?' % (mapt, ex)) if mr else ('%s ಎಂದು ಚಿಹ್ನೆಗಳ ಬೆಲೆಗಳಿವೆ. ಹಾಗಾದರೆ %s = ?' % (mapt, ex))
        add(C_CODE, U4, q, d(val), [d(x) for x in (val + 1, val - 1, val + 2, val - 2, val + 3) if x > 0])
    SY = SYL_MR if mr else SYL_KN
    for w1, a1 in SY:
        for w2, a2 in SY:
            n1, n2 = len(a1.split()), len(a2.split())
            if n1 == n2 or R.random() > .12: continue
            w3, a3 = R.choice(SY)
            if w3 in (w1, w2): continue
            n3 = len(a3.split())
            if mr:
                q = "एका सांकेतिक भाषेत प्रत्येक शब्दातील अक्षरांच्या संख्येवरून त्याचा कोड ठरतो. 'ɛ1' या शब्दाचा कोड '%s' व 'ɛ2' या शब्दाचा कोड '%s' आहे. तर 'ɛ3' या शब्दाचा कोड काय असेल?" % (d(n1), d(n2))
            else:
                q = "ಒಂದು ಸಾಂಕೇತಿಕ ಭಾಷೆಯಲ್ಲಿ ಪ್ರತಿ ಪದದ ಅಕ್ಷರಗಳ ಸಂಖ್ಯೆಯ ಆಧಾರದಿಂದ ಅದರ ಸಂಕೇತ ನಿರ್ಧಾರವಾಗುತ್ತದೆ. 'ɛ1' ಪದದ ಸಂಕೇತ '%s' ಮತ್ತು 'ɛ2' ಪದದ ಸಂಕೇತ '%s' ಆಗಿದೆ. ಹಾಗಾದರೆ 'ɛ3' ಪದದ ಸಂಕೇತ ಏನು?" % (d(n1), d(n2))
            q = q.replace('ɛ1', w1).replace('ɛ2', w2).replace('ɛ3', w3)
            add(C_CODE, U4, q, d(n3), [d(x) for x in (n3 - 1, n3 + 1, n3 + 2, n3 - 2) if x > 0])
    # ===== ५ शब्दांची आरशातील / जलप्रतिमा =====
    U5 = 'अक्षरे' if mr else 'ಅಕ್ಷರಗಳು'
    WATER_SAME = set('BCDEHIKOX')   # आडव्या रेषेभोवती उलटल्यावर तसेच दिसणारी
    MIRROR_SAME = set('AHIMOTUVWXY')  # उभ्या रेषेभोवती उलटल्यावर तसेच दिसणारी
    WORDS = ('COLD BOLD HOLD FOOD BEAD DISH TOOK BOOT HOOT DOOR TAIL BAT CAT BAD BED BID BOX BIKE DICE HIDE DECK DOCK HOOK BOOK CODE COKE ECHO CHEEK RAIN LAMP PEN BOY TOY FAN MAP SUN DOG PIG HEN COW OWL BIRD FISH MILK CAKE LION TIGER ROSE LEAF TREE MOON STAR SHIP KITE DRUM GATE DESK PLAN BANK FARM GOAT LAKE LAMB BELL CART DOLL FORK HAND JUMP KNOB LOCK MASK NEST PARK QUIZ ROOF SAND TENT VASE WIND YARD ZOO').split()
    WORDS = [w for w in dict.fromkeys(WORDS) if len(w) >= 3]
    LET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
    def letters_opts(word_letters, right, wrongs_from):
        wr = [x for x in dict.fromkeys(wrongs_from) if x != right]
        return wr
    SYM_WORDS = [w for w in 'MAT HAT VAT WAX TOY HIM AIM MUM MOM TOT WOW HAM HAY MAY WAY TAX MAX MATH WHAT VIM MAYA TIMA OATH OUTWIT'.split() if set(w) <= MIRROR_SAME]
    SYM_WORDS = [w for w in dict.fromkeys(SYM_WORDS) if w != w[::-1] and len(w) >= 3]
    mir_hint = 'शब्दाच्या उजव्या बाजूला उभा आरसा ठेवला आहे असे समजा.' if mr else 'ಪದದ ಬಲಭಾಗದಲ್ಲಿ ನೇರವಾಗಿ ಕನ್ನಡಿ ಇಟ್ಟಿದೆ ಎಂದು ಭಾವಿಸಿ.'
    wat_hint = 'शब्दाच्या खाली पाणी आहे व शब्दाचे प्रतिबिंब पाण्यात पडले आहे असे समजा.' if mr else 'ಪದದ ಕೆಳಗೆ ನೀರಿದೆ ಮತ್ತು ಅದರ ಪ್ರತಿಬಿಂಬ ನೀರಿನಲ್ಲಿ ಬಿದ್ದಿದೆ ಎಂದು ಭಾವಿಸಿ.'
    for w in WORDS:
        lt = list(dict.fromkeys(w))
        # जलप्रतिबिंब
        ch = [x for x in lt if x not in WATER_SAME]; un = [x for x in lt if x in WATER_SAME]
        if len(ch) == 1 and len(lt) >= 3:
            q = ("%s\n'%s' या इंग्रजी शब्दाचे जलप्रतिबिंब पाहिल्यास यातील कोणते अक्षर बदललेले दिसेल?" % (wat_hint, w)) if mr else \
                ("%s\n'%s' ಈ ಇಂಗ್ಲಿಷ್ ಪದದ ಜಲಪ್ರತಿಬಿಂಬದಲ್ಲಿ ಯಾವ ಅಕ್ಷರ ಬದಲಾದಂತೆ ಕಾಣುತ್ತದೆ?" % (wat_hint, w))
            add(C_WAT, U5, q, ch[0], un + [x for x in LET if x not in lt and x not in WATER_SAME][:1])
        if len(un) == 1 and len(lt) >= 3:
            q = ("%s\n'%s' या इंग्रजी शब्दाचे जलप्रतिबिंब पाहिल्यास यातील कोणते अक्षर तसेच (न बदललेले) दिसेल?" % (wat_hint, w)) if mr else \
                ("%s\n'%s' ಈ ಇಂಗ್ಲಿಷ್ ಪದದ ಜಲಪ್ರತಿಬಿಂಬದಲ್ಲಿ ಯಾವ ಅಕ್ಷರ ಬದಲಾಗದೆ ಹಾಗೆಯೇ ಕಾಣುತ್ತದೆ?" % (wat_hint, w))
            add(C_WAT, U5, q, un[0], ch + [x for x in LET if x not in lt and x in WATER_SAME][:1] if False else ch + [x for x in LET if x not in lt][:3])
        # आरसा (डावी-उजवी उलटापालट)
        ch = [x for x in lt if x not in MIRROR_SAME]; un = [x for x in lt if x in MIRROR_SAME]
        if len(ch) == 1 and len(lt) >= 3:
            q = ("%s\n'%s' या इंग्रजी शब्दाच्या आरशातील प्रतिमेत यातील कोणते अक्षर बदललेले (उलटे) दिसेल?" % (mir_hint, w)) if mr else \
                ("%s\n'%s' ಈ ಇಂಗ್ಲಿಷ್ ಪದದ ಕನ್ನಡಿಯ ಪ್ರತಿಮೆಯಲ್ಲಿ ಯಾವ ಅಕ್ಷರ ಬದಲಾದಂತೆ (ತಿರುಗಿದಂತೆ) ಕಾಣುತ್ತದೆ?" % (mir_hint, w))
            add(C_MIR, U5, q, ch[0], un + [x for x in LET if x not in lt][:1])
        if len(un) == 1 and len(lt) >= 3:
            q = ("%s\n'%s' या इंग्रजी शब्दाच्या आरशातील प्रतिमेत यातील कोणते अक्षर तसेच (न बदललेले) दिसेल?" % (mir_hint, w)) if mr else \
                ("%s\n'%s' ಈ ಇಂಗ್ಲಿಷ್ ಪದದ ಕನ್ನಡಿಯ ಪ್ರತಿಮೆಯಲ್ಲಿ ಯಾವ ಅಕ್ಷರ ಹಾಗೆಯೇ ಕಾಣುತ್ತದೆ?" % (mir_hint, w))
            add(C_MIR, U5, q, un[0], ch + [x for x in LET if x not in lt][:3])
    for w in SYM_WORDS:
        for pos, (i0, nm_mr, nm_kn) in enumerate([(-1, 'डावीकडून पहिले', 'ಎಡದಿಂದ ಮೊದಲ'), (0, 'डावीकडून शेवटचे', 'ಎಡದಿಂದ ಕೊನೆಯ')]):
            rev = w[::-1]
            right = rev[0] if pos == 0 else rev[-1]
            q = ("%s\nआरशातील प्रतिमेत '%s' या शब्दाचे %s अक्षर कोणते दिसेल? (दिलेली सर्व अक्षरे आरशात तशीच दिसतात असे समजा.)" % (mir_hint, w, nm_mr)) if mr else \
                ("%s\nಕನ್ನಡಿಯ ಪ್ರತಿಮೆಯಲ್ಲಿ '%s' ಪದದ %s ಅಕ್ಷರ ಯಾವುದು ಕಾಣುತ್ತದೆ? (ನೀಡಿರುವ ಎಲ್ಲ ಅಕ್ಷರಗಳು ಕನ್ನಡಿಯಲ್ಲಿ ಹಾಗೆಯೇ ಕಾಣುತ್ತವೆ ಎಂದು ಭಾವಿಸಿ.)" % (mir_hint, w, nm_kn))
            other = [x for x in dict.fromkeys(w) if x != right] + [x for x in sorted(MIRROR_SAME) if x not in w]
            add(C_MIR, U5, q, right, other[:3])
    return OUT

if __name__ == '__main__':
    import collections
    for l in ('mr', 'kn'):
        o = build(l)
        print(l, len(o), collections.Counter(x['u'] for x in o))
