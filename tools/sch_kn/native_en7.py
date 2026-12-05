# -*- coding: utf-8 -*-
# Class 7 English (scholarship) - original questions. Same for both mediums.
import random
R = random.Random(77)
OUT = []; SEEN = set()
G = ['Vocabulary','Word Puzzles','Language Study','Grammar (Transformation of Sentences)','Creative Writing','Reading Skills','Miscellaneous']
WT = [16, 8, 24, 12, 16, 20, 4]
UN = [['Writing words using clues and contextual meanings of the words','Singular and Plural; Opposite and Similar meaning words','Word Formation','Phrases','Writing one word substitute for the clue provided','Figures of speech (Simile, Metaphor, Personification, hyperbole)','Homophones'],
['Crossword puzzles, Riddles','Grid'],
['Sentence Formation','Types of Sentences','Parts of speech','Modal auxiliaries','Tenses - Simple, Progressive, Perfect (Present, Past, Future)'],
['Punctuation','Direct - Indirect Speech (Only Statements)','Degree (Statements)'],
['Short Note','Dialogue','Slogans','Advertisements','News','E-mail','Websites','Stock Expressions'],
['Prose (60 to 70 words)'],['Games','Clock']]
def A(g, ui, q, right, wrong, ps=None):
    right = str(right); wrong = [str(w) for w in dict.fromkeys(wrong) if str(w) != right][:3]
    key = (ps or '') + '||' + q
    if len(wrong) < 3 or key in SEEN: return
    SEEN.add(key); o = wrong + [right]; R.shuffle(o)
    d = {'c': G[g], 'u': UN[g][ui], 'q': q, 'o': o, 'a': o.index(right)}
    if ps: d['ps'] = ps
    OUT.append(d)
def others(pool, ans, n=3): return R.sample([x for x in pool if x != ans], n)
# ===== 0 Vocabulary =====
CTX = [("After running for an hour, he was so ___ that he could not walk any further.","exhausted",["hungry","delighted","careless"]),
("The teacher was ___ when the whole class scored full marks.","delighted",["exhausted","furious","puzzled"]),
("It was so ___ in the room that we could not see anything.","dark",["bright","noisy","cheap"]),
("Please be ___ while crossing the busy road.","careful",["careless","cruel","lazy"]),
("The ___ boy returned the lost wallet to its owner.","honest",["greedy","lazy","rude"]),
("The soldiers showed great ___ in the battle.","courage",["fear","laziness","anger"]),
("The room was so ___ that I could hear a pin drop.","silent",["crowded","noisy","dirty"]),
("He was ___ to win the race because he had practised daily.","confident",["afraid","sleepy","lonely"]),
("The ___ of the village welcomed the guests warmly.","residents",["strangers","enemies","thieves"]),
("Heavy rain caused a ___ in the river, and many fields were under water.","flood",["drought","festival","holiday"]),
("The old man walked ___ because his legs were weak.","slowly",["quickly","loudly","happily"]),
("She felt ___ when she lost her favourite toy.","sad",["proud","hungry","excited"]),
("The thief ran away ___ when he saw the police.","swiftly",["slowly","politely","calmly"]),
("The ___ of the mountain was covered with snow.","peak",["root","pond","bottom"]),
("A ___ guards the school gate all day.","watchman",["farmer","tailor","baker"]),
("Our school library has a ___ collection of books.","vast",["tiny","bitter","narrow"]),
("The doctor gave him some ___ to cure the fever.","medicine",["furniture","toys","flowers"]),
("It is ___ to drink water from a dirty pond.","harmful",["useful","tasty","healthy"]),
("The ___ sang sweetly on the branch of the mango tree.","cuckoo",["tiger","crocodile","camel"]),
("We must ___ our elders and take care of them.","respect",["ignore","insult","trouble"]),
("The boy was ___ for his rudeness and was asked to apologise.","scolded",["praised","rewarded","thanked"]),
("They decided to ___ the meeting because the chief guest could not come.","postpone",["enjoy","repeat","finish"]),
("Her ___ smile made everyone feel welcome.","warm",["frozen","sharp","heavy"]),
("The farmer was ___ with a good harvest this year.","satisfied",["disappointed","terrified","jealous"]),
("The ___ of the exam was to test our reading skills.","purpose",["colour","weight","speed"]),
("The soup was too ___, so I added a little water.","salty",["cold","tall","loud"]),
("We use a ___ to measure the length of a table.","ruler",["spoon","needle","brush"]),
("The ___ bridge connects the two banks of the river.","long",["hungry","angry","sleepy"]),
("The students stood in a ___ to enter the hall.","queue",["circle of fire","cloud","river"]),
("The sun ___ in the east.","rises",["rise","rose","rising"])]
for s, r, w in CTX: A(0,0,'Choose the word that best completes the sentence.\n'+s,r,w)
SP = [('child','children'),('man','men'),('woman','women'),('tooth','teeth'),('foot','feet'),('mouse','mice'),('goose','geese'),('ox','oxen'),('leaf','leaves'),('wolf','wolves'),('knife','knives'),('life','lives'),('wife','wives'),('shelf','shelves'),('half','halves'),('thief','thieves'),('loaf','loaves'),('calf','calves'),('city','cities'),('baby','babies'),('lady','ladies'),('story','stories'),('country','countries'),('berry','berries'),('hero','heroes'),('potato','potatoes'),('tomato','tomatoes'),('box','boxes'),('bus','buses'),('dish','dishes'),('watch','watches'),('church','churches'),('brush','brushes'),('glass','glasses'),('fox','foxes'),('sheep','sheep'),('deer','deer'),('fish','fish'),('piano','pianos'),('photo','photos'),('radio','radios'),('roof','roofs'),('boy','boys'),('key','keys'),('day','days'),('monkey','monkeys'),('person','people'),('bench','benches'),('class','classes'),('tax','taxes')]
for s, p in SP:
    bad = [s + 's', s + 'es', s[:-1] + 'ies' if s.endswith('y') else s + 'en', s[:-1] + 'ves' if s[-1] in 'fe' else s + 'ies']
    A(0,1,'What is the plural form of ‘%s’?'%s,p,[b for b in bad if b != p] + [s + 'ren'])
    A(0,1,'What is the singular form of ‘%s’?'%p,s,[x[0] for x in SP if x[0] != s][:20] and R.sample([x[0] for x in SP if x[0] != s], 3))
OP = [('happy','sad'),('hot','cold'),('big','small'),('early','late'),('strong','weak'),('rich','poor'),('brave','cowardly'),('empty','full'),('thick','thin'),('smooth','rough'),('ancient','modern'),('sharp','blunt'),('wide','narrow'),('victory','defeat'),('generous','selfish'),('permit','forbid'),('arrive','depart'),('accept','refuse'),('increase','decrease'),('expand','shrink'),('truth','lie'),('friend','enemy'),('knowledge','ignorance'),('polite','rude'),('clever','foolish'),('noisy','silent'),('expensive','cheap'),('Bright','dull'),('safe','dangerous'),('begin','end'),('buy','sell'),('push','pull'),('ascend','descend'),('success','failure'),('visible','invisible'),('lend','borrow'),('victory','loss'),('heavy','light'),('deep','shallow'),('wet','dry')]
OP = [(a.lower(), b) for a, b in OP]
for a, b in OP:
    A(0,1,'Choose the word opposite in meaning to ‘%s’.'%a,b,others([y for _, y in OP], b))
SY = [('big','large'),('small','tiny'),('begin','start'),('end','finish'),('quick','fast'),('happy','glad'),('angry','furious'),('smart','clever'),('rich','wealthy'),('buy','purchase'),('help','assist'),('look','gaze'),('shout','yell'),('choose','select'),('brave','fearless'),('tired','weary'),('silent','quiet'),('jump','leap'),('speak','talk'),('road','path'),('house','dwelling'),('rubbish','garbage'),('error','mistake'),('enemy','foe'),('kind','gentle'),('hard','difficult'),('simple','easy'),('shine','glitter'),('cry','weep'),('fear','terror'),('assist','aid'),('ask','enquire'),('weak','feeble'),('mad','insane'),('error','fault'),('forest','jungle'),('ocean','sea'),('journey','trip'),('begin','commence'),('present','gift')]
for a, b in SY:
    A(0,1,'Choose the word similar in meaning to ‘%s’.'%a,b,others([y for _, y in SY], b))
WF = [('un','happy','unhappy'),('un','kind','unkind'),('dis','agree','disagree'),('dis','appear','disappear'),('re','write','rewrite'),('re','build','rebuild'),('pre','pay','prepay'),('mis','spell','misspell'),('mis','understand','misunderstand'),('in','visible','invisible'),('im','possible','impossible'),('il','legal','illegal'),('ir','regular','irregular'),('non','stop','nonstop'),('over','eat','overeat'),('under','line','underline')]
for p, w, r in WF:
    A(0,2,'Add the correct prefix to ‘%s’ to make a new word with the opposite or changed meaning.'%w,r,[x + w for x in ('un','dis','re','mis','in','im','non') if x != p and x + w != r][:3])
SFX = [('kind','ness','kindness'),('happy','ness','happiness'),('care','less','careless'),('help','ful','helpful'),('beauty','ful','beautiful'),('child','hood','childhood'),('friend','ship','friendship'),('act','ion','action'),('teach','er','teacher'),('sing','er','singer'),('quick','ly','quickly'),('play','ful','playful'),('hope','less','hopeless'),('use','ful','useful'),('king','dom','kingdom'),('enjoy','ment','enjoyment'),('move','ment','movement'),('wonder','ful','wonderful'),('weak','ness','weakness'),('fear','less','fearless'),('book','let','booklet'),('neighbour','hood','neighbourhood')]
for w, s, r in SFX:
    A(0,2,'Add the suffix ‘-%s’ to ‘%s’. What word do you get?'%(s,w),r,[w + x for x in ('ness','less','ful','ly','ment','er') if x != s and w + x != r][:3])
IDI = [('a piece of cake','something very easy'),('break the ice','to start a conversation in a friendly way'),('once in a blue moon','very rarely'),('under the weather','feeling slightly ill'),('hit the nail on the head','to say something exactly right'),('spill the beans','to reveal a secret'),('a blessing in disguise','something good that seemed bad at first'),('cost an arm and a leg','to be very expensive'),('let the cat out of the bag','to reveal a secret by mistake'),('burn the midnight oil','to work late into the night'),('beat around the bush','to avoid talking about the main point'),('the ball is in your court','it is your turn to decide'),('bite the bullet','to face a difficult situation bravely'),('in the nick of time','just at the last moment'),('cry over spilt milk','to worry about something that cannot be changed'),('call it a day','to stop working for the day'),('add fuel to the fire','to make a bad situation worse'),('a drop in the ocean','a very small part of what is needed'),('see eye to eye','to agree with someone'),('turn a blind eye','to pretend not to notice'),('at the drop of a hat','immediately'),('keep an eye on','to watch carefully'),('face the music','to accept the punishment'),('pull someone’s leg','to tease someone playfully'),('out of the blue','suddenly and unexpectedly'),('throw in the towel','to give up'),('fly off the handle','to become suddenly very angry'),('on cloud nine','extremely happy'),('rain cats and dogs','to rain very heavily'),('the early bird catches the worm','success comes to those who act early')]
for p, m in IDI:
    A(0,3,'What does the phrase ‘%s’ mean?'%p,m,others([y for _, y in IDI], m))
    A(0,3,'Which phrase means ‘%s’?'%m,p,others([x for x, _ in IDI], p))
OW = [('a person who treats sick people','doctor'),('a person who treats sick animals','veterinarian'),('a person who writes books','author'),('a place where books are kept','library'),('a person who flies an aeroplane','pilot'),('a person who cooks food','cook'),('a person who repairs shoes','cobbler'),('a person who makes furniture from wood','carpenter'),('a person who lives next door','neighbour'),('a person who cannot see','blind person'),('a place where plants are grown for show','garden'),('a person who studies the stars','astronomer'),('a collection of stamps','album'),('a person who looks after a library','librarian'),('a person who does not eat meat','vegetarian'),('a speech by one person alone','monologue'),('a book of maps','atlas'),('a person who rides a bicycle','cyclist'),('a person who cuts hair','barber'),('the study of plants','botany'),('a person who is new in a place','stranger'),('a house for bees','hive'),('a doctor who treats teeth','dentist'),('one who plays a musical instrument','musician'),('the time when the sun rises','dawn'),('the time when the sun sets','dusk'),('a person who steals','thief'),('a group of ships','fleet'),('a group of stars','constellation'),('a person who sells flowers','florist'),('a person who sells fish','fishmonger'),('a place where aeroplanes land','airport'),('a person who plays football','footballer'),('a room where food is cooked','kitchen'),('fear of water','hydrophobia'),('a journey by ship','voyage'),('a person who teaches','teacher'),('a person who paints pictures','painter'),('a person who speaks two languages','bilingual'),('a story of a person’s life written by another','biography')]
for c, w in OW:
    pool = [y for x, y in OW if x.split()[:2] == c.split()[:2]] or [y for _, y in OW]
    A(0,4,'Choose one word for: %s.'%c,w,others(pool if len(pool) > 3 else [y for _, y in OW], w))
FS = [('Her face is as bright as the moon.','Simile'),('He runs like the wind.','Simile'),('The baby is as soft as cotton.','Simile'),('The boy is as brave as a lion.','Simile'),('She sings like a nightingale.','Simile'),('The classroom was as quiet as a mouse.','Simile'),('The world is a stage.','Metaphor'),('Time is money.','Metaphor'),('The moon is a silver coin in the sky.','Metaphor'),('My teacher is a shining star.','Metaphor'),('Books are our best friends.','Metaphor'),('Life is a journey.','Metaphor'),('The wind whispered through the trees.','Personification'),('The sun smiled at the children.','Personification'),('The flowers danced in the breeze.','Personification'),('The river laughed as it ran down the hill.','Personification'),('The clouds wept over the dry land.','Personification'),('The old clock told us it was time to leave.','Personification'),('I have told you a million times to be on time.','Hyperbole'),('I am so hungry that I could eat a horse.','Hyperbole'),('This bag weighs a ton.','Hyperbole'),('He waited for ages at the bus stop.','Hyperbole'),('My bag is a thousand times heavier than yours.','Hyperbole'),('The queue was miles long.','Hyperbole')]
FG = ['Simile','Metaphor','Personification','Hyperbole']
for s, f in FS: A(0,5,'Identify the figure of speech used in the sentence.\n'+s,f,[x for x in FG if x != f])
HP = [('hear','here','I can ___ the birds singing.','hear'),('hear','here','Please come ___ and sit beside me.','here'),('sun','son','Their ___ is studying in class seven.','son'),('sun','son','The ___ rises in the east.','sun'),('right','write','Please ___ your name on the paper.','write'),('right','write','Turn ___ at the next corner.','right'),('new','knew','I ___ the answer to the question.','knew'),('new','knew','She wore a ___ dress to the party.','new'),('see','sea','The ship sailed across the ___.','sea'),('see','sea','I can ___ a rainbow in the sky.','see'),('flower','flour','Mother used wheat ___ to make chapatis.','flour'),('flower','flour','A rose is a beautiful ___.','flower'),('know','no','There is ___ milk in the fridge.','no'),('know','no','Do you ___ the way to the station?','know'),('tail','tale','The dog wagged its ___.','tail'),('tail','tale','Grandmother told us a funny ___.','tale'),('meet','meat','We shall ___ at the park at five.','meet'),('meet','meat','Vegetarians do not eat ___.','meat'),('wait','weight','The ___ of the bag is five kilograms.','weight'),('wait','weight','Please ___ for me at the gate.','wait'),('pair','pear','I bought a ___ of shoes.','pair'),('pair','pear','A ___ is a sweet juicy fruit.','pear'),('week','weak','He is too ___ to lift the box.','weak'),('week','weak','There are seven days in a ___.','week'),('bear','bare','The children walked on the beach with ___ feet.','bare'),('bear','bare','A ___ lives in the forest.','bear'),('piece','peace','Give me a ___ of cake.','piece'),('piece','peace','The dove is a symbol of ___.','peace'),('plane','plain','The ___ landed safely at the airport.','plane'),('plane','plain','She wore a ___ white shirt.','plain'),('whole','hole','There is a ___ in my sock.','hole'),('whole','hole','He ate the ___ apple.','whole'),('eye','I','The doctor examined my left ___.','eye'),('eight','ate','She ___ an apple for lunch.','ate'),('mail','male','I received a ___ from my friend.','mail'),('road','rode','He ___ a horse in the fair.','rode'),('steal','steel','The bridge is made of ___.','steel'),('stair','stare','It is rude to ___ at people.','stare'),('dear','deer','A ___ ran across the forest path.','deer'),('guest','guessed','He ___ the answer correctly.','guessed')]
for a, b, s, r in HP: A(0,6,'Choose the correct homophone to complete the sentence.\n'+s,r,[x for x in (a, b) if x != r] + ['none of these','both are wrong'] if False else [x for x in (a, b) if x != r] + R.sample(['their','there','too','to','bye','buy'], 2))
# ===== 1 Word Puzzles =====
RD = [("I have keys but no locks. I have space but no room. You can enter but cannot go outside. What am I?","a keyboard",["a door","a house","a car"]),("I have hands but cannot clap. What am I?","a clock",["a monkey","a statue","a glove"]),("The more you take, the more you leave behind. What are they?","footsteps",["apples","coins","pages"]),("I am tall when I am young and short when I am old. What am I?","a candle",["a tree","a pencil","a man"]),("What has a face and two hands but no arms or legs?","a clock",["a doll","a map","a coin"]),("What runs but never walks and has a mouth but never talks?","a river",["a train","a dog","a car"]),("What can you catch but not throw?","a cold",["a ball","a stone","a fish"]),("What goes up but never comes down?","your age",["a kite","a balloon","smoke"]),("I have a neck but no head. I wear a cap. What am I?","a bottle",["a shirt","a giraffe","a pen"]),("What has teeth but cannot bite?","a comb",["a dog","a saw's handle","a spoon"]),("What gets wetter the more it dries?","a towel",["a sponge","a rock","a leaf"]),("I fly without wings and cry without eyes. What am I?","a cloud",["a kite","a bird","a plane"]),("What has one eye but cannot see?","a needle",["a potato","a storm","a coin"]),("I am always in front of you but cannot be seen. What am I?","the future",["a wall","the air","a mirror"]),("What has to be broken before you can use it?","an egg",["a stick","a pencil","a stone"]),("What building has the most stories?","a library",["a school","a hospital","a tower"]),("What has many pages but is not a tree and has a spine but no bones?","a book",["a leaf","a fish","a notebook cover"]),("I shine at night but I am not a lamp. I change my shape every day. What am I?","the moon",["a star","a firefly","a torch"]),("What can fill a room but takes up no space?","light",["water","a table","a balloon"]),("I am a fruit. I am yellow and curved, and monkeys love me. What am I?","a banana",["a mango","a lemon","a papaya"]),("What has four legs but cannot walk?","a table",["a dog","a snake","a bird"]),("I am white and cold. Children make a man out of me in winter. What am I?","snow",["milk","cotton","salt"]),("I have cities but no houses, mountains but no trees, and water but no fish. What am I?","a map",["a dream","a picture","a globe's cover"]),("It has a mouth but never eats, and a bed but never sleeps. What is it?","a river",["a lion","a road","a pond"]),("I am a bird that cannot fly but I can run very fast. I live in Africa. Who am I?","an ostrich",["a sparrow","an eagle","a parrot"])]
for q, r, w in RD: A(1,0,'Solve the riddle.\n'+q,r,w)
WS_ = ['APPLE','TABLE','CHAIR','PLANT','HOUSE','WATER','MOUSE','SCHOOL','PENCIL','ORANGE','FLOWER','GARDEN','MARKET','WINDOW','DOCTOR','FRIEND','ANIMAL','BANANA','JUNGLE','SUMMER','MONKEY','TEACHER','LIBRARY','PICTURE','KITCHEN','HOLIDAY','BICYCLE','ELEPHANT','CRICKET','MORNING']
for w in WS_:
    sh = list(w)
    for _ in range(20):
        R.shuffle(sh)
        if ''.join(sh) != w: break
    A(1,0,'Rearrange the letters to form a meaningful word: %s'%' '.join(sh),w,[x for x in R.sample([y for y in WS_ if len(y) == len(w) and y != w] + [w[1:] + w[0], w[::-1], w[-1] + w[:-1]], 3)])
    k = R.randint(1, len(w) - 2); p = w[:k] + '_' + w[k+1:]
    A(1,0,'Fill in the missing letter to make a word: %s'%p,w[k],R.sample([c for c in 'AEIOURSTLNMDPCB' if c != w[k]], 3))
    pass
for _ in range(60):
    w = R.choice([x for x in WS_ if len(x) <= 6]); n = len(w)
    rows = [''.join(R.choice('XQZJKVW') for _ in range(n)) for _ in range(3)]; r = R.randrange(3); rows[r] = w
    g = '\n'.join(' '.join(x) for x in rows)
    A(1,1,'Look at the letter grid. Which word is hidden in a row (left to right)?\n'+g,w,R.sample([x for x in WS_ if x != w], 3))
for _ in range(40):
    w = R.choice([x for x in WS_ if len(x) == 5]); cols = list(w)
    g = '\n'.join(' '.join(R.choice('XQZJKVW') if j != i else w[i] for j in range(5)) for i in range(5)) if False else None
    rows = []
    for i in range(5): rr = [R.choice('XQZJKVW') for _ in range(5)]; rr[2] = w[i]; rows.append(' '.join(rr))
    A(1,1,'Look at the letter grid. Which word is hidden in the middle column (top to bottom)?\n'+'\n'.join(rows),w,R.sample([x for x in WS_ if x != w and len(x) == 5] + [w[::-1], w[1:] + w[0]], 3))
CW = [('A fruit that keeps the doctor away (5 letters, starts with A)','APPLE',['MANGO','GUAVA','LEMON']),('Opposite of ‘day’ (5 letters)','NIGHT',['LIGHT','MORNING','NOON']),('A baby cat (6 letters)','KITTEN',['PUPPY','RABBIT','TIGER']),('Frozen water (3 letters)','ICE',['SEA','FOG','DEW']),('The day after Sunday (6 letters)','MONDAY',['FRIDAY','TUESDAY','SUNDAY']),('A place where we study (6 letters)','SCHOOL',['MARKET','HOSPITAL','TEMPLE']),('The king of the jungle (4 letters)','LION',['BEAR','DEER','WOLF']),('We write with it (3 letters)','PEN',['CUP','BAG','BOX']),('A planet we live on (5 letters)','EARTH',['VENUS','MARS','SATURN']),('The colour of the sky on a clear day (4 letters)','BLUE',['PINK','GREY','GOLD']),('A flying insect that makes honey (3 letters)','BEE',['ANT','FLY','BAT']),('Used to tell the time (5 letters)','CLOCK',['TABLE','BRUSH','SPOON']),('A vehicle with two wheels and pedals (7 letters)','BICYCLE',['SCOOTER','TRACTOR','BULLOCK']),('Number of days in a week (5 letters)','SEVEN',['SIXTY','EIGHT','THREE']),('The season when it rains a lot in India (6 letters)','MONSOON',['WINTER','SUMMER','AUTUMN'])]
for q, r, w in CW: A(1,0,'Crossword clue: '+q+'. Which word fits?',r,w)
# ===== 2 Language Study =====
SENT = ['The boys are playing in the ground.','My mother cooks tasty food.','We should help the poor.','She reads a book every night.','The sun rises in the east.','Birds build nests on trees.','The teacher gave us homework.','Rahul goes to school by bus.','The farmer is working in the field.','We visited the museum last Sunday.','They will celebrate the festival next week.','The dog barked at the stranger.','Our school has a big library.','He drinks milk every morning.','The children planted trees in the garden.','The old man crossed the road slowly.','Meena wrote a letter to her friend.','The train arrived at the station early.','I saw a rainbow after the rain.','The cat is sleeping on the sofa.']
for s in SENT:
    w = s[:-1].split(); 
    sh = w[:]
    for _ in range(30):
        R.shuffle(sh)
        if sh != w: break
    wrongs = []
    for _ in range(40):
        x = w[:]; i, j = R.sample(range(len(x)), 2); x[i], x[j] = x[j], x[i]
        t = ' '.join(x) + '.'
        if t != s and t not in wrongs: wrongs.append(t)
        if len(wrongs) == 3: break
    A(2,0,'Arrange the jumbled words to make a meaningful sentence: %s'%' / '.join(sh),s,wrongs)
TY = [('Open the door.','Imperative'),('Close the window, please.','Imperative'),('Please sit down.','Imperative'),('Do your homework.','Imperative'),('Always speak the truth.','Imperative'),('What is your name?','Interrogative'),('Where do you live?','Interrogative'),('Have you finished your work?','Interrogative'),('Why are you late?','Interrogative'),('Can you swim?','Interrogative'),('How wonderful the view is!','Exclamatory'),('What a beautiful flower!','Exclamatory'),('Hurrah! We won the match!','Exclamatory'),('Alas! He has failed again.','Exclamatory'),('Wow! What a lovely gift!','Exclamatory'),('The Sun is a star.','Declarative'),('Birds can fly.','Declarative'),('I like mangoes.','Declarative'),('Rani plays the guitar.','Declarative'),('Mumbai is a big city.','Declarative')]
TT = ['Declarative','Interrogative','Imperative','Exclamatory']
for s, t in TY: A(2,1,'What type of sentence is this?\n'+s,t,[x for x in TT if x != t])
POS = [('The quick fox jumped over the fence.','quick','Adjective'),('Rama sings sweetly.','sweetly','Adverb'),('She is reading a book.','She','Pronoun'),('The cat sat on the mat.','on','Preposition'),('Ravi and Raju are brothers.','and','Conjunction'),('Wow! That was a great goal.','Wow','Interjection'),('The girl danced gracefully.','danced','Verb'),('My brother likes cricket.','cricket','Noun'),('Priya is a clever girl.','clever','Adjective'),('He walked slowly to school.','slowly','Adverb'),('They are playing in the garden.','They','Pronoun'),('The book is under the table.','under','Preposition'),('I wanted to go but it was raining.','but','Conjunction'),('Hurrah! We have won.','Hurrah','Interjection'),('The farmer ploughs the field.','ploughs','Verb'),('The Ganga is a holy river.','Ganga','Noun'),('Three boys came late.','Three','Adjective'),('The bird flew away quickly.','quickly','Adverb'),('Give the pen to me.','me','Pronoun'),('He sat beside his friend.','beside','Preposition'),('Ouch! That hurts.','Ouch','Interjection'),('Tea or coffee?','or','Conjunction'),('Children love ice cream.','love','Verb'),('Honesty is the best policy.','Honesty','Noun')]
PT = ['Noun','Pronoun','Verb','Adjective','Adverb','Preposition','Conjunction','Interjection']
for s, w, p in POS:
    cand = [x for x in PT if x != p]; R.shuffle(cand)
    A(2,2,'Identify the part of speech of the word ‘%s’ in the sentence.\n%s'%(w,s),p,cand[:3])
MD = [('You ___ obey your parents.','should',['can','may','shall'] ),('___ I come in, madam?','May',['Must','Should','Will']),('She ___ swim very well when she was five.','could',['must','should','may']),('We ___ wear a helmet while riding a bike.','must',['can','might','could']),('It ___ rain today; take an umbrella.','may',['must','shall','should']),('___ you help me with this bag?','Can',['Must','Ought','Shall']),('He ___ be at home; his light is on.','must',['can','shall','would']),('Birds ___ fly but fish cannot.','can',['must','should','may']),('You ___ not park here. It is not allowed.','must',['may','can','will']),('___ we go for a walk?','Shall',['Must','Might','Would']),('Students ___ keep the classroom clean.','should',['might','may','could']),('I ___ like some water, please.','would',['can','must','may']),('If you work hard, you ___ pass.','will',['must','ought','could to']),('You ___ to brush your teeth twice a day.','ought',['can','may','shall']),('___ I borrow your pen?','May',['Should','Must','Ought'])]
for s, r, w in MD: A(2,3,'Choose the correct modal auxiliary.\n'+s,r,w)
TN = [('She plays the piano every evening.','Simple present'),('They are watching a film now.','Present progressive'),('I have finished my homework.','Present perfect'),('He went to Pune yesterday.','Simple past'),('We were playing cricket when it rained.','Past progressive'),('She had left before I arrived.','Past perfect'),('The sun will rise at six.','Simple future'),('I shall be reading at eight tonight.','Future progressive'),('By next June, they will have built the house.','Future perfect'),('Ravi is writing a letter.','Present progressive'),('My father reads the newspaper daily.','Simple present'),('The children have eaten their lunch.','Present perfect'),('The teacher explained the lesson.','Simple past'),('He will visit his uncle tomorrow.','Simple future'),('I was sleeping at ten last night.','Past progressive'),('The train had gone when we reached the station.','Past perfect')]
TNS = sorted(set(t for _, t in TN))
for s, t in TN: A(2,4,'Identify the tense of the sentence.\n'+s,t,[x for x in TNS if x != t])
TF = [('She ___ to school every day. (go)','goes',['go','going','gone']),('They ___ football now. (play)','are playing',['play','played','is playing']),('I ___ my work already. (finish)','have finished',['has finished','finished','am finishing']),('He ___ a letter yesterday. (write)','wrote',['writes','written','is writing']),('We ___ to the zoo next Sunday. (go)','will go',['went','goes','have gone']),('The baby ___ when I entered. (sleep)','was sleeping',['is sleeping','sleeps','has slept']),('Rani ___ her lunch before the bell rang. (eat)','had eaten',['has eaten','eats','is eating']),('Look! It ___ . (rain)','is raining',['rains','rained','has rained']),('My sister ___ in Pune since 2020. (live)','has lived',['lives','lived','is living']),('The sun ___ in the east. (rise)','rises',['rise','rose','rising']),('He ___ his bicycle just now. (repair)','repaired',['repairs','will repair','is repaired']),('I ___ the answer when the bell rang. (know)','knew',['know','will know','am knowing']),('The students ___ their exams next month. (take)','will take',['took','takes','have taken']),('Mother ___ dinner at the moment. (cook)','is cooking',['cooks','cooked','has cooked']),('They ___ here for two hours. (wait)','have been waiting',['wait','waited','are wait'])]
for s, r, w in TF: A(2,4,'Choose the correct form of the verb.\n'+s,r,w)
# ===== 3 Grammar =====
PN = [('what is your name','What is your name?'),('i like mangoes','I like mangoes.'),('how beautiful the garden is','How beautiful the garden is!'),('where do you live','Where do you live?'),('mother bought apples oranges and bananas','Mother bought apples, oranges and bananas.'),('wow what a goal','Wow! What a goal!'),('rahul is my friend','Rahul is my friend.'),('do you play cricket','Do you play cricket?'),('hurrah we have won','Hurrah! We have won.'),('the teachers book is on the table','The teacher’s book is on the table.'),('on monday we visited pune','On Monday, we visited Pune.'),('she said i am happy','She said, “I am happy.”')]
for r_raw, r in PN:
    bad = [r.replace('?','.').replace('!','.') if r[-1] in '?!' else r[:-1] + '?', r[0].lower() + r[1:], r.replace(',','').replace('’','') if (',' in r or '’' in r) else r[:-1], r[:-1]]
    bad = [b for b in dict.fromkeys(bad) if b != r]
    while len(bad) < 3: bad.append(r + '..')
    A(3,0,'Choose the correctly punctuated sentence.',r,bad[:3]) if False else A(3,0,'Which sentence is correctly punctuated?\n(Original: %s)'%r_raw,r,bad[:3])
for w in ['Mumbai','India','Monday','Rani','April','Diwali','Krishna','Sangli']:
    A(3,0,'Which sentence uses capital letters correctly?',"We live in %s."%w,["we live in %s."%w,"We live in %s."%w.lower(),"we live in %s."%w.lower()])
DI = [('Ravi said, “I am happy.”','Ravi said that he was happy.'),('Sita said, “I like sweets.”','Sita said that she liked sweets.'),('The teacher said, “The earth is round.”','The teacher said that the earth is round.'),('Amar said, “I am playing cricket.”','Amar said that he was playing cricket.'),('Mother said, “I have cooked dinner.”','Mother said that she had cooked dinner.'),('Rita said, “We will go to Delhi.”','Rita said that they would go to Delhi.'),('He said, “I can swim.”','He said that he could swim.'),('The boy said, “I shall win the race.”','The boy said that he would win the race.'),('Meena said, “My brother is ill.”','Meena said that her brother was ill.'),('The doctor said, “You need rest.”','The doctor said that I needed rest.')]
for d, i in DI:
    w = [i.replace('said that','said'), i.replace('that ','that, '), i.replace(' was ',' is ').replace(' liked ',' likes ').replace(' could ',' can ').replace(' would ',' will ').replace(' had ',' has ').replace(' needed ',' need ') if i != d else i, i.replace('he ','I ').replace('she ','I ')]
    w = [x for x in dict.fromkeys(w) if x != i]
    if len(w) < 3: w.append(i.replace('said that','told that'))
    if len(w) < 3: w.append(i.replace('said that','asked that'))
    A(3,1,'Choose the correct indirect speech.\n'+d,i,w[:3])
DG = [('tall','taller','tallest'),('big','bigger','biggest'),('fast','faster','fastest'),('small','smaller','smallest'),('happy','happier','happiest'),('good','better','best'),('bad','worse','worst'),('many','more','most'),('little','less','least'),('old','older','oldest'),('beautiful','more beautiful','most beautiful'),('intelligent','more intelligent','most intelligent'),('heavy','heavier','heaviest'),('long','longer','longest'),('hot','hotter','hottest'),('easy','easier','easiest'),('clever','cleverer','cleverest'),('careful','more careful','most careful')]
for p, c, s in DG:
    A(3,2,'What is the comparative degree of ‘%s’?'%p,c,[x for x in (p + 'er', 'most ' + p, p + 'est', 'more ' + p) if x != c])
    A(3,2,'What is the superlative degree of ‘%s’?'%p,s,[x for x in (p + 'er', 'more ' + p, p + 'est', 'most ' + p, c) if x != s])
NM = [('Mount Everest','high','mountain'),('Mumbai','big','city'),('Ganga','long','river'),('Arjun','brave','boy'),('The cheetah','fast','animal')]
for a, p, n in NM:
    A(3,2,'Change the degree: “%s is the %sest %s in India.” (Positive degree)'%(a,p,n) if False else 'Which sentence is in the positive degree?',"Ravi is as tall as Raju.",["Ravi is taller than Raju.","Ravi is the tallest boy in the class.","Raju is shorter than Ravi."])
A(3,2,'Change to the comparative degree: “Gold is more precious than silver.” → Positive degree','Silver is not as precious as gold.',['Silver is as precious as gold.','Silver is more precious than gold.','Gold is the most precious metal.'])
A(3,2,'Change to the positive degree: “Delhi is bigger than Pune.”','Pune is not as big as Delhi.',['Pune is bigger than Delhi.','Delhi is as big as Pune.','Pune is as big as Delhi.'])
A(3,2,'Change to the superlative degree: “No other boy in the class is as tall as Ravi.”','Ravi is the tallest boy in the class.',['Ravi is taller than other boys.','Ravi is as tall as the class.','Ravi is a tall boy.'])
A(3,2,'Change to the comparative degree: “Mount Everest is the highest mountain in the world.”','Mount Everest is higher than any other mountain in the world.',['Mount Everest is as high as any other mountain.','Mount Everest is high.','Mount Everest is not higher than other mountains.'])
# ===== 4 Creative Writing =====
SLO = [('Save water','Save water, save life.',['Waste water, enjoy life.','Water is cheap.','Use more water.']),('Road safety','Safety first, drive slow.',['Drive fast, reach early.','Roads are long.','Honk loudly always.']),('Cleanliness','A clean India is a healthy India.',['A dirty street is fun.','Throw waste anywhere.','Clean only on Sundays.']),('Plant trees','Plant a tree, give life to the earth.',['Cut trees, build roads.','Trees are tall.','Trees need no care.']),('Reading','Books are windows to the world.',['Books are heavy.','Avoid books always.','Read only comics.']),('Education','Educate a girl, change the world.',['Girls need not study.','School is boring.','Skip school daily.']),('Healthy food','Eat fresh, stay fit.',['Eat junk, stay fit.','Skip meals.','Fast food is the best food.']),('No plastic','Say no to plastic, say yes to nature.',['Use plastic bags more.','Plastic is cheap.','Plastic never ends.']),('Save energy','Switch off when not in use.',['Keep all lights on.','Energy is endless.','Use the fan always.']),('Save girl child','Daughters are blessings.',['Daughters are a burden.','Sons only.','No school for girls.']),('Anti-pollution','Pollution free earth, a better birth.',['Smoke is good.','More vehicles, more fun.','Pollution is nice.']),('Vote','Every vote counts.',['Voting is useless.','Stay at home.','Vote for money.'])]
for t, r, w in SLO: A(4,2,'Which of the following is the most suitable slogan on “%s”?'%t,r,w)
AD = [('A school fete','Which detail is MOST important to include in a notice/advertisement for a school fete?','Date, time and venue',['The principal’s breakfast','The colour of the school bus','A list of all teachers’ ages']),('Lost dog','Which sentence is best for a ‘Lost Dog’ advertisement?','Lost: a brown dog named Tommy near Gandhi Road. Call 98xxxxxx10.',['Dogs are nice animals.','Everyone likes pets.','Tommy is not home.']),('Sale','What is the purpose of an advertisement?','To attract people to buy a product or attend an event',['To give homework','To tell a story','To count marks']),('Bicycle for sale','Choose the best heading for an advertisement about selling a used bicycle.','BICYCLE FOR SALE',['MY LOVELY DAY','NICE WEATHER','A DREAM']),('Tuition classes','Which line should NOT be in an advertisement for tuition classes?','The teacher is always angry.',['Experienced teachers','Small batches','Call for a free demo class']),('House for rent','Which information is necessary in a ‘house for rent’ advertisement?','Location, rent and contact number',['The owner’s favourite food','The number of birds nearby','The colour of the owner’s car']),('Book fair','Choose the best catchy line for a book fair advertisement.','Come, discover a world of books!',['Books are boring.','Stay home.','No entry for readers.']),('Lost','Which is the correct format for a ‘Lost and Found’ notice?','Heading, description of item, contact details',['Only the date','Only a story','Only a signature'])]
for t, q, r, w in AD: A(4,3,q,r,w)
NW = [('Which is the best headline for a news report: a school won the district kabaddi championship?','School Wins District Kabaddi Title',['Kabaddi is a game','I Love My School','What a Day!']),('Which is the best headline for a news report: heavy rain flooded the roads of the town?','Heavy Rain Floods Town Roads',['Rain Is Wet','My Rainy Day','A Poem on Rain']),('A news report should answer which questions?','Who, what, when, where, why and how',['Only who','Only why','Only the colour of the paper']),('In which tense is a news report generally written?','Past tense',['Future tense only','Imperative','Interrogative']),('Which of these is a headline?','Fire Breaks Out in Market',['I went to the market yesterday and bought many things.','Dear Sir,','Thank you very much.']),('Which of these is the opening (lead) of a news report?','A bus fell into a ditch near Jat on Monday morning, injuring ten people.',['Once upon a time there was a king.','Wow! What a lovely day!','Please come to my party.']),('Which is the best headline: an Indian team won a cricket match?','India Beat Australia by 5 Wickets',['A Good Game','Cricket','Fun on Sunday'])]
for q, r, w in NW: A(4,4,q,r,w)
EM = [('Which is the correct way to start a formal e-mail to the principal?','Dear Sir/Madam,',['Hey buddy,','Hi dude,','Yo Sir,']),('Which is the correct closing for a formal e-mail?','Yours faithfully,',['Bye bye,','See ya,','Cheers mate,']),('What does ‘Subject’ line in an e-mail contain?','A short summary of the topic',['The whole letter','Only the sender’s name','A drawing']),('Which part of an e-mail contains the addresses of the people you want to send it to?','To',['Subject','Signature','Attachment']),('In an e-mail, ‘Cc’ stands for','Carbon copy',['Close contact','Clear content','Computer copy']),('Which is an example of a valid e-mail address?','ravi123@example.com',['ravi123.example.com','ravi 123@example','www.ravi.com@']),('Which symbol is always present in an e-mail address?','@',['#','%','&']),('A file sent along with an e-mail is called a(n)','attachment',['subject','signature','greeting']),('Which of the following is the best subject for an e-mail inviting friends to your birthday party?','Invitation to my birthday party',['Hi','Hello','Nothing']),('You want to send the same e-mail secretly to another person without others knowing. You use','Bcc',['To','Cc','Subject'])]
for q, r, w in EM: A(4,5,q,r,w)
WB = [('Which of these is a website address?','www.google.com',['google@com','www google com','google.www']),('What does ‘www’ stand for?','World Wide Web',['World Wide Wire','Web With Words','Wide World Wait']),('The part ‘.com’ in a web address usually indicates a','commercial website',['school','government only','newspaper only']),('Which of these is a safe way to behave on the internet?','Not sharing passwords with strangers',['Sharing your password with everyone','Chatting with unknown people about your address','Clicking on every pop-up']),('What do we use to look for information on the internet?','A search engine',['A calculator','A typewriter','A compass']),('A program used to open websites is called a','browser',['keyboard','mouse','printer']),('The first page of a website is called the','home page',['last page','back page','cover page']),('Which domain is normally used by Indian government websites?','.gov.in',['.com','.edu','.org only']),('A set of linked web pages is called a','website',['notebook','dictionary','brochure']),('Clicking on a highlighted word or picture that takes you to another page is using a','link',['pen','key','card'])]
for q, r, w in WB: A(4,6,q,r,w)
SE = [('What do you say when you meet someone in the morning?','Good morning!',['Good night!','Goodbye!','Happy birthday!']),('What do you say when you leave a friend in the evening?','Goodbye. See you tomorrow.',['Good morning!','Welcome!','Congratulations!']),('What do you say to someone who has won a prize?','Congratulations!',['Sorry!','Thank you!','Excuse me!']),('What do you say if you step on someone’s foot by mistake?','I am sorry.',['Well done!','Good luck!','Thank you!']),('What do you say before an exam to wish your friend?','Good luck!',['Many happy returns!','Get well soon!','Bon voyage!']),('What do you say to a friend who is ill?','Get well soon.',['Happy birthday!','Congratulations!','Welcome!']),('What do you say when someone gives you a gift?','Thank you very much.',['Never mind.','It is nothing.','Please go.']),('What do you say on someone’s birthday?','Many happy returns of the day!',['Good night!','Get well soon!','Safe journey!']),('What do you say when you want to ask for someone’s attention politely?','Excuse me.',['Hey you!','Shut up!','Go away!']),('What do you say when you are leaving on a trip and others wish you well?','Safe journey!',['Happy birthday!','Congratulations!','Good morning!']),('What is a polite way to ask for a pen?','May I borrow your pen, please?',['Give me your pen.','Pen!','Hand it over.']),('What do you say to welcome a guest?','Welcome to our home!',['Go away!','Who are you?','Be quiet!']),('What do you say when you do not understand?','Could you please repeat that?',['Stop talking!','I do not care.','Go away!']),('Someone says “Thank you”. A polite reply is','You are welcome.',['Never come again.','Go away.','No thanks.'])]
for q, r, w in SE: A(4,7,q,r,w)
SN = ['Short note: Which of the following is the correct way to end a short note to your friend?','']
A(4,0,'A short note to your friend about being absent. Which is the best opening?','Dear Ravi, I could not come to school today as I am unwell.',['Ravi, the sky is blue.','I like cricket.','Today is Monday and I am a boy.'])
A(4,0,'Which of these is a short note?','Dear Mother, I have gone to Raju’s house to study. I will be back by six. – Anu',['The Taj Mahal is in Agra.','Photosynthesis is a process in plants.','A noun is the name of a person.'])
A(4,0,'A short note should be','brief and clear',['very long','full of poems','written in code'])
A(4,0,'Which detail is NOT necessary in a short note informing your teacher of your absence?','The names of all your cousins',['The reason for absence','The date','Your name']) 
A(4,0,'You have to leave a note for your mother saying you have gone to the library. Which is best?','Mom, I have gone to the library and will return by 5 p.m. – Mina',['Library is a place.','I am Mina.','Books are good.'])
DLG = [(['A: Good morning, Madam. May I come in?','B: Yes, please come in.','A: Thank you. I have come to ask about the library books.'],'order'),(['A: Hello, Rani! How are you?','B: I am fine, thank you. And you?','A: I am also well. Shall we play after school?'],'order'),(['A: Excuse me, how can I get to the post office?','B: Go straight and turn left at the signal.','A: Thank you very much.'],'order')]
for lines, _ in DLG:
    sh = lines[:]
    for _ in range(20):
        R.shuffle(sh)
        if sh != lines: break
    ords = ['1-2-3','1-3-2','2-1-3','3-1-2','2-3-1','3-2-1']
    corr = '-'.join(str(sh.index(l) + 1) for l in lines)
    A(4,1,'Arrange the lines to form a proper dialogue:\n1. %s\n2. %s\n3. %s'%tuple(sh),corr,[o for o in ords if o != corr][:3])
A(4,1,'Complete the dialogue.\nA: What is your favourite game?\nB: ___\nA: Cricket is my favourite too.','My favourite game is cricket.',['I like to sleep.','Goodbye.','It is raining.'])
A(4,1,'Complete the dialogue.\nA: May I borrow your notebook?\nB: ___\nA: Thank you.','Yes, of course. Here you are.',['I am a boy.','The weather is cold.','Please sing a song.'])
A(4,1,'Complete the dialogue.\nA: Why were you absent yesterday?\nB: ___\nA: I hope you are better now.','I had a fever.',['I like mangoes.','Tomorrow is Sunday.','My name is Ravi.'])
A(4,1,'Complete the dialogue.\nShopkeeper: Can I help you?\nCustomer: ___\nShopkeeper: Here you are.','Yes, I need a notebook.',['No, I like the moon.','I am five years old.','Good night.'])
A(4,1,'Which of these shows a polite request in a dialogue?','Could you please lend me your pencil?',['Give me your pencil.','Pencil, now.','Hey, pencil!'])
# ===== 5 Reading Skills (passage + 3 questions) =====
PASS = [
("Ravi lives in a small village near the river Krishna. Every morning he wakes up early and goes for a walk with his grandfather. They listen to the birds and watch the sun rise over the fields. After the walk, Ravi helps his grandfather water the plants in the garden. He says that the morning is the best part of his day.",
 [("What does Ravi do every morning?","He goes for a walk with his grandfather",["He plays cricket","He goes fishing","He sleeps late"]),("Where does Ravi live?","In a small village near a river",["In a big city","On a mountain","Near the sea"]),("What does Ravi think about the morning?","It is the best part of his day",["It is boring","It is too cold","It is the worst time"])]),
("Honey bees live together in a hive. Each hive has one queen, many workers and a few drones. The workers collect nectar from flowers and make honey. They also clean the hive and protect it from enemies. The queen lays eggs. Bees are very useful because they help flowers to grow into fruits by carrying pollen from one flower to another.",
 [("Who lays the eggs in a hive?","The queen",["The workers","The drones","The farmers"]),("Why are bees useful?","They carry pollen and help flowers become fruits",["They eat the fruits","They break the flowers","They make the trees tall"]),("What do the workers collect from flowers?","Nectar",["Water","Leaves","Seeds"])]),
("Last Sunday our class went on a picnic to a nearby lake. We travelled by bus and sang songs on the way. At the lake, we played games, took photographs and had lunch under a big banyan tree. Our teacher told us not to throw plastic into the water. In the evening, we returned home tired but very happy.",
 [("How did the class travel to the lake?","By bus",["By train","On foot","By boat"]),("Where did the children have lunch?","Under a big banyan tree",["In a hotel","On a boat","In the bus"]),("What did the teacher tell them?","Not to throw plastic into the water",["To swim in the lake","To pick flowers","To stay in the bus"])]),
("Mahatma Gandhi was born on 2 October 1869 in Porbandar, Gujarat. He studied law in England and later worked in South Africa. He returned to India and led the freedom movement through truth and non-violence. People lovingly called him Bapu. India celebrates his birthday every year as Gandhi Jayanti. His message of peace is still remembered across the world.",
 [("When was Gandhiji born?","On 2 October 1869",["On 15 August 1947","On 26 January 1950","On 14 November 1889"]),("Which two ideas did Gandhiji follow in the freedom movement?","Truth and non-violence",["Anger and force","Money and power","War and fear"]),("What do people lovingly call Gandhiji?","Bapu",["Chacha","Guruji","Dada"])]),
("The camel is called the ship of the desert. It can live for many days without water because it stores fat in its hump. Its long eyelashes and thick eyebrows protect its eyes from the sand. Its broad feet do not sink in the soft sand. People in deserts use camels to carry heavy loads and to travel long distances.",
 [("Why is the camel called the ship of the desert?","It carries people and loads across the desert",["It lives in water","It has a boat on its back","It swims in the sand"]),("Where does the camel store fat?","In its hump",["In its legs","In its eyes","In its feet"]),("What protects the camel’s eyes from sand?","Long eyelashes and thick eyebrows",["Spectacles","Its hump","Its broad feet"])]),
("Anita found a purse on the road while going to school. It had some money and an identity card. She did not keep the money. She took the purse to her teacher, who found the owner’s address from the card. The owner came to school the next day and thanked Anita. The principal praised her honesty in the morning assembly.",
 [("Where did Anita find the purse?","On the road",["In the classroom","In a shop","In the bus"]),("How did the teacher find the owner?","From the identity card in the purse",["From a newspaper","By asking the police","From the bus conductor"]),("Which quality of Anita was praised?","Honesty",["Speed","Strength","Singing"])]),
("A healthy breakfast gives us energy for the whole day. Children who skip breakfast often feel tired and cannot pay attention in class. A good breakfast should have milk, fruits, eggs or cereals. We should avoid eating too many biscuits and chips in the morning because they have little nutrition. A glass of milk and some fruit make a simple and healthy start.",
 [("What does a healthy breakfast give us?","Energy for the whole day",["More homework","Headaches","Long sleep"]),("What happens to children who skip breakfast?","They feel tired and cannot concentrate",["They become stronger","They run faster","They grow taller"]),("Which of these should we avoid in the morning?","Too many biscuits and chips",["Milk","Fruits","Eggs"])]),
("The Taj Mahal is in Agra. It was built by the Mughal emperor Shah Jahan in memory of his wife Mumtaz Mahal. It is made of white marble and took about twenty-two years to build. Thousands of workers worked on it. Every year, lakhs of tourists from all over the world visit this beautiful monument. It is one of the Seven Wonders of the World.",
 [("Who built the Taj Mahal?","Shah Jahan",["Akbar","Ashoka","Babur"]),("What is the Taj Mahal made of?","White marble",["Red sandstone","Wood","Brick"]),("In which city is the Taj Mahal?","Agra",["Delhi","Jaipur","Pune"])]),
("Trees are our true friends. They give us fruits, shade, wood and fresh air. Their roots hold the soil and stop floods. Trees also bring rain by keeping the air cool. If we cut trees without planting new ones, the earth will become hot and dry. So every person should plant at least one tree every year. Trees are therefore very precious.",
 [("What do the roots of trees do?","Hold the soil and stop floods",["Make the wind blow","Give us wood","Make the earth hot"]),("What will happen if we cut trees without planting new ones?","The earth will become hot and dry",["There will be more rain","The air will be fresher","Rivers will be full"]),("What should every person do every year?","Plant at least one tree",["Cut one tree","Collect wood","Build a house"])]),
("Sachin was nervous before the school quiz competition. His teacher told him to stay calm and think carefully before answering. Sachin took a deep breath and listened to each question. He answered nine questions correctly and his team won the first prize. His friends cheered and the teacher smiled proudly. It was a day he would never forget.",
 [("How did Sachin feel before the quiz?","Nervous",["Angry","Sleepy","Bored"]),("What did the teacher advise him?","To stay calm and think carefully",["To run away","To skip the quiz","To answer quickly without thinking"]),("What did Sachin’s team win?","The first prize",["The second prize","A trip","Nothing"])]),
("Water is essential for life. We use it for drinking, cooking, bathing and washing. Farmers need it to grow crops. But water is becoming scarce because we waste it. We should close taps tightly, repair leaking pipes and collect rainwater. If we save water today, there will be enough for the future. Every drop of water is precious, so let us use it wisely.",
 [("Why is water essential?","All living things need it to live",["It is sweet","It is costly","It is hot"]),("Which is a way to save water?","Close the taps tightly",["Leave taps open","Waste water in play","Wash cars daily"]),("Why do farmers need water?","To grow crops",["To build houses","To make toys","To fly kites"])]),
("Rani’s grandmother lives in a village. Every summer holiday, Rani visits her. They sit in the courtyard, and her grandmother tells her stories of kings and animals. Rani also learns to make rotis from her. At night, they sleep on the terrace and count the stars. Rani loves these holidays because she feels very close to her grandmother.",
 [("When does Rani visit her grandmother?","In the summer holidays",["In the rainy season only","On Diwali only","Never"]),("What does her grandmother tell her?","Stories of kings and animals",["Jokes about school","News from the city","Maths problems"]),("What do they do on the terrace at night?","Count the stars",["Play cricket","Watch television","Water plants"])]),
("The Indian national flag has three colours: saffron, white and green. In the centre of the white band is a blue wheel with twenty-four spokes, called the Ashoka Chakra. Saffron stands for courage, white stands for peace and truth, and green stands for faith and growth. We hoist the flag on Independence Day and Republic Day. The flag is a symbol of our pride.",
 [("How many colours are there in the Indian flag’s bands?","Three",["Two","Four","Five"]),("What does the white colour stand for?","Peace and truth",["Courage","Growth","Fire"]),("How many spokes does the Ashoka Chakra have?","Twenty-four",["Twelve","Thirty","Sixteen"])]),
("A small mouse was caught in a net. A lion heard its cries and came to see. The mouse begged, “Please let me go, and one day I will help you.” The lion laughed but freed it. Later, the lion was caught in a hunter’s net. The mouse heard the roar, ran to the lion and cut the ropes with its sharp teeth. The lion thanked the mouse.",
 [("Who was caught in the net first?","A mouse",["A lion","A hunter","A bird"]),("How did the mouse help the lion?","It cut the ropes with its teeth",["It roared loudly","It called the hunter","It brought food"]),("What lesson does the story teach?","Even small friends can help us",["Lions are weak","Mice are dangerous","Never trust anyone"])]),
("Cricket is the most popular game in India. It is played between two teams of eleven players. One team bats and tries to score runs, while the other team bowls and fields. The game is played with a bat, a ball and wickets. A match can be a Test match, an ODI or a T20. Children play cricket in streets, grounds and schools.",
 [("How many players are there in a cricket team?","Eleven",["Ten","Nine","Twelve"]),("What does the batting team try to do?","Score runs",["Take wickets","Bowl fast","Catch the ball"]),("Where do children play cricket?","In streets, grounds and schools",["Only in water","Only in stadiums","Only in houses"])])]
for ps, qs in PASS:
    for q, r, w in qs: A(5,0,q,r,w,ps=ps)
# ===== 6 Miscellaneous =====
GM = [('How many players are there in a kabaddi team on the field?','7',['6','9','11']),('How many players play on the field for one football team?','11',['7','9','12']),('Which game is played with a shuttlecock?','Badminton',['Cricket','Hockey','Kho-kho']),('In which game do we use a bat and wickets?','Cricket',['Football','Tennis','Volleyball']),('How many players are there in a volleyball team on the court?','6',['7','9','11']),('In which game is a stick and a small hard ball used on a field?','Hockey',['Badminton','Carrom','Chess']),('Which game is played on a board with 64 squares?','Chess',['Ludo','Carrom','Snakes and ladders']),('How many players are there in a kho-kho team on the field at a time?','9',['7','11','12']),('A goalkeeper is found in','football',['carrom','chess','ludo']),('Which game is played on a court with a net and rackets?','Tennis',['Kabaddi','Kho-kho','Football']),('Which game is called the national game of India (traditionally)?','Hockey',['Cricket','Football','Tennis']),('The Olympic Games are held once in every','4 years',['2 years','5 years','10 years']),('Which of these is an indoor game?','Chess',['Football','Cricket','Kabaddi']),('Which of these is an outdoor game?','Kho-kho',['Carrom','Chess','Ludo']),('In cricket, when a batsman scores 100 runs it is called a','century',['double','half','duck']),('In cricket, when a batsman is out without scoring, it is called a','duck',['century','six','boundary']),('How many runs are scored when the ball crosses the boundary after bouncing?','4',['2','6','1']),('How many runs are scored when the ball crosses the boundary without bouncing?','6',['4','5','8']),('How many players are there in a basketball team on the court?','5',['7','9','11']),('Which game has the terms ‘love’, ‘deuce’ and ‘ace’?','Tennis',['Hockey','Kabaddi','Cricket'])]
for q, r, w in GM: A(6,0,q,r,w)
def tw(h, m):
    nm = ['o’clock','five past','ten past','quarter past','twenty past','twenty-five past','half past','twenty-five to','twenty to','quarter to','ten to','five to']
    if m == 0: return '%d o’clock'%h
    if m <= 30: return {5:'five past',10:'ten past',15:'quarter past',20:'twenty past',25:'twenty-five past',30:'half past'}[m] + ' %d'%h
    return {35:'twenty-five to',40:'twenty to',45:'quarter to',50:'ten to',55:'five to'}[m] + ' %d'%(h % 12 + 1)
for h in range(1, 13):
    for m in (0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55):
        t = '%d:%02d'%(h, m); w = tw(h, m)
        wr = [tw(h2, m2) for h2, m2 in ((h % 12 + 1, m), (h, (m + 15) % 60), ((h + 5) % 12 + 1, m), (h, (m + 30) % 60), ((h + 1) % 12 + 1, (m + 5) % 60)) if (h2, m2) != (h, m)]
        if R.random() < .35: A(6,1,'The clock shows %s. How do we say this time in words?'%t,w,wr)
        if R.random() < .2:
            hh = h; mm = m; add = R.choice([15, 30, 45, 60, 90]); tot = hh * 60 + mm + add; h2 = (tot // 60 - 1) % 12 + 1; m2 = tot % 60
            A(6,1,'It is %s now. What will be the time after %d minutes?'%(t,add),'%d:%02d'%(h2, m2),['%d:%02d'%(h2 % 12 + 1, m2),'%d:%02d'%(h2, (m2 + 10) % 60),'%d:%02d'%((h2 - 2) % 12 + 1, m2)])
for a, b in ((3,'quarter past'),(6,'half past'),(9,'quarter to'),(12,'o’clock')):
    pass
A(6,1,'When the hour hand is on 3 and the minute hand is on 6, the time is','3:30',['6:15','6:03','3:06'])
A(6,1,'When the hour hand is on 5 and the minute hand is on 12, the time is','5 o’clock',['12:05','5:12','1:25'])
A(6,1,'When the minute hand is on 3, we say it is ‘quarter ___’.','past',['to','at','of'])
A(6,1,'When the minute hand is on 9, we say it is ‘quarter ___’.','to',['past','at','of'])
A(6,1,'How many minutes are there in half an hour?','30',['15','45','60'])
A(6,1,'How many seconds are there in 2 minutes?','120',['60','100','200'])
A(6,1,'What is 25 minutes after 4:50?','5:15',['5:25','4:75','5:10'])
A(6,1,'Which is a.m. time?','8:00 in the morning',['8:00 at night','3:00 in the evening','11:00 at night'])

# ===== generated: tenses =====
VB = [('eat','eats','ate','eaten','eating'),('write','writes','wrote','written','writing'),('go','goes','went','gone','going'),('play','plays','played','played','playing'),('read','reads','read','read','reading'),('sing','sings','sang','sung','singing'),('draw','draws','drew','drawn','drawing'),('help','helps','helped','helped','helping'),('drink','drinks','drank','drunk','drinking'),('take','takes','took','taken','taking'),('see','sees','saw','seen','seeing'),('run','runs','ran','run','running'),('clean','cleans','cleaned','cleaned','cleaning'),('watch','watches','watched','watched','watching'),('cook','cooks','cooked','cooked','cooking'),('speak','speaks','spoke','spoken','speaking'),('buy','buys','bought','bought','buying'),('make','makes','made','made','making'),('visit','visits','visited','visited','visiting'),('paint','paints','painted','painted','painting')]
SB = [('He','is','was','has','had'),('She','is','was','has','had'),('Ravi','is','was','has','had'),('The girl','is','was','has','had'),('I','am','was','have','had'),('They','are','were','have','had'),('The boys','are','were','have','had'),('We','are','were','have','had')]
MK = [('every day','sp'),('right now','pp'),('already','pf'),('yesterday','sa'),('at 5 p.m. yesterday','pa'),('before the bell rang','pe'),('tomorrow','sf'),('by next Sunday','ff')]
def form(sb, v, k):
    third = sb[0] in ('He','She','Ravi','The girl')
    if k == 'sp': return v[1] if third else v[0]
    if k == 'pp': return sb[1] + ' ' + v[4]
    if k == 'pf': return sb[3] + ' ' + v[3]
    if k == 'sa': return v[2]
    if k == 'pa': return sb[2] + ' ' + v[4]
    if k == 'pe': return 'had ' + v[3]
    if k == 'sf': return 'will ' + v[0]
    if k == 'ff': return 'will have ' + v[3]
objs = {'eat':'lunch','write':'a letter','go':'to school','play':'cricket','read':'a book','sing':'a song','draw':'a picture','help':'the poor','drink':'milk','take':'a bath','see':'a film','run':'in the park','clean':'the room','watch':'television','cook':'dinner','speak':'English','buy':'fruits','make':'a kite','visit':'the museum','paint':'a poster'}
for v in VB:
    for sb in R.sample(SB, 4):
        for mk, k in R.sample(MK, 4):
            right = form(sb, v, k); wr = [form(sb, v, kk) for _, kk in MK if kk != k]
            A(2,4,'Choose the correct form of the verb.\n%s ___ (%s) %s %s.'%(sb[0],v[0],objs[v[0]],mk),right,R.sample([w for w in wr if w != right], 3))
# ===== generated: sentence types =====
NMS = ['Ravi','Meena','Anil','Sunita','Raju','Pooja','Kiran','Asha']
for n in NMS:
    for t, f in (('Declarative','%s plays hockey on Saturdays.'),('Declarative','%s is my best friend.'),('Interrogative','Does %s like mangoes?'),('Interrogative','Where is %s going?'),('Imperative','Tell %s to come early.'),('Imperative','Ask %s to bring the book.'),('Exclamatory','How well %s sings!'),('Exclamatory','What a brave girl %s is!')):
        A(2,1,'What type of sentence is this?\n'+f%n,t,[x for x in TT if x != t])
# ===== generated: direct → indirect =====
STM = [('I am happy.','was happy'),('I like sweets.','liked sweets'),('I have a cold.','had a cold'),('I will help you.','would help me') ,('I can ride a bicycle.','could ride a bicycle'),('I am reading a story.','was reading a story'),('I went to Pune.','had gone to Pune'),('I need a pencil.','needed a pencil')]
GN = [('Ravi','he'),('Meena','she'),('Anil','he'),('Sunita','she'),('Kiran','he'),('Pooja','she')]
for n, p in GN:
    for d, ind in STM:
        if 'will help you' in d: d = d.replace('you','them'); ind2 = 'would help them'
        else: ind2 = ind
        dd = '%s said, “%s”'%(n, d); ii = '%s said that %s %s.'%(n, p, ind2)
        w = ['%s said that %s %s.'%(n, p, ind2.replace('was','is').replace('had','has').replace('liked','likes').replace('needed','needs').replace('could','can').replace('would','will')), '%s said that I %s.'%(n, ind2), '%s said %s %s.'%(n, p, ind2) if False else '%s said that %s %s'%(n, p, ind2) + ' now.']
        if ind2 == 'would help them': w[0] = '%s said that %s will help them.'%(n, p)
        A(3,1,'Choose the correct indirect speech.\n'+dd,ii,w)
# ===== generated: degrees =====
ADJ = [('tall','taller','tallest'),('brave','braver','bravest'),('clever','cleverer','cleverest'),('strong','stronger','strongest'),('fast','faster','fastest'),('kind','kinder','kindest'),('young','younger','youngest'),('old','older','oldest'),('smart','smarter','smartest'),('honest','more honest','most honest')]
for n in NMS:
    for p, c, s in ADJ:
        A(3,2,'Change to the comparative degree: “%s is the %s boy in the class.”'%(n,s) if n in ('Ravi','Anil','Raju','Kiran') else 'Change to the comparative degree: “%s is the %s girl in the class.”'%(n,s),'%s is %s than any other %s in the class.'%(n,c,'boy' if n in ('Ravi','Anil','Raju','Kiran') else 'girl'),['%s is as %s as any other %s in the class.'%(n,p,'boy' if n in ('Ravi','Anil','Raju','Kiran') else 'girl'),'%s is %s.'%(n,s),'%s is the %s than the class.'%(n,c)])
# ===== generated: punctuation =====
for n in NMS:
    A(3,0,'Which sentence is correctly punctuated?','%s asked, “Where is my bag?”'%n,['%s asked, “Where is my bag.”'%n,'%s asked “Where is my bag”?'%n,'%s asked, where is my bag?'%n])
    A(3,0,'Which sentence is correctly punctuated?','Yesterday, %s bought a book, a pen and a bag.'%n,['Yesterday %s, bought a book a pen and a bag.'%n,'yesterday, %s bought a book, a pen and a bag.'%n,'Yesterday, %s bought a book, a pen, and a bag?'%n])
    A(3,0,'Which sentence is correctly punctuated?','%s’s bag is on the table.'%n,['%ss bag is on the table.'%n,'%s bag’s is on the table.'%n,'%s’s’ bag is on the table.'%n])
    A(3,0,'Which sentence is correctly punctuated?','Wow! %s has won the first prize!'%n,['Wow, %s has won the first prize?'%n,'Wow! %s has won the first prize?'%n,'wow! %s has won the first prize!'%n])
# ===== generated: parts of speech =====
NOUNS = ['book','garden','teacher','river','honesty','cat','village','happiness','bus','mountain']
for n in NMS[:5]:
    for noun in NOUNS[:6]:
        A(2,2,'Identify the part of speech of the word ‘%s’ in the sentence.\n%s found a %s in the park.'%(noun,n,noun),'Noun',['Verb','Adjective','Adverb'])
    for adj in ('red','small','heavy','new','sweet','tall'):
        A(2,2,'Identify the part of speech of the word ‘%s’ in the sentence.\n%s bought a %s bag.'%(adj,n,adj),'Adjective',['Noun','Verb','Adverb'])
    for adv in ('quickly','loudly','carefully','happily','softly','slowly'):
        A(2,2,'Identify the part of speech of the word ‘%s’ in the sentence.\n%s spoke %s.'%(adv,n,adv),'Adverb',['Noun','Adjective','Verb'])
    for pr in ('him','her','them','us'):
        A(2,2,'Identify the part of speech of the word ‘%s’ in the sentence.\n%s called %s yesterday.'%(pr,n,pr),'Pronoun',['Noun','Preposition','Conjunction'])

# ===== balance =====
EN7 = []
for gi in range(7):
    rows = [q for q in OUT if q['c'] == G[gi]]
    R2 = random.Random(gi)
    by = {}
    for q in rows: by.setdefault(q['u'], []).append(q)
    cap = WT[gi] * 8; per = max(10, cap // len(UN[gi]))
    for u, l in by.items():
        if gi == 5: EN7 += l; continue
        R2.shuffle(l); EN7 += l[:per]
if __name__ == '__main__':
    import collections
    print(len(OUT), len(EN7), collections.Counter(q['c'] for q in EN7))
    print(collections.Counter(q['u'][:20] for q in EN7))
