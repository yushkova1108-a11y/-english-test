// Уроки и правила. Для новых тем заменяется только этот файл.
(()=>{
const NUMS=[['zero','ˈzɪərəʊ','зироу'],['one','wʌn','уан'],['two','tuː','ту'],['three','θriː','фри, кончик языка между зубами'],['four','fɔː','фо'],['five','faɪv','файв'],['six','sɪks','сикс'],['seven','ˈsevən','сэвн'],['eight','eɪt','эйт'],['nine','naɪn','найн'],['ten','ten','тэн']];
const RULES=[['sh','ш','ʃ','ship','shop'],['ch','ч','tʃ','chair','chat'],['th','язык между зубами: глухой или звонкий звук','θ, ð','three','this'],['ph','ф','f','phone','photo'],['ck','к','k','black','clock'],['ee','долгое «и»','iː','see','green'],['oo','долгое «у» (в book и look короткое)','uː','food','moon'],['a + согласная + e','«эй», буква e на конце молчит','eɪ','name','cake'],['i + согласная + e','«ай», буква e на конце молчит','aɪ','five','nine']];
const BOOK=[
['Гласные в закрытом слоге','После гласной стоит согласная, слог «закрыт»: звук короткий.',[['a','э','cat'],['e','э','pen'],['i','краткое и','sit'],['o','о','hot'],['u','а','cup'],['y','и','gym']]],
['Гласные в открытом слоге','Слог кончается на гласную или на «немую e»: гласная звучит как в алфавите.',[['a','эй','name'],['e','и','he'],['i','ай','five'],['o','оу','home'],['u','ю','cute'],['y','ай','my']]],
['Согласные с особенностями','Остальные согласные похожи на русские.',[['c перед e, i, y','с','city'],['c в других случаях','к','cat'],['g перед e, i, y','часто дж (но get, give)','page'],['g в других случаях','г','go'],['h','лёгкий выдох','hat'],['j','дж','job'],['q (qu)','кв','queen'],['r','язык не касается нёба','red'],['w','губы трубочкой','we'],['v','как русское в','very'],['x','кс','box'],['y в начале','й','yes']]],
['Сочетания согласных','Две буквы дают один звук.',[['sh','ш','ship'],['ch','ч','chair'],['th','глухой, язык между зубами','three'],['th','звонкий, язык между зубами','this'],['ph','ф','phone'],['ck','к','black'],['ng','носовое н','sing'],['wh','у (как w)','what'],['kn','н, k молчит','know']]],
['Сочетания гласных','Обычные чтения, исключения бывают.',[['ee','долгое и','see'],['ea','долгое и','tea'],['oo','долгое у','food'],['oo','краткое у','book'],['ai / ay','эй','day'],['oa','оу','boat'],['ou','ау','house'],['ar','долгое а','car'],['or','долгое о','for'],['er','нейтральное ё','her']]]];
const WORDS=[['hello','привет, здравствуйте','həˈləʊ','Hello, Anna!'],['goodbye','до свидания','ˌɡʊdˈbaɪ','Goodbye, Tom!'],['yes','да','jes','Yes, I am.'],['no','нет','nəʊ','No, thank you.'],['thank you','спасибо','ˈθæŋk juː','Thank you very much.'],['name','имя','neɪm','My name is Kate.'],['my','мой, моя','maɪ','This is my name.'],['your','ваш, твой','jɔː','What is your name?']];
const L=(id,title,icon,words,info,phrases,gaps,dialog)=>({id,title,icon,words,info,phrases,gaps,dialog});
window.CONTENT={NUMS,RULES,BOOK,lessons:[
L('hello','1. Приветствие и имя','👋',WORDS,
[['Как назвать своё имя','My name is Anna. Меня зовут Анна.\nДословно: моё имя есть Анна.\n\nWhat is your name? Как вас зовут?','My name is Anna. What is your name?']],
[['Hello','Привет'],['Thank you very much','Большое спасибо'],['My name is Yana','Меня зовут Яна'],['What is your name?','Как вас зовут?'],['Goodbye','До свидания'],['Yes, thank you','Да, спасибо'],['No, thank you','Нет, спасибо']],
[['What is ___ name? (ваше)','your',['my','your','yes'],'your — ваш'],['___ name is Kate. (моё)','My',['My','Your','No'],'my — мой']],
[['What is your name?','Как вас зовут?','My name is Yana','Меня зовут Яна','Goodbye','Thank you'],['Goodbye!','До свидания!','Goodbye','До свидания','Yes','My name']]),
L('pronouns','2. Я, ты, он, она','🙋',
[['I','я','aɪ','I am Yana.'],['you','ты, вы','juː','You are Tom.'],['he','он','hiː','He is Tom.'],['she','она','ʃiː','She is Anna.'],['it','это (предмет, животное)','ɪt','It is a cat.'],['we','мы','wiː','We are here.'],['they','они','ðeɪ','They are here.'],['friend','друг, подруга','frend','He is my friend.']],
[['Кто есть кто','I — я (всегда с большой буквы).\nyou — ты и вы.\nhe — он, she — она.\nit — предмет или животное.\nwe — мы, they — они.','I, you, he, she, it, we, they']],
[['He is my friend','Он мой друг'],['She is my friend','Она моя подруга'],['I am Yana','Я Яна'],['You are my friend','Ты мой друг'],['We are friends','Мы друзья'],['They are friends','Они друзья']],
[['Anna → ___','she',['he','she','it'],'О женщине говорят she.'],['Tom → ___','he',['he','she','they'],'О мужчине говорят he.'],['Anna and Tom → ___','they',['we','it','they'],'Двое или больше — they.']],
[['Hello! I am Tom.','Привет! Я Том.','Hello! I am Yana','Привет! Я Яна','Goodbye! I am Yana','No, thank you'],['Is she your friend?','Она ваша подруга?','Yes, she is','Да','Yes, he is','My name is she']]),
L('be1','3. To be: am, is, are','🧩',
[['am','есть (с I)','æm','I am happy.'],['is','есть (с he, she, it)','ɪz','He is here.'],['are','есть (с you, we, they)','ɑː','You are here.'],['here','здесь','hɪə','I am here.'],['happy','счастливый, радостный','ˈhæpi','She is happy.'],['tired','усталый','ˈtaɪəd','I am tired.'],['ready','готовый','ˈredi','We are ready.'],['student','ученик, студент','ˈstjuːdənt','I am a student.']],
[['Глагол to be','По-русски: «Я устала». По-английски нужен глагол: I am tired.\n\nI am\nhe, she, it is\nyou, we, they are\n\nПеред профессией ставим a: I am a student.','I am. He is. You are.']],
[['I am ready','Я готова'],['She is happy','Она счастлива'],['We are here','Мы здесь'],['I am a student','Я студентка'],['You are tired','Вы устали'],['He is here','Он здесь'],['They are ready','Они готовы']],
[['I ___ tired.','am',['am','is','are'],'С I всегда am.'],['She ___ happy.','is',['am','is','are'],'С she — is.'],['They ___ here.','are',['am','is','are'],'С they — are.']],
[['Are you ready?','Вы готовы?','Yes, I am','Да','Yes, I is','Yes, you am'],['Hello! I am a student.','Привет! Я студент.','I am a student','Я тоже студентка','I is a student','Goodbye']]),
L('be2','4. To be: вопросы и «не»','❓',
[['not','не','nɒt','I am not tired.'],['where','где','weə','Where are you?'],['who','кто','huː','Who is he?'],['how','как','haʊ','How are you?'],['fine','хорошо, в порядке','faɪn','I am fine.'],['home','дом, дома','həʊm','I am at home.'],['work','работа','wɜːk','He is at work.'],['teacher','учитель','ˈtiːtʃə','She is a teacher.']],
[['Отрицание и вопрос','Отрицание: not после am, is, are.\nI am not tired.\n\nВопрос: am, is, are встают в начало.\nYou are at home. → Are you at home?\n\nat home — дома, at work — на работе.','I am not tired. Are you at home?']],
[['How are you?','Как дела?'],['I am fine, thank you','Я в порядке, спасибо'],['Are you at home?','Вы дома?'],['I am not at work','Я не на работе'],['Where are you?','Где вы?'],['Who is she?','Кто она?'],['She is not a teacher','Она не учитель']],
[['___ are you? — I am fine.','How',['How','Who','Where'],'How are you — как дела.'],['___ you at home?','Are',['Am','Is','Are'],'С you — are.'],['He is ___ here. (не)','not',['no','not','who'],'Внутри предложения «не» — это not.']],
[['How are you?','Как дела?','I am fine, thank you','Хорошо, спасибо','I am at name','She is a teacher'],['Where are you?','Где вы?','I am at home','Я дома','I am fine','Yes, I am']])
]};
})();
