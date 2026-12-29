// Уроки и правила. Для новых тем заменяется только этот файл.
(()=>{
const choice=(q,a,opts,why,word,audio)=>({type:'choice',q,a,opts,why,word,audio});
const WORDS=[['hello','привет, здравствуйте','həˈləʊ','Hello, Anna!'],['goodbye','до свидания','ˌɡʊdˈbaɪ','Goodbye, Tom!'],['yes','да','jes','Yes, I am.'],['no','нет','nəʊ','No, thank you.'],['thank you','спасибо','ˈθæŋk juː','Thank you very much.'],['name','имя','neɪm','My name is Kate.'],['my','мой, моя','maɪ','This is my name.'],['your','ваш, твой','jɔː','What is your name?']];
const NUMS=[['zero','ˈzɪərəʊ','зироу'],['one','wʌn','уан'],['two','tuː','ту'],['three','θriː','фри, кончик языка между зубами'],['four','fɔː','фо'],['five','faɪv','файв'],['six','sɪks','сикс'],['seven','ˈsevən','сэвн'],['eight','eɪt','эйт'],['nine','naɪn','найн'],['ten','ten','тэн']];
const RULES=[['sh','ш','ʃ','ship','shop'],['ch','ч','tʃ','chair','chat'],['th','язык между зубами: глухой или звонкий звук','θ, ð','three','this'],['ph','ф','f','phone','photo'],['ck','к','k','black','clock'],['ee','долгое «и»','iː','see','green'],['oo','долгое «у» (в book и look короткое)','uː','food','moon'],['a + согласная + e','«эй», буква e на конце молчит','eɪ','name','cake'],['i + согласная + e','«ай», буква e на конце молчит','aɪ','five','nine']];
const BOOK=[
['Гласные в закрытом слоге','После гласной стоит согласная, слог «закрыт»: звук короткий.',[['a','э','cat'],['e','э','pen'],['i','краткое и','sit'],['o','о','hot'],['u','а','cup'],['y','и','gym']]],
['Гласные в открытом слоге','Слог кончается на гласную или на «немую e»: гласная звучит как в алфавите.',[['a','эй','name'],['e','и','he'],['i','ай','five'],['o','оу','home'],['u','ю','cute'],['y','ай','my']]],
['Согласные с особенностями','Остальные согласные похожи на русские.',[['c перед e, i, y','с','city'],['c в других случаях','к','cat'],['g перед e, i, y','часто дж (но get, give)','page'],['g в других случаях','г','go'],['h','лёгкий выдох','hat'],['j','дж','job'],['q (qu)','кв','queen'],['r','язык не касается нёба','red'],['w','губы трубочкой','we'],['v','как русское в','very'],['x','кс','box'],['y в начале','й','yes']]],
['Сочетания согласных','Две буквы дают один звук.',[['sh','ш','ship'],['ch','ч','chair'],['th','глухой, язык между зубами','three'],['th','звонкий, язык между зубами','this'],['ph','ф','phone'],['ck','к','black'],['ng','носовое н','sing'],['wh','у (как w)','what'],['kn','н, k молчит','know']]],
['Сочетания гласных','Обычные чтения, исключения бывают.',[['ee','долгое и','see'],['ea','долгое и','tea'],['oo','долгое у','food'],['oo','краткое у','book'],['ai / ay','эй','day'],['oa','оу','boat'],['ou','ау','house'],['ar','долгое а','car'],['or','долгое о','for'],['er','нейтральное ё','her']]]];
window.CONTENT={NUMS,RULES,BOOK,lessons:[{id:'hello',title:'Приветствие и имя',icon:'👋',color:'#e0527a',words:WORDS,steps:[
 {type:'info',title:'Как назвать своё имя',text:'My name is Anna. Меня зовут Анна.\nДословно: моё имя есть Анна.\n\nWhat is your name? Как вас зовут?\n\nВ английском предложении нужен глагол. Здесь это is (есть).',audio:'My name is Anna. What is your name?'},
 choice('Как поздороваться?','Hello',['Goodbye','Hello','Thank you'],'Hello говорят при встрече, goodbye при прощании.','hello'),
 choice('Что вы услышали?','Thank you',['Thank you','Goodbye','Your name'],'Thank you значит «спасибо».','thank you','Thank you'),
 choice('Выберите перевод: «нет»','no',['yes','my','no'],'No значит «нет», yes значит «да».','no'),
 {type:'build',q:'Соберите: «Меня зовут Анна»',a:'My name is Anna',why:'Порядок: чьё (my), что (name), is, само имя.'},
 choice('Что пропущено: What is ___ name? (ваше)','your',['my','your','yes'],'Your значит «ваш», my значит «мой».','your'),
 choice('Как по-английски «до свидания»?','Goodbye',['Hello','Goodbye','Name'],'Goodbye говорят при прощании.','goodbye'),
 {type:'speak',a:'Hello'},
 {type:'speak',a:'Thank you very much'},
 {type:'speak',a:'My name is Yana',skip:['yana']},
 choice('Послушайте. Что значит это слово?','имя',['имя','да','спасибо'],'Name значит «имя».','name','name')
]}]};
})();
