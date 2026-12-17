// Let visitors use the lab with site storage disabled.
function readPreference(key) { try { return localStorage.getItem(key) } catch { return null } }
function savePreference(key,value) { try { localStorage.setItem(key,value) } catch {} }
const $=s=>document.querySelector(s), on=(s,f)=>$(s).onclick=f
const git='https://github.com/fatihamoltif',li='https://www.linkedin.com/in/fatiha-moltif-b19063287/'
let room=0,count=0,pets=0
let fr=readPreference('labLang')==='fr',timer,typing=false,full='',last='welcome',hint=false
const tr=(a,b)=>fr?b:a
const speech={
welcome:['Pick a gold diamond to open a project. I’m Pip, your lab guide!','Moi, c’est Pip ! Clique sur un losange doré pour explorer un projet.'],
desk:['Try the journal. I love the mountain trail!','Ouvre le carnet. J’adore le sentier de montagne !'],
tea:['Mint tea for Fati’s Moroccan roots. The best seat in the lab is right next to that teapot.','Un thé à la menthe pour les racines marocaines de Fati. Ma place préférée ? Juste à côté de la théière.'],
coffee:['A cappuccino for Fati’s Italian roots. I just like the little heart.','Un cappuccino pour les racines italiennes de Fati. Moi, j’aime le petit cœur.'],
hike:['Fati loves hiking. The view here is inspired by her summer trip to the Jallouvre in the French Alps.','Fati adore la randonnée. La vue rappelle sa sortie au Jallouvre dans les Alpes cet été.'],
books:['Fati loves romance novels. I’m still waiting for two birds to fall in love on migration.','Fati adore les romans d’amour. J’attends toujours une histoire entre deux oiseaux migrateurs.'],
sport:['Fati did boxing and earned an orange belt in karate. I’ve decided to return her fries.','Fati a fait de la boxe et obtenu sa ceinture orange de karaté. Je vais lui rendre ses frites.'],
walk:['I offered to fly Fati up the mountain. Apparently walking was the point.','J’ai proposé à Fati de la porter en vol jusqu’au sommet. Apparemment, le but était de marcher.'],
pats:['The cat gets more head pats than I do. I’ve been collecting data.','Le siamois reçoit plus de caresses que moi. J’ai des données pour le prouver.'],
red:['Red light on? Fati’s still working on Leash Privileges behind that door.','Le voyant rouge ? Fati travaille encore sur Leash Privileges derrière cette porte.'],
bird:['I’m a bar-tailed godwit. One of us flew over 13,000 km without landing. Try the globe!','Je suis une barge rousse. L’une de nous a volé plus de 13 000 km sans escale. Clique sur le globe !']}
const facts=['sport','walk','books','pats','red','bird']
function finish(){
 clearInterval(timer);typing=false;$('#line').textContent=full;$('#talk').classList.remove('typing')
}
function say(key){
 last=key;clearInterval(timer)
 full=key==='cat'?tr('Cat pats: ','Caresses : ')+pets+'. '+(pets%3?tr('Still asleep. Excellent work.','Le siamois dort toujours. Bien joué.'):tr('Remember who the assistant is.','Je te rappelle que c’est moi, l’assistant.')):tr(...speech[key])
 $('#spoken').textContent=full
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)return finish()
 let i=0;typing=true;$('#line').textContent='';$('#talk').classList.add('typing')
 timer=setInterval(()=>{ $('#line').textContent=full.slice(0,++i);if(i>=full.length)finish() },24)
}
const labels={desk:'Bureau',cat:'Siamois',contact:'WANTED',books:'Coin lecture',sport:'Boxe et karaté',hike:'Randonnée',tea:'Thé marocain',about:'Mon badge',journal:'Mon carnet'}
const dlg=$('dialog'),btn=(k,t)=>'<button data-a="'+k+'">'+t+'</button>',link=(url,t)=>'<a target="_blank" rel="noopener" href="'+url+'">'+t+'</a>'
const para=t=>'<p>'+t+'</p>'
function languages(){
return '<div class="langs"><small>'+tr('Languages I speak','Mes langues')+'</small>'+[
 ['🇮🇹','Italian','Italien','Native','Langue maternelle'],['🇫🇷','French','Français','Bilingual','Bilingue'],['🇬🇧','English','Anglais','C1 · TOEIC','C1 · TOEIC'],['🇲🇦','Arabic','Arabe','Fluent','Courant']].map(([flag,a,b,c,d])=>'<div>'+flag+' '+tr(a,b)+'<em>'+tr(c,d)+'</em></div>').join('')+'</div>'}
const spots=[
[['Lost in Injection',39,53,12,13,0],['Leash Privileges',57,47,7,13,1],['Godwit Migration',56,22,7,13,2],['DoigtsBavards',78,19,5.5,10,3],['Shellter',82,46,6,16,4],['Pulse Check',88,54,7,12,5],['NextFlix',53,60,7,10,6],
['Desk',60,63,14,13,'desk'],['Reading nook',71,29,11,9,'books'],['WANTED',65.85,48.09,9.96,11.8,'contact'],['Pip',74,63,5,7,'pip'],['Siamese cat',83,79,8,9,'cat'],['Mountain trail',34,81,10,10,'hike'],['Cappuccino',60,66,4,5,'coffee']],
[['FatiOS',0,0,35,49,'os',1],['Cappuccino',39,18,18,23,'coffee'],['Moroccan tea',62,3,36,37,'tea'],['My badge',2,55,26,43,'about',1],['My journal',29,46,54,46,'journal',1],['Pip',83,80,17,20,'pip']]]
const phone=matchMedia('(max-width:760px) and (orientation:portrait), (max-width:1024px) and (max-aspect-ratio:4/5)')
const coords=[[13,70,19,8],[39,67,10,6],[38,54,9,7],[66,51,10,7],[73,67,9,10],[82,70,11,6],[34,74,9,5],[49,77,13,6],[51,55,14,7],[51.08,67.3,13.89,6.25],[62,75,7,5],[75,84,12,6],[3,86,17,10],[43,77,6,6]]
phone.addEventListener('change',()=>scene(room,true))
let night=readPreference('labNight')==='true',audio,loop,playing=false,beat=0
function tone(n,d=.3,volume=.042){
 if(!audio||!playing)return
 const wave=audio.createOscillator(),gain=audio.createGain(),now=audio.currentTime
 wave.type='sine';wave.frequency.value=440*2**((n-69)/12);gain.gain.setValueAtTime(0,now)
 gain.gain.linearRampToValueAtTime(volume,now+.03);gain.gain.exponentialRampToValueAtTime(.0001,now+d)
 wave.connect(gain);gain.connect(audio.destination);wave.start();wave.stop(now+d+.1)
}
function music(){
 if(!audio)audio=new AudioContext()
 audio.resume();playing=!playing;clearInterval(loop)
 function play(){
 const a=[62,69,76,78,81,78,76,69,59,66,73,74,78,0,73,66,55,62,69,71,74,71,69,66,57,64,71,73,76,0,69,64]
 const n=a[beat%32];if(n)tone(n+(night?-5:0),1.85,.029)
 if(beat%8===0)tone(n-12+(night?-5:0),3,.042)
 beat++
 }
 if(playing){play();loop=setInterval(play,455)}else audio.suspend()
 controls()
}
function controls(){
 for(const [key,shape,label] of [['sound',playing?'sound':'mute',playing?tr('Mute music','Couper la musique'):tr('Play music','Activer la musique')],['night',night?'sun':'moon',night?tr('Daylight','Passer au jour'):tr('Moonlight','Passer à la nuit')],['toggle','menu','Menu']]){
 const el=$('#'+key);el.title=label;el.setAttribute('aria-label',label);el.innerHTML=icon(shape)
 }
 $('#sound').setAttribute('aria-pressed',playing)
 document.body.classList.toggle('moon',night)
}
function scene(i,keep=false){
 room=i;const src=i?'desk.webp':phone.matches?'phone.webp':'day.webp'
 const after=phone.matches?'midnight.webp':'night.webp'
 if($('#dark').getAttribute('src')!==after)$('#dark').src=after
 document.body.classList.toggle('desk',!!room)
 if($('#art').getAttribute('src')!==src)$('#art').src=src
 $('#art').alt=i?tr('Fatiha’s desk','Le bureau de Fatiha'):tr('Fatiha’s lab in the Alps','Le labo de Fatiha dans les Alpes')
 $('#objects').innerHTML=spots[i].map(([label,x,y,w,h,key],j)=>{
 if(!room&&phone.matches)[x,y,w,h]=coords[j]
 if(key==='contact')return '<button class="hot personal notice" aria-label="WANTED" data-a="contact" style="left:'+x+'%;top:'+y+'%;width:'+w+'%;height:'+h+'%">'+wantedSign+'</button>'
 let name=fr?(labels[key]||label):label
 return '<button class="hot '+kind(key)+'" aria-label="'+name+'" data-a="'+key+'" style="left:'+x+'%;top:'+y+'%;width:'+w+'%;height:'+h+'%"><span class="tip '+(x>77?'end':x<12?'start':'')+' '+(y<18?'below':'')+'">'+(Number.isInteger(key)?thumb(key):'')+name+'</span></button>'}).join('')
 $('#place').hidden=!i;$('#place').textContent=tr('Back to the lab','Retour au labo')
 $('#filters').innerHTML=(i?['My desk|Mon bureau','Secrets']:['Projects|Projets','About me|Moi','Secrets']).map((l,j)=>'<button aria-label="'+tr('Filter markers · ','Filtrer les repères · ')+words(l)+'" data-a="filter'+(j+i)+'"><i></i>'+words(l)+'</button>').join('')
 filter('all');say(keep?last:i?'desk':'welcome')
 if(!keep){
  const to=room?$('#place'):$('#home')
  to.focus({preventScroll:true})
  window.scrollTo(0,0)
 }
}
function show(sub,t,body,cls=''){
 dlg.className=cls;$('#card').innerHTML='<div class="paperhead"><small>'+sub+'</small><h2 id="modalName">'+t+'</h2></div>'+body
 if(!dlg.open)dlg.showModal();dlg.scrollTop=0;$('#close').focus({preventScroll:true})
}
function act(k){
 if(handle(k))return
 if(speech[k]&&k!=='desk')return say(k)
 switch(k){
 case 'desk':scene(1);break
 case 'cat':pets++;say('cat');heart();break
 case 'pip':say(facts[count++%facts.length]);break
 case 'contact':show('WANTED','Fatiha Moltif','<div class="poster" role="img" aria-label="Pip • Wanted"></div>'+para(words('I’m looking for a 16–21 week internship in AI security, machine learning or data science between 5 April and 27 August 2027.|Je cherche un stage de 16 à 21 semaines en sécurité de l’IA, machine learning ou data science entre le 5 avril et le 27 août 2027.'))+'<div class="links">'+link(li,'LinkedIn')+link(git,'GitHub')+cv+'</div>','contactCard');break
 case 'os':show('FatiOS',tr('My computer','Mon ordinateur'),para('Python · SQL · JavaScript · Linux · Docker')+'<div class="links">'+btn('projects',tr('Projects','Projets'))+link(git,'GitHub')+btn('skills',tr('Skills','Compétences'))+'</div>');break
 case 'journal':show(tr('Field notes','Carnet')+' · 1 / 2',tr('What makes me curious','Ce qui m’intrigue'),para(tr('After Lost in Injection, one question stuck with me. If an AI follows the wrong instruction, what can it actually do? That’s what I want to explore in Leash Privileges.','Après Lost in Injection, une question me trottait dans la tête. Si une IA suit la mauvaise consigne, que peut-elle vraiment faire ? C’est ce que je veux explorer dans Leash Privileges.'))+'<div class="links">'+btn('1',tr('Visit the experiment','Voir le projet'))+btn('page',tr('Next page','Page suivante'))+'</div>');break
 case 'page':show(tr('Field notes','Carnet')+' · 2 / 2',tr('Away from my keyboard','Loin du clavier'),thumb(7)+para(tr('A favourite summer memory is hiking in the Alps near the Jallouvre. I’ve also done karate and boxing. These days you might find me curled up with a romance novel.','Un de mes souvenirs préférés de cet été ? Ma randonnée au Jallouvre dans les Alpes. J’ai aussi fait du karaté et de la boxe. Aujourd’hui, tu me trouveras souvent plongée dans un roman d’amour.'))+btn('journal',tr('Previous page','Page précédente')));break
 }
}
function heart(){
 const h=document.createElement('span');h.className='heart';h.textContent='♥';$('#scene').append(h);setTimeout(()=>h.remove(),1500)
}
function menu(v){$('#menu').classList.toggle('expanded',v);$('#toggle').setAttribute('aria-expanded',v)}
document.onclick=e=>{
 const b=e.target.closest('[data-a]')
 if(!e.target.closest('#toggle'))menu(false)
 if(e.target.closest('button:not(#sound)'))tone(76,.15,.027)
 if(b)act(b.dataset.a)
 if(e.target===dlg)dlg.close()
}
on('#close',()=>dlg.close());dlg.onclose=()=>{if(!dlg.open)$('#card').replaceChildren()}
on('#talk',()=>typing?finish():act('pip'));on('#home',()=>scene(0));on('#place',()=>scene(0))
on('#toggle',()=>menu(!$('#menu').classList.contains('expanded')))
on('#night',()=>{night=!night;savePreference('labNight',night);controls()})
on('#sound',music)
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!dlg.open){if($('#menu').classList.contains('expanded'))menu(false);else if(room)scene(0);else filter('all')}})
function render(){
 document.documentElement.lang=fr?'fr':'en'
 $('#lang').lang=fr?'en':'fr';$('#lang').innerHTML=tr('🇫🇷 FR','🇬🇧 EN');$('#lang').title=tr('Passer en français','Switch to English')
 $('nav [data-a="about"]').textContent=tr('About me','À propos')
 $('nav [data-a="projects"]').textContent=tr('Projects','Projets')
 const portraitTitle=tr('Fatiha’s research badge','Badge de recherche de Fatiha')
 $('#avatar').setAttribute('aria-label',portraitTitle)
 $('#avatar').title=portraitTitle
 $('#availability').innerHTML=tr('<span class="long-date">Internship · April 2027</span><span class="short-date">Internship · Apr ’27</span>','Stage · Avril 2027')
 $('#availability').setAttribute('aria-label',tr('Internship · April 2027','Stage · Avril 2027'))
 $('nav [data-a="quick"]').textContent=tr('Overview','En bref')
 $('.gold').innerHTML=icon('folder')+tr('Explore projects','Mes projets')
 $('#close').setAttribute('aria-label',tr('Close','Fermer'))
 $('.over').textContent=tr('Inside','Bienvenue dans')
 document.title=tr('Inside Fatiha’s Research Lab','Le labo de Fatiha')
 title();controls();scene(room,true)
}
$('#avatar span').innerHTML=icon('plant');$('.portrait').innerHTML=icon('bird')
on('#lang',()=>{fr=!fr;savePreference('labLang',fr?'fr':'en');render()})
render()
