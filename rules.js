// Справочник. Правило: [id, название, объяснение, примеры «слово=перевод», исключения]
window.RULEBOOK=[
['Чтение: дополнения',[
['r','Гласная перед r','r меняет звук гласной и сама почти не слышна (в британском варианте).\nar — долгое «а», or — «о», er, ir, ur — звук вроде «ё».','car=машина;for=для;her=её;girl=девочка;turn=поворот','are=есть: e не читается;work=работа: or после w звучит как «ё»'],
['silent','Немые буквы','Эти буквы пишем, но не читаем: k перед n, w перед r, b после m, e на конце слова.','know=знать;write=писать;climb=взбираться;home=дом',''],
['weak','Безударные гласные','Без ударения гласная часто звучит как слабое «э» или «а». Писать её всё равно надо точно.','teacher=учитель;student=ученик;seven=семь','']]],
['Правописание',[
['cap','Заглавные буквы','С большой буквы: начало предложения, I (я), имена, страны, языки, дни недели, месяцы.','I am Anna=Я Анна;English=английский;Monday=понедельник',''],
['s','Окончания -s и -es','Обычно добавляем -s. После s, x, ch, sh, o — -es.','friends=друзья;boxes=коробки;watches=часы','photos=фото;pianos=пианино'],
['y','Замена y на i','Согласная + y: меняем y на i и добавляем -es или -ed. После гласной y остаётся.','city, cities=города;study, studied=учился;day, days=дни',''],
['double','Удвоение согласной','Короткое слово кончается на «гласная + согласная»: перед -ing, -ed, -er согласную удваиваем. w, x, y не удваиваем.','sit, sitting=сидит;stop, stopped=остановился;big, bigger=больше','open, opening=открытие: ударение на первом слоге'],
['e','Немая e перед окончанием','Перед -ing немая e убирается. Перед -d она остаётся.','make, making=делает;like, liked=понравилось','see, seeing=видит'],
['ie','ie или ei','Чаще пишут ie, а после c — ei.','friend=друг;field=поле;receive=получать','their=их;eight=восемь']]],
['Основы предложения',[
['be','am, is, are','I am. He, she, it is. You, we, they are. Отрицание: not после них. Вопрос: ставим их в начало.','I am here=Я здесь;Are you ready?=Вы готовы?;She is not here=Её здесь нет',''],
['a','Артикли a и an','a перед согласным звуком, an перед гласным. Только с одним предметом, который можно посчитать.','a teacher=учитель;an apple=яблоко','an hour=час: h не читается;a university=университет: звучит «ю»'],
['order','Порядок слов','Кто + что делает (или am, is, are) + остальное. Слова нельзя свободно переставлять.','I am a student=Я студентка;My name is Anna=Меня зовут Анна','']]],
['Исключения',[
['odd','Слова, которые надо запомнить','Читаются не по общим правилам. Учите написание вместе со звучанием.','one=один;two=два;who=кто;friend=друг;have=иметь;give=давать;come=приходить;love=любить;are=есть;you=ты, вы;what=что;where=где;ready=готовый;eight=восемь','']]]];
// Разбор слов: слово: [id правила, объяснение]
window.WORDNOTES=Object.fromEntries(`hello|book1|he + llo. Две l читаются как одна, o на конце — «оу».
goodbye|book4|good + bye. oo читается как краткое «у», e на конце немая.
yes|book2|y в начале слова — «й», e в закрытом слоге — «э».
no|book1|o в открытом слоге — «оу».
thank|book3|th — глухой звук, язык между зубами; a читается как «э».
you|odd|ou здесь — долгое «у». Запомните.
name|book1|a + согласная + немая e: a читается «эй».
my|book1|y на конце короткого слова — «ай».
your|odd|our читается как долгое «о».
i|cap|«Я» всегда пишется большой буквой и читается «ай».
he|book1|e в открытом слоге — долгое «и».
she|book3|sh — «ш», e — долгое «и».
it|book0|Закрытый слог: i — краткое «и».
we|book1|e в открытом слоге — долгое «и».
they|book3|th звонкий; ey читается «эй».
friend|odd|ie читается как «э». Помогает: fri + end.
am|book0|Закрытый слог: a — «э».
is|book0|i краткое, а s звучит как «з».
are|r|ar — долгое «а», e на конце немая.
here|silent|ere читается «иэ», последняя e немая.
happy|book0|a — «э», две p, на конце y читается «и».
tired|e|tire + d: i читается «ай».
ready|odd|ea здесь читается «э», не «и».
student|book1|u в открытом слоге — «ю».
not|book0|Закрытый слог: o — краткое «о».
where|odd|wh — «у», h не читается; ere — «эа».
who|odd|wh здесь читается как h, o — долгое «у».
how|book4|ow — «ау».
fine|book1|i + согласная + немая e: «ай».
home|book1|o + согласная + немая e: «оу».
work|r|or после w читается как «ё».
teacher|book4|ea — долгое «и», ch — «ч», er — слабое «э».
one|odd|Читается «уан», буквы w нет.
two|odd|w не читается: «ту».`.split('\n').map(l=>{const[w,id,t]=l.split('|');return[w,[id,t]]}));

window.RULEBOOK.push(
['Грамматика A0–A1',[
['this','this, that, these, those','this — этот (рядом), that — тот (далеко). Во множественном числе: these, those.','this book=эта книга;that house=тот дом;these books=эти книги;those houses=те дома',''],
['there','there is, there are','Говорим, что где-то что-то есть. is — один предмет, are — несколько.','There is a cat=Там есть кошка;There are two cats=Там две кошки',''],
['have','have и has','«У меня есть»: I, you, we, they have; he, she, it has.','I have a dog=У меня есть собака;She has a car=У неё есть машина',''],
['ps','Present Simple','То, что бывает обычно. После he, she, it глагол получает -s или -es.','I work=Я работаю;He works=Он работает;She goes=Она ходит','have → has;do → does: читается «даз»'],
['do','Вопросы и отрицания с do','Вопрос начинаем с do, для he, she, it — с does. Отрицание: do not, does not. После does глагол без -s.','Do you work?=Вы работаете?;Does he work?=Он работает?;I do not know=Я не знаю','С am, is, are и can слово do не нужно'],
['can','can','«Могу, умею». Не меняется, после него глагол без to и без -s.','I can read=Я умею читать;She can swim=Она умеет плавать;I cannot go=Я не могу пойти',''],
['prep','in, on, at','in — внутри, в городе, в месяце. on — на поверхности, в день недели. at — в точке, во время.','in the box=в коробке;on the table=на столе;on Monday=в понедельник;at five=в пять','at night=ночью;in the morning=утром'],
['poss','Чей: my, his, her','my мой, your твой и ваш, his его, her её, its его (не о людях), our наш, their их.','his name=его имя;her house=её дом;our family=наша семья','']]],
['Неправильные формы',[
['plural','Множественное число не по правилу','Эти формы надо запомнить.','man, men=мужчины;woman, women=женщины;child, children=дети;person, people=люди;foot, feet=ступни;tooth, teeth=зубы;mouse, mice=мыши;fish, fish=рыбы',''],
['past','Неправильные глаголы','Прошедшее время без -ed.','be, was, were=быть;have, had=иметь;go, went=идти;do, did=делать;see, saw=видеть;come, came=приходить;eat, ate=есть, кушать;say, said=сказать','']]],
['Похожие слова',[
['too','to, too, two','Звучат одинаково. to — в, к; too — тоже, слишком; two — два.','I go to work=Я иду на работу;Me too=Я тоже;two cats=две кошки',''],
['their','their, there, they are','Звучат похоже. their — их; there — там; they are — они есть.','their house=их дом;over there=вон там;they are here=они здесь',''],
['your','your и you are','your — ваш. you are (коротко you’re) — вы есть.','your name=ваше имя;you are right=вы правы',''],
['its','its и it is','its — его (не о людях). it’s — это it is.','its name=его имя;it is cold=холодно',''],
['he','he, his, she, her','he и she — кто? his и her — чей? или кого?','he is here=он здесь;his car=его машина;I know her=Я её знаю','']]]);
// Тренировки: вопрос|верно|неверно|неверно
window.DRILLS=Object.fromEntries(Object.entries({
s:'box →|boxes|boxs|boxies;friend →|friends|friendes|friend;watch →|watches|watchs|watchies',
y:'city →|cities|citys|cityes;day →|days|daies|dayes;study →|studied|studyed|studed',
double:'sit + ing|sitting|siting|sitteng;stop + ed|stopped|stoped|stopt;open + ing|opening|openning|opning',
e:'make + ing|making|makeing|makking;like + ed|liked|likeed|likked',
ie:'друг|friend|freind|frend;их|their|thier|ther',
be:'I ___ here.|am|is|are;We ___ ready.|are|is|am;___ he at home?|Is|Are|Am',
a:'___ apple|an|a|are;___ teacher|a|an|is;___ hour|an|a|at',
this:'___ books (эти)|these|this|that;___ house (тот)|that|these|those',
there:'There ___ a dog.|is|are|am;There ___ two dogs.|are|is|be',
have:'She ___ a cat.|has|have|is;They ___ a car.|have|has|are',
ps:'He ___ here.|works|work|working;I ___ here.|work|works|working',
do:'___ she work?|Does|Do|Is;___ you know?|Do|Does|Are',
can:'She can ___.|swim|swims|to swim',
prep:'___ Monday|on|in|at;___ the box (внутри)|in|on|at;___ five o’clock|at|on|in',
poss:'он → ___ name|his|he|her;они → ___ house|their|there|they',
plural:'child →|children|childs|childes;man →|men|mans|mens',
past:'go →|went|goed|gone to;see →|saw|seed|sawed',
too:'Me ___! (тоже)|too|to|two;I go ___ work.|to|too|two',
their:'___ house (их)|their|there|they;over ___|there|their|they',
your:'___ name (ваше)|your|you are|you',
he:'I know ___. (её)|her|she|hers'
}).map(([k,v])=>[k,v.split(';').map(x=>x.split('|'))]));

Object.assign(window.WORDNOTES,{"this": ["book3", "th звонкий, i краткое."], "that": ["book3", "th звонкий, a читается «э»."], "book": ["book4", "oo — краткое «у»."], "pen": ["book0", "Закрытый слог: e — «э»."], "bag": ["book0", "a — «э»."], "phone": ["book3", "ph — «ф», e немая, o — «оу»."], "apple": ["", "Две p читаются как один звук, e на конце не читается."], "table": ["book1", "a — «эй»."], "family": ["book0", "a — «э», y на конце — «и»."], "mother": ["odd", "o читается как «а», th звонкий."], "father": ["odd", "a — долгое «а», th звонкий."], "sister": ["weak", "i краткое, er — слабое «э»."], "brother": ["odd", "o читается как «а»."], "son": ["odd", "o читается как «а»."], "daughter": ["odd", "augh — долгое «о», gh не читается."], "child": ["book3", "ch — «ч», i — «ай». Много: children."], "red": ["book0", "e — «э»."], "blue": ["odd", "ue — долгое «у»."], "green": ["book4", "ee — долгое «и»."], "black": ["book3", "ck — «к»."], "white": ["book3", "wh — «у», i — «ай», e немая."], "yellow": ["book2", "y в начале — «й», ow — «оу»."], "car": ["r", "ar — долгое «а»."], "color": ["odd", "o читается как «а». В британском: colour."], "eleven": ["weak", "Первая e без ударения."], "twelve": ["silent", "e на конце не читается."], "twenty": ["weak", "y на конце — «и»."], "thirty": ["r", "ir — звук вроде «ё»."], "forty": ["odd", "Пишется без u, хотя four с u."], "fifty": ["odd", "five → fif + ty."], "old": ["odd", "o перед ld читается «оу»."], "year": ["book2", "y — «й», ear — «иэ»."], "country": ["odd", "ou читается как «а»."], "city": ["book2", "c перед i — «с»."], "from": ["book0", "o краткое."], "russia": ["cap", "С большой буквы. ssi — «ш»."], "england": ["cap", "E здесь читается «и»."], "english": ["cap", "Языки пишутся с большой буквы."], "live": ["odd", "e на конце, но i краткое."], "big": ["book0", "i краткое."], "water": ["odd", "a читается как долгое «о»."], "tea": ["book4", "ea — долгое «и»."], "coffee": ["double", "Удвоены f и e."], "milk": ["book0", "i краткое."], "bread": ["odd", "ea здесь читается «э»."], "soup": ["odd", "ou — долгое «у»."], "like": ["book1", "i — «ай», e немая."], "eat": ["book4", "ea — долгое «и»."], "monday": ["cap", "o читается как «а»."], "friday": ["cap", "i — «ай», ay — «эй»."], "sunday": ["cap", "sun (солнце) + day."], "today": ["book4", "ay — «эй»."], "morning": ["r", "or — долгое «о», ng носовое."], "evening": ["book1", "Первая e — долгое «и»."], "night": ["silent", "gh не читается, i — «ай»."], "good": ["book4", "oo — краткое «у»."]});

window.DRILLRU={"s": "коробки|друзья|часы", "y": "города|дни|учился", "double": "сидит|остановился|открытие", "e": "делает|понравилось", "ie": "friend — друг|their — их", "be": "Я здесь.|Мы готовы.|Он дома?", "a": "яблоко|учитель|час", "this": "эти книги|тот дом", "there": "Там есть собака.|Там две собаки.", "have": "У неё есть кошка.|У них есть машина.", "ps": "Он работает здесь.|Я работаю здесь.", "do": "Она работает?|Вы знаете?", "can": "Она умеет плавать.", "prep": "в понедельник|в коробке|в пять часов", "poss": "его имя|их дом", "plural": "ребёнок → дети|мужчина → мужчины", "past": "идти → пошёл|видеть → увидел", "too": "Я тоже!|Я иду на работу.", "their": "их дом|вон там", "your": "ваше имя", "he": "Я её знаю."};

// Разбор «для ребёнка»: слово|как читать|объяснение (/ = новая строка)|похожие слова
window.KID=Object.fromEntries(`hello|хэлОу|h — лёгкий выдох./Две буквы ll читаем как одно «л»./Буква o в конце поёт «оу».|no=нет,go=идти
goodbye|гудбАй|Здесь два слова: good и bye./oo — короткое «у»./bye читаем «бай», e молчит.|bye=пока
yes|йес|y в начале читается «й»./e — «э», s — «с».|yellow=жёлтый
no|нОу|n — «н»./o стоит в конце и называет себя: «оу».|go=идти,so=так
thank|сэнк|th: высуни кончик языка между зубами и скажи «с»./a — «э», nk — «нк» в нос.|bank=банк
you|юу|y — «й», ou здесь — долгое «у»./Вместе: «юу». Это слово запоминаем.|soup=суп
name|нЭйм|В конце буква e. Она молчит./Но она помогает букве a, и та называет себя: «эй».|cake=торт,game=игра
my|май|m — «м»./y в конце короткого слова читается «ай».|by=у, около
your|йоо|y — «й», our — долгое «о»./r в конце почти не слышно.|four=четыре
i|ай|Одна буква — целое слово «я»./Пишем всегда большой.|hi=привет
he|хии|h — выдох./e одна в конце называет себя: «ии».|me=мне,we=мы
she|шии|s и h вместе дают «ш»./e называет себя: «ии».|ship=корабль
it|ит|Буква i закрыта буквой t./Поэтому она короткая: «и».|sit=сидеть
we|уии|w: губы трубочкой, как «у»./e — долгое «и».|he=он
they|зЭй|th: язык между зубами и «з»./ey вместе поют «эй».|grey=серый
friend|френд|Буква i молчит, слышно только «э»./Пиши так: fri + end.|
am|эм|a закрыта буквой m и читается «э».|hat=шляпа
is|из|i — короткое «и»./s здесь жужжит: «з».|his=его
are|аа|ar — долгое «а»./e в конце молчит.|car=машина
here|хИэ|h — выдох, ere — «иэ»./Последняя e молчит.|
happy|хЭпи|a — «э»./Две pp читаем как одно «п»./y в конце — «и».|family=семья
tired|тАйэд|i называет себя: «ай»./re звучит как «э», в конце «д».|fire=огонь
ready|рЭди|ea здесь читается «э»./y в конце — «и».|bread=хлеб
student|стьЮдэнт|u называет себя: «ю»./e без ударения, слабое «э».|music=музыка
not|нот|o закрыта буквой t: короткое «о».|hot=горячий
where|уЭа|wh — «у», h молчит./ere — «эа».|there=там
who|хуу|Хитрое слово: w молчит./Читаем h и долгое «у».|
how|хАу|h — выдох./ow вместе — «ау».|now=сейчас
fine|файн|e в конце молчит./Она помогает i сказать «ай».|five=пять,nine=девять
home|хОум|e молчит./Она помогает o сказать «оу».|nose=нос
work|уёёк|w — «у», or после w звучит как «ё».|word=слово
teacher|тИичэ|ea — долгое «и»./ch — «ч»./er в конце — слабое «э».|tea=чай
what|уот|wh — «у», a — «о»./h молчит.|
this|зис|th: язык между зубами, «з»./i — короткое «и».|these=эти
that|зэт|th: язык между зубами, «з»./a — «э».|than=чем
book|бук|Две o вместе — короткое «у».|look=смотреть,good=хороший
pen|пен|e закрыта буквой n: «э».|ten=десять
bag|бэг|a — «э»./g на конце звонкое, не говори «к».|cat=кот
phone|фОун|p и h вместе — «ф»./e молчит, поэтому o — «оу».|photo=фото
apple|Эпл|a — «э»./Две pp — одно «п»./e в конце не слышна.|
table|тЭйбл|a называет себя: «эй»./le в конце — просто «л».|cable=кабель
family|фЭмили|a — «э», i — «и»./y в конце — «и».|happy=счастливый
mother|мАзэ|o здесь читается «а»./th — «з» с языком между зубами.|love=любить
father|фААзэ|a — долгое «а»./th — «з» с языком между зубами.|
sister|сИстэ|Читаем почти по буквам: sis + ter./er — слабое «э».|
brother|брАзэ|Как mother, только в начале br./o — «а».|other=другой
son|сан|Пишем o, а говорим «а».|come=приходить
daughter|дООтэ|augh — долгое «о», буквы gh молчат.|
child|чАйлд|ch — «ч»./i перед ld говорит «ай».|wild=дикий
red|ред|Читаем по буквам: r, э, д./Язык не касается нёба на r.|bed=кровать
blue|блуу|ue вместе — долгое «у».|true=правда
green|гриин|Две e вместе — долгое «и».|see=видеть,tree=дерево
black|блэк|a — «э»./c и k вместе — одно «к».|back=спина
white|уАйт|wh — «у»./e молчит и помогает i сказать «ай».|like=нравиться
yellow|йЭлоу|y — «й», ll — одно «л»./ow в конце — «оу».|window=окно
car|каа|c — «к», ar — долгое «а».|far=далеко
color|кАлэ|Первая o — «а», вторая — слабое «э».|
eleven|илЭвн|Ударение на середине: e-LE-ven./Крайние звуки тихие.|seven=семь
twelve|туэлв|tw — «ту» слитно./e в конце молчит.|
twenty|туЭнти|tw — «ту», y в конце — «и».|
thirty|сЁёти|th — «с» с языком между зубами./ir — «ё».|bird=птица
forty|фООти|or — долгое «о»./Здесь нет u: forty.|
fifty|фИфти|fif + ty. Буквы из five поменялись на f.|
old|оулд|o перед ld говорит «оу».|cold=холодный
year|йиэ|y — «й», ear — «иэ».|ear=ухо
country|кАнтри|ou здесь читается «а»./y в конце — «и».|young=молодой
city|сИти|c перед i читается «с»./y — «и».|
from|фром|Читаем по буквам, o — короткое «о».|
russia|рАшэ|u — «а», ssia — «шэ»./Страну пишем с большой буквы.|
england|Инглэнд|Пишем E, а говорим «и».|
english|Инглиш|E — «и», sh — «ш»./Язык пишем с большой буквы.|fish=рыба
live|лив|i короткая, хотя в конце e./Это слово запоминаем.|give=давать
big|биг|i — короткое «и», g — звонкое.|pig=свинья
water|уООтэ|a здесь — долгое «о»./er — слабое «э».|
tea|тии|ea вместе — долгое «и».|sea=море
coffee|кОфи|Две ff — одно «ф»./Две ee — «и».|
milk|милк|Читаем по буквам, i — короткое.|
bread|бред|ea здесь читается «э».|head=голова
soup|сууп|ou здесь — долгое «у».|group=группа
like|лайк|e молчит и помогает i сказать «ай».|time=время
eat|иит|ea — долгое «и», t в конце.|meat=мясо
monday|мАндэй|o — «а», ay — «эй»./День пишем с большой буквы.|
friday|фрАйдэй|i — «ай», ay — «эй».|
sunday|сАндэй|sun (солнце) + day (день)./u — «а».|
today|тудЭй|to + day./ay поёт «эй».|day=день
morning|мООнин|or — долгое «о»./ng в конце: «н» в нос.|for=для
evening|Иивнин|Первая e говорит «ии», вторая молчит.|
night|найт|Буквы gh молчат./i говорит «ай».|light=свет
good|гуд|Две o — короткое «у».|book=книга`.split('\n').map(l=>{const[w,...r]=l.split('|');return[w,r]}));

for(const x of ["read|риид|ea — долгое «и». В прошедшем пишется так же, а читается «ред».", "write|райт|w молчит. e в конце тоже, она помогает i сказать «ай».", "play|плэй|ay вместе поёт «эй».", "sleep|слиип|Две e вместе — долгое «и».", "cook|кук|Две o — короткое «у».", "usually|юЮжуэли|u называет себя: «ю». s здесь жужжит: «ж».", "every|Эври|Средняя e молчит. y в конце — «и».", "day|дэй|ay — «эй».", "now|нАу|ow — «ау».", "run|ран|u закрыта буквой n: «а». С -ing две n: running.", "walk|уоок|a — долгое «о», l молчит.", "speak|спиик|ea — долгое «и».", "listen|лИсн|Буква t молчит.", "watch|уоч|wa — «уо», tch — «ч».", "look|лук|oo — короткое «у».", "sit|сит|i — короткое «и». С -ing две t: sitting.", "yesterday|йЕстэдэй|y — «й», в конце day.", "was|уоз|a — «о», s жужжит: «з».", "were|уёё|Читаем как долгое «ё» после «у».", "went|уэнт|Прошедшее от go. Читаем по буквам.", "saw|соо|aw — долгое «о». Прошедшее от see.", "had|хэд|a — «э». Прошедшее от have.", "did|дид|i — короткое «и». Прошедшее от do.", "ago|эгОу|a — слабое «э», o — «оу».", "tomorrow|тумОроу|Две r — одно «р», ow в конце — «оу».", "will|уил|w — «у», две l — одно «л».", "going|гОуинг|go + ing.", "soon|сууун|oo — долгое «у».", "next|нэкст|x читается «кс».", "week|уиик|ee — долгое «и».", "buy|бай|u молчит, слышно «бай».", "help|хэлп|h — выдох, дальше по буквам."]){const[w,r,t]=x.split("|");window.KID[w]=[r,t]}
window.RULEBOOK.push(['Времена',[
['t1','Present Simple: обычно','I work. He works. I do not work. Do you work?','I read every day=Я читаю каждый день;He reads=Он читает',''],
['t2','Present Continuous: сейчас','am, is, are + глагол-ing. Происходит прямо сейчас.','I am reading now=Я сейчас читаю','know, like, want обычно без -ing: I like tea=Я люблю чай'],
['t3','Past Simple: раньше','Глагол + -ed или особая форма. Вопрос и отрицание с did, глагол обычный.','I worked=Я работала;I did not go=Я не ходила','go, went=идти;see, saw=видеть;have, had=иметь'],
['t4','Future: потом','will — решение или обещание. am going to — план.','I will help=Я помогу;I am going to read=Я собираюсь читать','']]]);

// подробности времён берём из уроков; тренировки на окончания
window.RULEBOOK.at(-1)[1].forEach(r=>{const l=window.CONTENT.lessons.find(x=>x.id===r[0]);if(l)r[2]=l.info.map(i=>i[0].toUpperCase()+'\n'+i[1]).join('\n\n')});
for(const[k,v]of Object.entries({"t1": "he: go →|goes|gos|go;she: study →|studies|studys|studyes;he: play →|plays|plaies|playes", "t2": "write →|writing|writeing|writting;run →|running|runing|runned;sit →|sitting|siting|sits", "t3": "study →|studied|studyed|studed;go →|went|goed|gone to;stop →|stopped|stoped|stopt", "t4": "I will ___.|help|helps|helping;She is going ___ read.|to|at|will"}))window.DRILLS[k]=v.split(';').map(x=>x.split('|'));
Object.assign(window.DRILLRU,{"t1": "он идёт|она учится|он играет", "t2": "пишущий|бегущий|сидящий", "t3": "учился|пошёл|остановился", "t4": "Я помогу.|Она собирается читать."});

for(const x of ["chair|чЭа|ch — «ч», air — «эа».", "window|уИндоу|w — «у», ow в конце — «оу».", "box|бокс|o короткое, x — «кс».", "key|кии|ey здесь читается «ии».", "man|мэн|a — «э». Много: men «мен».", "woman|уУмэн|o читается «у». Много: women «уИмин».", "children|чИлдрэн|ch — «ч», i тут короткое.", "many|мЭни|a читается «э», y — «и».", "room|руум|oo — долгое «у».", "bed|бед|Читаем по буквам: e — «э».", "sofa|сОуфэ|o — «оу», a в конце слабое.", "kitchen|кИчин|tch — просто «ч».", "under|Андэ|u — «а», er — слабое «э».", "near|ниэ|ear — «иэ».", "new|нью|ew — «ю».", "some|сам|o — «а», e молчит.", "got|гот|Читаем по буквам, o короткое.", "dog|дог|o короткое, g звонкое.", "cat|кэт|c — «к», a — «э».", "house|хАус|ou — «ау», e молчит.", "garden|гААдн|ar — долгое «а».", "computer|кэмпьЮтэ|u называет себя: «ю».", "money|мАни|o — «а», ey — «и».", "time|тайм|e молчит и помогает i сказать «ай»."]){const[w,r,t]=x.split("|");window.KID[w]=[r,t]}

for(const[w,k]of Object.entries({"clock": ["клок", "ck — просто «к»."], "hour": ["Ауэ", "h молчит."], "minute": ["мИнит", "u читается «и»."], "half": ["хааф", "l молчит."], "quarter": ["куООтэ", "qu — «ку»."], "past": ["пааст", "a — долгое «а»."], "early": ["Ёёли", "ear тут читается «ё»."], "late": ["лэйт", "e молчит, a — «эй»."], "can": ["кэн", "a — «э»."], "cannot": ["кЭнот", "Это can + not слитно."], "swim": ["суим", "sw — «су» слитно."], "drive": ["драйв", "e молчит, i — «ай»."], "sing": ["синг", "ng — «н» в нос."], "dance": ["даанс", "c перед e — «с»."], "draw": ["дроо", "aw — долгое «о»."], "well": ["уэл", "две l — одно «л»."], "menu": ["мЭнью", "u — «ю»."], "juice": ["джуус", "ui — долгое «у»."], "sandwich": ["сЭнуидж", "d почти не слышно."], "cake": ["кэйк", "e молчит, a — «эй»."], "sugar": ["шУгэ", "s тут читается «ш»."], "please": ["плииз", "ea — «ии», s — «з»."], "want": ["уонт", "a после w — «о»."], "bill": ["бил", "две l — одно «л»."], "shop": ["шоп", "sh — «ш»."], "price": ["прайс", "c перед e — «с»."], "pound": ["пАунд", "ou — «ау»."], "cheap": ["чиип", "ch — «ч», ea — «ии»."], "expensive": ["икспЭнсив", "x — «кс»."], "much": ["мач", "u — «а»."], "card": ["каад", "ar — долгое «а»."], "pay": ["пэй", "ay — «эй»."], "street": ["стриит", "ee — «ии»."], "left": ["лэфт", "Читаем по буквам."], "right": ["райт", "gh молчит."], "straight": ["стрэйт", "aigh — «эй»."], "turn": ["тёён", "ur — «ё»."], "station": ["стЭйшн", "tion — «шн»."], "bank": ["бэнк", "a — «э»."], "far": ["фаа", "ar — долгое «а»."]}))window.KID[w]??=k;
for(const[w,k]of Object.entries({"dress": ["дрэс", "две s — одно «с»."], "shirt": ["шёёт", "sh — «ш», ir — «ё»."], "shoes": ["шууз", "oe — долгое «у»."], "coat": ["кОут", "oa — «оу»."], "hat": ["хэт", "a — «э»."], "jeans": ["джиинз", "ea — «ии»."], "wear": ["уЭа", "ear тут — «эа»."], "wearing": ["уЭаринг", "wear + ing."], "weather": ["уЭзэ", "th — «з» с языком между зубами."], "sunny": ["сАни", "sun + ny."], "rain": ["рэйн", "ai — «эй»."], "raining": ["рЭйнинг", "rain + ing."], "snow": ["сноу", "ow — «оу»."], "cold": ["коулд", "o перед ld — «оу»."], "hot": ["хот", "o короткое."], "warm": ["уоом", "ar после w — «о»."], "job": ["джоб", "j — «дж»."], "office": ["Офис", "c перед e — «с»."], "doctor": ["дОктэ", "or в конце — слабое «э»."], "driver": ["дрАйвэ", "drive + r."], "manager": ["мЭниджэ", "g перед e — «дж»."], "start": ["стаат", "ar — долгое «а»."], "finish": ["фИниш", "sh — «ш»."], "busy": ["бИзи", "u читается «и»."]}))window.KID[w]??=k;
window.RULEBOOK.push(['A1',window.CONTENT.lessons.filter(l=>l.id.startsWith('a1')&&!l.test).map(l=>[l.id,l.title.slice(6),l.info.map(i=>i[0].toUpperCase()+'\n'+i[1]).join('\n\n'),'',''])]);

// чтение новых слов
for(const x of 'thirteen:сётИИн fifteen:фифтИИн sixty:сИксти seventy:сЭвнти eighty:Эйти ninety:нАйнти hundred:хАндрэд thousand:сАузэнд waiter:уЭйтэ lunch:ланч order:ООдэ salad:сЭлэд chicken:чИкин fish:фиш rice:райс tasty:тЭйсти buy:бай size:сайз small:смоол large:лаадж try:трай on:он cash:кэш receipt:рисИИт just:джаст looking:лУкинг airport:Эапоот flight:флайт gate:гэйт ticket:тИкит passport:пААспоот baggage:бЭгидж toilet:тОйлэт exit:Эксит museum:мьюзИэм park:паак square:скуЭа church:чёёч river:рИвэ bridge:бридж beautiful:бьЮтифл show:шОу husband:хАзбэнд wife:уАйф parents:пЭарэнтс grandmother:грЭнмазэ grandfather:грЭнфаазэ aunt:аант uncle:анкл meet:миит season:сИИзн winter:уИнтэ spring:спринг summer:сАмэ autumn:ООтэм favourite:фЭйврит flower:флАуэ leaf:лииф'.split(' ')){const[w,r]=x.split(':');window.KID[w]??=[r,'Большая буква — ударение. Послушайте и повторите.']}
