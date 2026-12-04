# -*- coding: utf-8 -*-
# प्रकार ६ (गणित: प्रति एकक दर) व ७ (नवे इंग्रजी प्रश्न प्रकार) – मराठी + कन्नड
import random, itertools, collections

# ---------------- ६ गणित ----------------
def build_math(lang):
    mr = lang == 'mr'
    R = random.Random(6061 if mr else 6062)
    D = '०१२३४५६७८९' if mr else '೦೧೨೩೪೫೬೭೮೯'
    d = lambda x: ''.join(D[int(c)] for c in str(x))
    OUT = []; SEEN = set()
    C = 'मापन / महत्त्वमापन' if mr else 'ಮಾಪನ / ಪರಿಮಾಪನ'
    U_MUL = 'गुणाकार (तीन अंकी गुणिले दोन अंकी संख्येपर्यंत) शाब्दिक उदाहरणे' if mr else 'ಗುಣಾಕಾರ (ಮೂರು ಅಂಕಿಯ ಸಂಖ್ಯೆಯನ್ನು ಎರಡು ಅಂಕಿಯ ಸಂಖ್ಯೆಯಿಂದ) ಶಾಬ್ದಿಕ ಉದಾಹರಣೆಗಳು'
    U_DIV = 'भागाकार (तीन अंकी भागिले दोन अंकी संख्येपर्यंत) शाब्दिक उदाहरणे' if mr else 'ಭಾಗಾಕಾರ (ಮೂರು ಅಂಕಿಯ ಸಂಖ್ಯೆಯನ್ನು ಎರಡು ಅಂಕಿಯ ಸಂಖ್ಯೆಯಿಂದ) ಶಾಬ್ದಿಕ ಉದಾಹರಣೆಗಳು'
    U_MON = 'नाणी - नोटा (रुपये-पैसे) परस्पर रुपांतर, मूलभूत क्रियांवर आधारित शाब्दिक उदाहरणे' if mr else 'ನಾಣ್ಯ - ನೋಟುಗಳು (ರೂಪಾಯಿ-ಪೈಸೆ) ಪರಸ್ಪರ ಪರಿವರ್ತನೆ, ಮೂಲ ಕ್ರಿಯೆಗಳ ಶಾಬ್ದಿಕ ಉದಾಹರಣೆಗಳು'
    C_OP = 'संख्यांवरील क्रिया' if mr else 'ಸಂಖ್ಯೆಗಳ ಮೇಲಿನ ಕ್ರಿಯೆಗಳು'
    CUR = 'रुपये' if mr else 'ರೂಪಾಯಿ'
    if mr:
        W = [('साखरेची', 'साखर', 'किग्रॅ'), ('तांदळाची', 'तांदूळ', 'किग्रॅ'), ('गव्हाची', 'गहू', 'किग्रॅ'), ('डाळीची', 'डाळ', 'किग्रॅ'), ('कापडाची', 'कापड', 'मीटर'), ('रिबिनीची', 'रिबीन', 'मीटर'), ('दोरीची', 'दोरी', 'मीटर'), ('दुधाची', 'दूध', 'लीटर'), ('तेलाची', 'तेल', 'लीटर')]
        CNT = [('वह्यांची', 'वहीची'), ('पेनांची', 'पेनाची'), ('पेन्सिलींची', 'पेन्सिलीची'), ('फुग्यांची', 'फुग्याची'), ('चेंडूंची', 'चेंडूची')]
    else:
        W = [('ಸಕ್ಕರೆಯ', 'ಸಕ್ಕರೆ', 'ಕಿಲೋಗ್ರಾಂ'), ('ಅಕ್ಕಿಯ', 'ಅಕ್ಕಿ', 'ಕಿಲೋಗ್ರಾಂ'), ('ಗೋಧಿಯ', 'ಗೋಧಿ', 'ಕಿಲೋಗ್ರಾಂ'), ('ಬೇಳೆಯ', 'ಬೇಳೆ', 'ಕಿಲೋಗ್ರಾಂ'), ('ಬಟ್ಟೆಯ', 'ಬಟ್ಟೆ', 'ಮೀಟರ್'), ('ರಿಬ್ಬನ್‌ನ', 'ರಿಬ್ಬನ್', 'ಮೀಟರ್'), ('ಹಗ್ಗದ', 'ಹಗ್ಗ', 'ಮೀಟರ್'), ('ಹಾಲಿನ', 'ಹಾಲು', 'ಲೀಟರ್'), ('ಎಣ್ಣೆಯ', 'ಎಣ್ಣೆ', 'ಲೀಟರ್')]
        CNT = [('ಪುಸ್ತಕಗಳ', 'ಪುಸ್ತಕದ'), ('ಪೆನ್ನುಗಳ', 'ಪೆನ್ನಿನ'), ('ಪೆನ್ಸಿಲ್‌ಗಳ', 'ಪೆನ್ಸಿಲ್‌ನ'), ('ಬಲೂನುಗಳ', 'ಬಲೂನಿನ'), ('ಚೆಂಡುಗಳ', 'ಚೆಂಡಿನ')]
    def push(u, q, right, wrong):
        if q in SEEN: return
        wrong = [w for w in dict.fromkeys(wrong) if w != right][:3]
        if len(wrong) < 3: return
        SEEN.add(q); o = wrong + [right]; R.shuffle(o)
        OUT.append({'c': C if u == U_MON else C_OP, 'u': u, 'q': q, 'o': o, 'a': o.index(right)})
    rup = lambda x: '%s %s' % (d(x), CUR)
    near = lambda x: [rup(x + k) for k in (1, -1, 5, -5, 10, 2, -2, 20) if x + k > 0]
    for _ in range(6000):
        if len(OUT) >= 330: break
        kind = R.choice('ABCDEFG')
        wt = R.random() < .6
        if wt: g, nom, u = R.choice(W)
        else: gp, gs = R.choice(CNT)
        r = R.randint(4, 120); n = R.randint(2, 25); T = n * r
        if kind == 'A':
            if mr: q = ('%s %s %s किंमत %s रुपये आहे. तर प्रति %s दर किती?' % (d(n), u, g, d(T), u)) if wt else ('%s %s किंमत %s रुपये आहे. तर एकाची किंमत किती?' % (d(n), gp, d(T)))
            else: q = ('%s %s %s ಬೆಲೆ %s ರೂಪಾಯಿ ಆಗಿದೆ. ಹಾಗಾದರೆ ಪ್ರತಿ %s ದರ ಎಷ್ಟು?' % (d(n), u, g, d(T), u)) if wt else ('%s %s ಬೆಲೆ %s ರೂಪಾಯಿ ಆಗಿದೆ. ಹಾಗಾದರೆ ಒಂದರ ಬೆಲೆ ಎಷ್ಟು?' % (d(n), gp, d(T)))
            push(U_DIV, q, rup(r), near(r))
        elif kind == 'B':
            m = R.randint(2, 30)
            if mr: q = ('%s प्रति %s दर %s रुपये आहे. तर %s %s %s किंमत किती?' % (g[:-2] + 'चा', u, d(r), d(m), u, g)) if wt else ('एकाची किंमत %s रुपये आहे. तर %s %s किंमत किती?' % (d(r), d(m), gp))
            else: q = ('%s ಪ್ರತಿ %s ದರ %s ರೂಪಾಯಿ ಆಗಿದೆ. ಹಾಗಾದರೆ %s %s %s ಬೆಲೆ ಎಷ್ಟು?' % (g, u, d(r), d(m), u, g)) if wt else ('ಒಂದರ ಬೆಲೆ %s ರೂಪಾಯಿ ಆಗಿದೆ. ಹಾಗಾದರೆ %s %s ಬೆಲೆ ಎಷ್ಟು?' % (d(r), d(m), gp))
            push(U_MUL, q, rup(m * r), near(m * r))
        elif kind == 'C':
            m = R.randint(2, 30)
            if m == n: continue
            if mr: q = ('%s %s %s किंमत %s रुपये आहे. तर %s %s %s किंमत किती?' % (d(n), u, g, d(T), d(m), u, g)) if wt else ('%s %s किंमत %s रुपये आहे. तर %s %s किंमत किती?' % (d(n), gp, d(T), d(m), gp))
            else: q = ('%s %s %s ಬೆಲೆ %s ರೂಪಾಯಿ ಆಗಿದೆ. ಹಾಗಾದರೆ %s %s %s ಬೆಲೆ ಎಷ್ಟು?' % (d(n), u, g, d(T), d(m), u, g)) if wt else ('%s %s ಬೆಲೆ %s ರೂಪಾಯಿ ಆಗಿದೆ. ಹಾಗಾದರೆ %s %s ಬೆಲೆ ಎಷ್ಟು?' % (d(n), gp, d(T), d(m), gp))
            push(U_DIV, q, rup(m * r), near(m * r) + [rup(T + m), rup(T * m)])
        elif kind == 'D':
            if not wt: continue
            if mr: q = '%s प्रति %s दर %s रुपये आहे. तर %s रुपयांत किती %s %s येईल?' % (g[:-2] + 'चा', u, d(r), d(T), u, nom)
            else: q = '%s ಪ್ರತಿ %s ದರ %s ರೂಪಾಯಿ ಆಗಿದೆ. ಹಾಗಾದರೆ %s ರೂಪಾಯಿಗೆ ಎಷ್ಟು %s %s ಸಿಗುತ್ತದೆ?' % (g, u, d(r), d(T), u, nom)
            push(U_DIV, q, '%s %s' % (d(n), u), ['%s %s' % (d(x), u) for x in (n + 1, n - 1, n + 2, n - 2, n * 2) if x > 0])
        elif kind == 'E':
            m = R.randint(2, 12); pay = ((m * r) // 100 + 1) * 100; ch = pay - m * r
            if mr: q = ('प्रति %s दर %s रुपये आहे. %s %s %s खरेदी करून %s रुपये दिल्यास दुकानदार किती रुपये परत करेल?' % (u, d(r), d(m), u, nom, d(pay))) if wt else ('एकाची किंमत %s रुपये आहे. %s घेऊन %s रुपये दिल्यास दुकानदार किती रुपये परत करेल?' % (d(r), d(m), d(pay)))
            else: q = ('ಪ್ರತಿ %s ದರ %s ರೂಪಾಯಿ ಆಗಿದೆ. %s %s %s ಖರೀದಿಸಿ %s ರೂಪಾಯಿ ಕೊಟ್ಟರೆ ಅಂಗಡಿಯವನು ಎಷ್ಟು ರೂಪಾಯಿ ಹಿಂದಿರುಗಿಸುವನು?' % (u, d(r), d(m), u, nom, d(pay))) if wt else ('ಒಂದರ ಬೆಲೆ %s ರೂಪಾಯಿ ಆಗಿದೆ. %s ಖರೀದಿಸಿ %s ರೂಪಾಯಿ ಕೊಟ್ಟರೆ ಅಂಗಡಿಯವನು ಎಷ್ಟು ರೂಪಾಯಿ ಹಿಂದಿರುಗಿಸುವನು?' % (d(r), d(m), d(pay)))
            push(U_MON, q, rup(ch), near(ch))
        else:
            r2 = r + R.choice([-3, -2, 2, 3, 5]); n2 = R.randint(2, 20)
            if r2 <= 0 or n2 == n or r2 == r: continue
            T2 = n2 * r2
            if mr:
                q = 'अ दुकानात %s किग्रॅ तांदळाची किंमत %s रुपये व ब दुकानात %s किग्रॅ तांदळाची किंमत %s रुपये आहे. कोणत्या दुकानात तांदूळ स्वस्त आहे?' % (d(n), d(T), d(n2), d(T2))
                right = 'अ दुकानात' if r < r2 else 'ब दुकानात'; wrong = ['ब दुकानात' if r < r2 else 'अ दुकानात', 'दोन्ही दुकानांत सारखाच', 'सांगता येत नाही']
            else:
                q = 'ಅ ಅಂಗಡಿಯಲ್ಲಿ %s ಕಿಲೋಗ್ರಾಂ ಅಕ್ಕಿಯ ಬೆಲೆ %s ರೂಪಾಯಿ ಮತ್ತು ಬ ಅಂಗಡಿಯಲ್ಲಿ %s ಕಿಲೋಗ್ರಾಂ ಅಕ್ಕಿಯ ಬೆಲೆ %s ರೂಪಾಯಿ ಆಗಿದೆ. ಯಾವ ಅಂಗಡಿಯಲ್ಲಿ ಅಕ್ಕಿ ಅಗ್ಗವಾಗಿದೆ?' % (d(n), d(T), d(n2), d(T2))
                right = 'ಅ ಅಂಗಡಿಯಲ್ಲಿ' if r < r2 else 'ಬ ಅಂಗಡಿಯಲ್ಲಿ'; wrong = ['ಬ ಅಂಗಡಿಯಲ್ಲಿ' if r < r2 else 'ಅ ಅಂಗಡಿಯಲ್ಲಿ', 'ಎರಡೂ ಅಂಗಡಿಗಳಲ್ಲಿ ಒಂದೇ', 'ಹೇಳಲು ಸಾಧ್ಯವಿಲ್ಲ']
            push(U_DIV, q, right, wrong)
    return OUT

# ---------------- ७ इंग्रजी ----------------
def build_en():
    R = random.Random(7071)
    OUT = []; SEEN = set()
    def push(c, u, q, right, wrong, shuffle=True):
        wrong = [w for w in dict.fromkeys(wrong) if w != right][:3]
        if len(wrong) < 3: return
        key = (q, tuple(sorted(wrong + [right])))
        if key in SEEN: return
        SEEN.add(key); o = wrong + [right]
        if shuffle: R.shuffle(o)
        OUT.append({'c': c, 'u': u, 'q': q, 'o': o, 'a': o.index(right)})
    # --- Complete the pair ---
    HOME = [('Bird', 'Nest'), ('Bee', 'Hive'), ('Lion', 'Den'), ('Cow', 'Shed'), ('Dog', 'Kennel'), ('Horse', 'Stable'), ('Spider', 'Web'), ('Fish', 'Water'), ('Monkey', 'Tree'), ('Pig', 'Sty')]
    SOUND = [('Cow', 'Moo'), ('Dog', 'Bark'), ('Cat', 'Meow'), ('Lion', 'Roar'), ('Horse', 'Neigh'), ('Crow', 'Caw'), ('Duck', 'Quack'), ('Sheep', 'Bleat'), ('Frog', 'Croak'), ('Hen', 'Cluck')]
    YOUNG = [('Cow', 'Calf'), ('Dog', 'Puppy'), ('Cat', 'Kitten'), ('Horse', 'Foal'), ('Hen', 'Chick'), ('Goat', 'Kid'), ('Sheep', 'Lamb'), ('Duck', 'Duckling'), ('Lion', 'Cub'), ('Frog', 'Tadpole')]
    OPP = [('Hot', 'Cold'), ('Up', 'Down'), ('Big', 'Small'), ('Day', 'Night'), ('Happy', 'Sad'), ('Fast', 'Slow'), ('Hard', 'Soft'), ('Old', 'New'), ('Full', 'Empty'), ('Tall', 'Short'), ('Thick', 'Thin'), ('Dry', 'Wet')]
    PLU = [('Child', 'Children'), ('Man', 'Men'), ('Mouse', 'Mice'), ('Foot', 'Feet'), ('Tooth', 'Teeth'), ('Leaf', 'Leaves'), ('Knife', 'Knives'), ('Woman', 'Women'), ('Goose', 'Geese'), ('Box', 'Boxes')]
    for rel, tbl, cc, uu in [('home', HOME, 'Vocabulary', 'Names of birds and animals, their living places and sounds'), ('sound', SOUND, 'Vocabulary', 'Names of birds and animals, their living places and sounds'),
                             ('young', YOUNG, 'Vocabulary', 'Names of birds and animals, their living places and sounds'), ('opp', OPP, 'Vocabulary', 'Opposite words'), ('plu', PLU, 'Grammar', 'Singular and Plural')]:
        for (a, b), (c2, d2) in itertools.permutations(tbl, 2):
            push(cc, uu, 'Complete the pair.\n%s : %s :: %s : ......' % (a, b, c2), d2, [y for _, y in tbl if y != d2 and y != b])
    # --- Choose the related word for the group ---
    PRO = {'Farmer': 'Plough Seeds Tractor Sickle Field', 'Doctor': 'Stethoscope Medicine Injection Thermometer', 'Teacher': 'Chalk Duster Blackboard Book', 'Carpenter': 'Hammer Saw Wood Nails', 'Tailor': 'Needle Scissors Cloth Thread', 'Barber': 'Comb Razor Scissors Mirror',
           'Cook': 'Spoon Pan Stove Plate', 'Painter': 'Brush Paint Wall Ladder', 'Fisherman': 'Net Boat Fish Hook', 'Postman': 'Letters Bag Stamp Bicycle', 'Potter': 'Clay Pot Wheel Kiln', 'Driver': 'Steering Bus Road Horn', 'Gardener': 'Plants Water Spade Flowers', 'Baker': 'Bread Oven Flour Cake'}
    PRO = {k: v.split() for k, v in PRO.items()}
    for _ in range(600):
        if sum(1 for o in OUT if o['q'].startswith('Choose the related')) >= 70: break
        k = R.choice(list(PRO)); items = R.sample(PRO[k], 3)
        push('Creative Thinking', 'Writing familiar / related words with the given clues or pictures', 'Choose the related word for the group.\n%s' % ', '.join(items), k, R.sample([x for x in PRO if x != k], 3))
    CAT = {'Animals': 'Cow Dog Cat Horse Goat Lion Tiger Sheep Elephant Monkey', 'Birds': 'Crow Parrot Sparrow Peacock Eagle Owl Pigeon Duck Hen', 'Fruits': 'Apple Mango Banana Grapes Orange Guava Papaya Lemon', 'Vegetables': 'Potato Tomato Onion Carrot Brinjal Cabbage Beans Peas',
           'Flowers': 'Rose Lotus Jasmine Marigold Sunflower Lily', 'Colours': 'Red Blue Green Yellow Pink Black White Purple', 'Vehicles': 'Bus Car Train Bike Truck Cycle Auto', 'Furniture': 'Chair Table Bed Desk Shelf Sofa', 'Stationery': 'Pen Pencil Eraser Ruler Book Sharpener', 'Clothes': 'Shirt Pant Frock Cap Socks Skirt',
           'Days': 'Monday Tuesday Friday Sunday Saturday', 'Months': 'January March June July August October', 'Body parts': 'Hand Leg Eye Ear Nose Mouth Arm Foot Head Knee Finger Neck'}
    CAT = {k: v.split() for k, v in CAT.items()}
    for k, ws in CAT.items():
        others = [x for x in CAT if x != k]
        for _ in range(26):
            s = R.sample(ws, 3); o = R.choice(R.choice(others) and CAT[R.choice(others)])
            if o in ws: continue
            u = 'Parts of human body, plants, animals' if k in ('Animals', 'Birds', 'Flowers', 'Body parts') else 'Names of colours, things, shapes, vegetables, fruits, games'
            push('Vocabulary', u, 'Choose the odd one out.\n%s' % ', '.join(R.sample(s + [o], 4)), o, s)
        for _ in range(8):
            s = R.sample(ws, 3); right = k; wrong = R.sample(others, 3)
            push('Vocabulary', 'Names of colours, things, shapes, vegetables, fruits, games', 'Choose the word that names the group.\n%s' % ', '.join(s), right, wrong)
    # --- Proverbs ---
    PV = [('A stitch in time saves', 'nine'), ('Honesty is the best', 'policy'), ('Practice makes a man', 'perfect'), ('Slow and steady wins the', 'race'), ('Look before you', 'leap'), ('All that glitters is not', 'gold'), ('A friend in need is a friend', 'indeed'), ('Where there is a will there is a', 'way'),
          ('Health is', 'wealth'), ('Time and tide wait for no', 'man'), ('Many hands make', 'light work'), ('Birds of a feather flock', 'together'), ('An apple a day keeps the doctor', 'away'), ('Rome was not built in a', 'day'), ('Actions speak louder than', 'words'), ('Make hay while the sun', 'shines'),
          ('Haste makes', 'waste'), ('Better late than', 'never'), ('Union is', 'strength'), ('Charity begins at', 'home'), ('Barking dogs seldom', 'bite'), ('Every cloud has a silver', 'lining'), ("Don't judge a book by its", 'cover'), ('The early bird catches the', 'worm'), ('Two heads are better than', 'one'), ('Knowledge is', 'power')]
    ans_pool = [a for _, a in PV]
    for i, (st, a) in enumerate(PV):
        wr = R.sample([x for x in ans_pool if x != a], 3)
        push('Creative Thinking', 'Mottos, Messages', 'Complete the proverb.\n%s ......' % st, a, wr)
        push('Creative Thinking', 'Mottos, Messages', 'Choose the correct word to complete the saying.\n"%s ......"' % st, a, R.sample([x for x in ans_pool if x != a], 3))
    # --- Words from a bigger word (verified by letter multiset) ---
    COMMON = ('tea each reach teach cheat chat hat ate eat ear are care race rate hate her he the then there three tree reef cat act ace arc char chart tar tea ten net neat near ran rat ant tan pan pen pin pig big bag bat bit bet get got hot hit lit let lot not nut cut cup pup pop top tip tap map mop man men met mat mad dad did dig dog dot den end and add aid air all ale ill oil old odd ode oat out our owl own '
              'ear era err eel elephant ant pen hen then plan plane panel late tale plate pleat eleven pelt help hell ball bell bill call tall wall well will fill hill mill doll roll toll tell sell fell kill pill hall leap lap pal pale peal heal head heap hear hare hair pair pail nail rail rain main mail tail sail soil boil coil foil toil '
              'sun run urn nun fun gun bun bus but bug hug mug rug jug jog log leg beg bed red rod nod god cod cot dot hop mop sip tip zip rip rim him hem ham jam dam yam yes yet bye sky sly shy fly fry try cry dry why who how now cow row bow low law saw raw paw jaw day say may pay way bay hay lay ray'.split())
    COMMON = sorted(set(w.upper() for w in COMMON if len(w) >= 3))
    BASE = ['TEACHER', 'ELEPHANT', 'CHILDREN', 'PEACOCK', 'SCHOOL', 'FOOTBALL', 'NOTEBOOK', 'MOUNTAIN', 'BIRTHDAY', 'SUNFLOWER', 'HOLIDAY', 'CHOCOLATE', 'PAINTING', 'COMPUTER', 'HOSPITAL', 'VEGETABLE', 'KINDNESS', 'RAINBOW', 'BUTTERFLY', 'CALENDAR', 'STUDENT', 'PLANET', 'GARDEN', 'MARKET', 'ANIMAL']
    from collections import Counter
    def can(w, b):
        cw, cb = Counter(w), Counter(b)
        return all(cb[x] >= n for x, n in cw.items())
    for b in BASE:
        good = [w for w in COMMON if can(w, b) and w != b and len(w) >= 3]
        bad = [w for w in COMMON if not can(w, b)]
        for _ in range(8):
            if len(good) < 1 or len(bad) < 3: break
            g = R.choice(good); ws = R.sample([w for w in bad if abs(len(w) - len(g)) <= 1] or bad, 3)
            push('Vocabulary', 'Finding small words from the given bigger word', "Which of the following words can be made using the letters of the word '%s'?" % b, g, ws)
    # --- Match the following ---
    ANI = {'Cow': ('Moo', 'Shed', 'Calf'), 'Dog': ('Bark', 'Kennel', 'Puppy'), 'Cat': ('Meow', 'House', 'Kitten'), 'Lion': ('Roar', 'Den', 'Cub'), 'Horse': ('Neigh', 'Stable', 'Foal'), 'Duck': ('Quack', 'Pond', 'Duckling'), 'Hen': ('Cluck', 'Coop', 'Chick'), 'Sheep': ('Bleat', 'Pen', 'Lamb')}
    for rel, idx in (('sound', 0), ('home', 1), ('young one', 2)):
        for _ in range(18):
            ks = R.sample(list(ANI), 3); vals = [ANI[k][idx] for k in ks]
            perm = R.sample(range(3), 3)  # वरचे क्रमांक
            shown = [vals[p] for p in perm]
            correct = '; '.join('%s-%d' % ('ABC'[i], shown.index(vals[i]) + 1) for i in range(3))
            opts = set([correct])
            tries = 0
            while len(opts) < 4 and tries < 40:
                tries += 1; pp = R.sample(range(3), 3)
                opts.add('; '.join('%s-%d' % ('ABC'[i], pp[i] + 1) for i in range(3)))
            if len(opts) < 4: continue
            q = 'Match the animals with their %s.\nA. %s   B. %s   C. %s\n1. %s   2. %s   3. %s' % (rel, ks[0], ks[1], ks[2], shown[0], shown[1], shown[2])
            push('Vocabulary', 'Names of birds and animals, their living places and sounds', q, correct, list(opts - {correct}))
    # --- Greetings ---
    GR = [('You meet your teacher at 8 a.m.', 'Good morning'), ('You meet your friend at 3 p.m.', 'Good afternoon'), ('You meet a guest at 7 p.m.', 'Good evening'), ('You are going to bed', 'Good night'), ('Your friend has a birthday today', 'Happy birthday'), ('Your friend has won the first prize', 'Congratulations'),
          ('Someone gives you a gift', 'Thank you'), ('You are leaving your friend', 'Good bye'), ('You step on someone\'s foot by mistake', 'Sorry'), ('Someone says "Thank you" to you', 'You are welcome'), ('The new year begins', 'Happy New Year'), ('It is the festival of lights', 'Happy Diwali'), ('You meet someone for the first time', 'Nice to meet you')]
    for s, g in GR:
        push('Stock Expressions', 'Greetings', 'What will you say?\n%s.' % s, g, [x for _, x in GR if x != g] and R.sample([x for _, x in GR if x != g], 3))
    for _ in range(40):
        (s, g) = R.choice(GR); others = [p for p in GR if p[1] != g]
        wrong = ['%s – %s' % (a, b2) for a, b2 in [(s, R.choice(others)[1]) for _ in range(3)]]
        # एक बरोबर जोडी + तीन चुकीच्या (वेगवेगळ्या परिस्थिती)
        picks = R.sample(GR, 4); good = picks[0]
        opts = ['%s – %s' % (good[0], good[1])] + ['%s – %s' % (p[0], R.choice([x for _, x in GR if x not in (p[1], good[1])])) for p in picks[1:]]
        push('Stock Expressions', 'Greetings', 'Find the correct pair.', opts[0], opts[1:])
    # --- Alphabetical order ---
    POOL = 'apple ball cat dog egg fish goat hen ink jug kite lion mango nest owl pen queen rose sun tree umbrella van watch yak zebra bag cow duck frog grapes hat ice jam key lamp moon nose orange parrot rabbit sheep tiger'.split()
    ORD = [('first', 0), ('second', 1), ('third', 2), ('last', 3)]
    for _ in range(400):
        if sum(1 for o in OUT if 'alphabetical' in o['q']) >= 60: break
        ws = R.sample(POOL, 4)
        if len(set(w[0] for w in ws)) < 4: continue
        nm, ix = R.choice(ORD); sw = sorted(ws)
        push('Vocabulary', 'Dictionary Skills', 'Arrange the words in alphabetical order. Which word comes %s?\n%s' % (nm, ', '.join(ws)), sw[ix], [w for w in ws if w != sw[ix]])
    return OUT

if __name__ == '__main__':
    for l in ('mr', 'kn'):
        o = build_math(l); print(l, len(o), collections.Counter(x['u'][:12] for x in o))
    e = build_en(); print(len(e), collections.Counter((x['c'], x['u'][:20]) for x in e))
