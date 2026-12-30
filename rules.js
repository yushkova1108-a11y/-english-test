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

Object.assign(window.WORDNOTES,{"this": ["book3", "th звонкий, i краткое."], "that": ["book3", "th звонкий, a читается «э»."], "book": ["book4", "oo — краткое «у»."], "pen": ["book0", "Закрытый слог: e — «э»."], "bag": ["book0", "a — «э»."], "phone": ["book3", "ph — «ф», e немая, o — «оу»."], "apple": ["double", "Две p читаются как один звук, e на конце не читается."], "table": ["book1", "a — «эй»."], "family": ["book0", "a — «э», y на конце — «и»."], "mother": ["odd", "o читается как «а», th звонкий."], "father": ["odd", "a — долгое «а», th звонкий."], "sister": ["weak", "i краткое, er — слабое «э»."], "brother": ["odd", "o читается как «а»."], "son": ["odd", "o читается как «а»."], "daughter": ["odd", "augh — долгое «о», gh не читается."], "child": ["book3", "ch — «ч», i — «ай». Много: children."], "red": ["book0", "e — «э»."], "blue": ["odd", "ue — долгое «у»."], "green": ["book4", "ee — долгое «и»."], "black": ["book3", "ck — «к»."], "white": ["book3", "wh — «у», i — «ай», e немая."], "yellow": ["book2", "y в начале — «й», ow — «оу»."], "car": ["r", "ar — долгое «а»."], "color": ["odd", "o читается как «а». В британском: colour."], "eleven": ["weak", "Первая e без ударения."], "twelve": ["silent", "e на конце не читается."], "twenty": ["weak", "y на конце — «и»."], "thirty": ["r", "ir — звук вроде «ё»."], "forty": ["odd", "Пишется без u, хотя four с u."], "fifty": ["odd", "five → fif + ty."], "old": ["odd", "o перед ld читается «оу»."], "year": ["book2", "y — «й», ear — «иэ»."], "country": ["odd", "ou читается как «а»."], "city": ["book2", "c перед i — «с»."], "from": ["book0", "o краткое."], "russia": ["cap", "С большой буквы. ssi — «ш»."], "england": ["cap", "E здесь читается «и»."], "english": ["cap", "Языки пишутся с большой буквы."], "live": ["odd", "e на конце, но i краткое."], "big": ["book0", "i краткое."], "water": ["odd", "a читается как долгое «о»."], "tea": ["book4", "ea — долгое «и»."], "coffee": ["double", "Удвоены f и e."], "milk": ["book0", "i краткое."], "bread": ["odd", "ea здесь читается «э»."], "soup": ["odd", "ou — долгое «у»."], "like": ["book1", "i — «ай», e немая."], "eat": ["book4", "ea — долгое «и»."], "monday": ["cap", "o читается как «а»."], "friday": ["cap", "i — «ай», ay — «эй»."], "sunday": ["cap", "sun (солнце) + day."], "today": ["book4", "ay — «эй»."], "morning": ["r", "or — долгое «о», ng носовое."], "evening": ["book1", "Первая e — долгое «и»."], "night": ["silent", "gh не читается, i — «ай»."], "good": ["book4", "oo — краткое «у»."]});
