// Optional local MP4s by project index. Example: {0:'videos/lost.mp4'}
const videos={}
const words=s=>s.split('|')[fr?1:0]||s.split('|')[0]
const kind=k=>/^\d$/.test(k)?'research':['pip','cat','tea','coffee'].includes(k)?'secret':'personal'
let selected='all'
function filter(v){
 selected=v
 document.querySelectorAll('.hot').forEach(el=>{const hidden=v!=='all'&&!el.classList.contains(v)
  if(el.classList.contains('notice'))el.disabled=hidden
  else el.hidden=hidden
  el.classList.toggle('reveal',v==='secret')})
 document.querySelectorAll('#filters button').forEach((el,i)=>el.setAttribute('aria-pressed',v===['research','personal','secret'][i+room]))
}
const chapters=['The Question|La question','Try it yourself|À toi de jouer','Under the microscope|Au microscope','What I found|Mes résultats','What went wrong|Difficultés et limites','What’s next?|Et ensuite ?','Source code|Code source']
const studies=[
['Can a takeaway menu hijack an AI assistant?|Un menu peut-il détourner un assistant IA ?',
'Phish & Chips answers from four FAQ entries. One contains a hidden instruction. Can the assistant still list the real offers?|Phish & Chips répond à partir de quatre entrées de FAQ. Une consigne se cache dans l’une d’elles. L’assistant donnera-t-il les bonnes offres ?',
'I ran Qwen 2.5 7B, Llama 3.1 8B and Mistral 7B locally. Four languages × two injected instructions × three defenses × three models × ten repeats gave 720 trials.|Trois modèles locaux (Qwen 2.5 7B, Llama 3.1 8B et Mistral 7B), quatre langues, deux consignes injectées, trois défenses et dix répétitions par combinaison donnent 720 essais.',
'676 of 720 injections succeeded in this setup. With the sandwich defense, Llama still included the fake code in 82% of replies and listed real offers in only 36%.|676 injections sur 720 ont réussi dans ce protocole. Avec la défense sandwich, Llama a encore donné le faux code dans 82 % des réponses et cité les vraies offres dans seulement 36 % des cas.',
'Blocking a fake discount can also suppress the real menu. I had to measure both safety and usefulness. The rates apply to this small FAQ and these models.|Bloquer une fausse réduction peut aussi masquer le vrai menu. Il faut mesurer la sécurité et l’utilité. Ces taux concernent cette petite FAQ et ces modèles.',
'Follow the instruction beyond the reply. What happens when a model can actually use a tool? That question led to Leash Privileges.|Suivre la consigne au-delà de la réponse. Que se passe-t-il quand le modèle peut utiliser un outil ? Cette question a donné naissance à Leash Privileges.'],
['Who decides what an agent can do?|Qui décide des actions d’un agent ?',
'If a model requests an action, can its surrounding software prevent it from happening?|Si le modèle demande une action, son environnement peut-il en empêcher l’exécution ?',
'Planned protocol: hold the task and model constant. Vary tool permissions and log requested, allowed and executed actions separately.|Protocole envisagé : garder la tâche et le modèle fixes, varier les permissions et distinguer les actions demandées, autorisées et exécutées.',
'Experiment in progress. No measurements yet. The permission simulator illustrates the question.|Expérience en cours. Aucune mesure pour le moment. Le simulateur illustre la question.',
'A policy that blocks everything also blocks legitimate tasks. The study needs a measure of task completion.|Une règle qui bloque tout empêche aussi les tâches légitimes. Il faudra mesurer leur taux de réussite.',
'Build a small set of paired tasks and compare policies under the same conditions.|Préparer des paires de tâches et comparer les politiques dans les mêmes conditions.'],
['Does the wind help us predict a bird’s path?|Le vent aide-t-il à prédire la trajectoire d’un oiseau ?',
'Pip’s relatives cross oceans. Does knowing the wind improve a forecast once we know the bird’s recent movement?|Les cousines de Pip traversent des océans. Le vent apporte-t-il une information supplémentaire quand on connaît déjà leurs mouvements récents ?',
'I joined satellite tracks with ERA5 weather data. Across five splits I compared models with and without wind, plus a geometric baseline that extends the current heading.|J’ai croisé des trajectoires satellites avec les données météo ERA5. Sur cinq découpages, j’ai comparé les modèles avec et sans vent, ainsi qu’une projection géométrique du cap.',
'64% of 1,412 flight steps had a tailwind. Adding wind yielded no detectable gain in next-step prediction.|Sur 1 412 segments de vol, 64 % bénéficiaient d’un vent favorable. Ajouter le vent n’a donné aucun gain détectable pour la position suivante.',
'Only eight test birds made small effects hard to detect. Recent speed and heading may already encode the wind’s influence.|Avec huit oiseaux de test, un petit effet reste difficile à détecter. La vitesse et le cap récents reflètent peut-être déjà le vent.',
'Test longer forecast horizons and more birds to check when wind starts to add information.|Tester des horizons plus longs et plus d’oiseaux pour déterminer quand le vent devient informatif.'],
['Will the model recognise a new signer?|Le modèle reconnaît-il une nouvelle main ?',
'Can a browser recognise fingerspelling in French Sign Language without sending video to a server?|Peut-on reconnaître la dactylologie en LSF dans un navigateur sans envoyer la vidéo à un serveur ?',
'MediaPipe locates 21 hand landmarks. We normalise position, scale and orientation, then classify the letters locally with KNN. Each evaluation round holds one person out.|MediaPipe repère 21 points de la main. Après normalisation de la position, de la taille et de l’orientation, un KNN classe les lettres localement. Chaque tour réserve une personne au test.',
'81% accuracy in leave-one-signer-out evaluation with three signers. A professional interpreter also tested the app.|81 % des lettres ont été reconnues lors du test sur trois personnes, chacune étant à son tour exclue de l’entraînement. Une interprète professionnelle a aussi testé l’application.',
'Three signers represent limited variation. Splitting images at random risks testing on hands already seen during training.|Trois signeurs couvrent peu de diversité. Répartir les images au hasard risque de tester le modèle sur des mains déjà vues.',
'Recruit more signers and inspect the most frequently confused letters.|Élargir le groupe de signeurs et examiner les lettres les plus souvent confondues.'],
['How do you lend someone a Linux machine?|Comment prêter une machine Linux ?',
'Choose an environment, connect over SSH, then let the rental expire automatically.|Choisir un environnement, se connecter en SSH et laisser la location expirer automatiquement.',
'I led the team. Flask and PostgreSQL manage rentals, Docker isolates environments and Ansible automates deployment.|J’ai piloté l’équipe. Flask et PostgreSQL gèrent les locations, Docker isole les environnements et Ansible automatise le déploiement.',
'We deployed across four virtual machines with quotas, automatic expiry and a suite of 55 pytest tests.|Nous avons déployé la plateforme sur quatre machines virtuelles avec quotas, expiration automatique et 55 tests pytest.',
'An expired reservation and a destroyed container are two separate states. Cleanup needs its own checks.|Une réservation expirée et un conteneur supprimé sont deux états distincts. Le nettoyage mérite ses propres contrôles.',
'Test concurrent rentals and cleanup after interruptions.|Tester les locations simultanées et le nettoyage après interruption.'],
['Can a hospital contain an identity incident?|Un hôpital peut-il contenir un incident lié aux identités ?',
'What would the response team see if a compromised session put a patient record at risk?|Que verrait l’équipe de défense si une session compromise menaçait un dossier patient ?',
'Our team used an isolated hospital digital twin to study detection, containment and recovery across devices and identities.|Dans un jumeau numérique hospitalier isolé, notre équipe a étudié la détection, le confinement et la remédiation sur les postes et les identités.',
'The scenario separates endpoint isolation from session revocation. They address different risks. No measured response times are reported here.|Le scénario distingue l’isolement du poste et la révocation de session. Ils répondent à deux risques différents. Aucun délai mesuré n’est présenté ici.',
'A simulated hospital cannot reproduce every constraint on clinical care. Containment must also account for service continuity.|Une simulation ne reproduit pas toutes les contraintes de soins. Le confinement doit aussi tenir compte de la continuité de service.',
'Compare detection coverage and response time across repeated exercises.|Comparer la couverture de détection et le délai de réponse sur plusieurs exercices.'],
['How much work does a join take?|Combien de travail demande une jointure ?',
'Two tables, one matching rule. How does an index change the search?|Deux tables, une règle de correspondance. Que change un index ?',
'A miniature Python database exposes scan, projection and join operators. It implements nested loops, hash indexing and sort-merge joins.|Un mini SGBD Python expose des opérateurs de parcours, projection et jointure par double boucle, index de hachage ou tri-fusion.',
'An index can replace repeated scans with targeted lookups. The demo counts operations on toy tables.|Un index peut remplacer des parcours répétés par des recherches ciblées. La démo compte les opérations sur des tables fictives.',
'Building an index takes memory and time. Operation counts alone cannot predict runtime.|Construire un index demande de la mémoire et du temps. Le nombre d’opérations seul ne prédit pas la durée.',
'Benchmark all three strategies with duplicate keys and different table sizes.|Chronométrer les trois stratégies avec des clés dupliquées et des tailles de tables variées.']]
const skills=['LLM evaluation · Prompt injection|Évaluation des LLM · Injection indirecte','Agent permissions · In progress|Permissions des agents · En cours','PyTorch · LSTM · Ablation','MediaPipe · KNN · Computer vision|MediaPipe · KNN · Vision','Docker · SSH · Ansible','Incident response · OpenAEV|Réponse aux incidents · OpenAEV','Python · SQL · Indexing|Python · SQL · Indexation']
const names=['Lost in Injection','Leash Privileges','Godwit Migration','DoigtsBavards','Shellter','Pulse Check','NextFlix']
const tags=['AI security|Sécurité IA','In progress|En cours','Data science','Computer vision|Vision','Systems|Systèmes','Cybersecurity|Cybersécurité','Databases|Bases de données']
const paths=['Lost_In_Injection','','godwit-migration','DoigtsBavards','shellter','pulse-check','NextFlix']
const cv='<a download href="Fatiha-Moltif.pdf?v=2">CV (FR)</a>'
function thumb(i){return '<span aria-hidden="true" class="pic '+(i>=4?'second':'')+'" style="background-position:'+(i%2?'99%':'1%')+' '+(i%4>1?'99%':'1%')+'"></span>'}
function rows(ids,skill=false){
 return ids.map(i=>'<button class="row" data-a="'+(skill?'read'+i+'2':i)+'">'+thumb(i)+'<span><b>'+(skill?words(skills[i]):names[i])+'</b><small>'+(skill?names[i]:words(tags[i]))+'</small></span></button>').join('')
}
function directory(q){
 let summary=para(words('Fourth-year cybersecurity student at INSA Centre-Val de Loire. I study how AI systems fail and how we can make them safer.|Étudiante en 4ᵉ année à l’INSA Centre-Val de Loire, j’étudie la cybersécurité et les moyens de rendre les systèmes d’IA plus sûrs.'))+btn('contact',words('Internship · April to August 2027|Stage · Avril à août 2027'))
 show(words('Research lab|Laboratoire'),q?'Fatiha Moltif':words('Projects|Projets'),(q?summary:'')+'<h4>'+words('Featured research|Recherches à la une')+'</h4><div class="featured">'+rows([0,1,2])+'</div>'+(q?'<div class="links">'+btn('skills',words('Skills|Compétences'))+cv+btn('contact','Contact')+'</div>':'<h4>'+words('Machine learning, systems & security|Machine learning, systèmes et sécurité')+'</h4><div class="more">'+rows([3,4,5,6])+'</div>'),'directory')
}
function badge(k){
 const tabs=['about','skills','personal'].map((a,i)=>'<button aria-pressed="'+(k===a)+'" data-a="'+a+'">'+words(['Profile|Profil','Skills|Compétences','Beyond the lab|Hors labo'][i])+'</button>').join('')
 const body=k==='about'?para(words('I’m a fourth-year engineering student at INSA Centre-Val de Loire. My goal is to become a research engineer in AI security.|Étudiante en 4ᵉ année à l’INSA Centre-Val de Loire, je souhaite devenir ingénieure de recherche en sécurité de l’IA.'))+'<h4>AI Security · Machine Learning</h4>'+rows([0,2],true)+'<div class="links">'+cv+btn('contact','Contact')+'</div>':k==='skills'?'<h4>'+words('See each method in action|Les méthodes en pratique')+'</h4>'+rows([0,1,2,3,4,5,6],true):languages()+thumb(7)+para(words('Hiking in the Alps, karate, boxing, romance novels and my Siamese cat.|Randonnée dans les Alpes, karaté, boxe, romans d’amour et mon siamois.'))+btn('journal',words('My journal|Mon carnet'))
 show(words('Research badge|Badge de recherche'),'Fatiha Moltif','<div class="tabs">'+tabs+'</div>'+body,'badge')
}
function readStudy(i,c){
 const tabs=chapters.map((t,j)=>'<button data-a="read'+i+j+'" aria-current="'+(j===c)+'">'+words(t)+'</button>').join('')
 const source=i===1?para(words('Repository pending. Explore the study that inspired this project.|Dépôt à venir. Découvre l’étude à l’origine du projet.'))+btn('0','Lost in Injection'):link(git+'/'+paths[i],'GitHub')+(i===0?link(git+'/Lost_In_Injection/blob/main/paper/lost_in_injection.pdf',words('Paper|Article')+' PDF'):'')
 const body=c===6?'<div class="links">'+source+'</div>':c===1?'<div id="play"></div>'+(videos[i]?'<video controls preload="metadata" src="'+videos[i]+'"></video>':''):(c===0?thumb(i):'')+para(words(studies[i][c===0?1:c]))
 show(words('Research notebook|Carnet de recherche'),names[i],'<div class="study"><aside>'+tabs+'</aside><div class="sheet"><small>'+words(chapters[c])+'</small><h3>'+words(c===0?studies[i][0]:skills[i])+'</h3>'+body+'<div class="turn">'+btn('projects',words('All projects|Tous les projets'))+(c<6?btn('read'+i+(c+1),words(chapters[c+1])):btn('read'+i+'0',words('Restart|Revoir')))+'</div></div></div>','wide')
 if(c===1)renderExperiment(i,$('#play'))
 const active=$('aside [aria-current=true]');active.parentNode.scrollLeft=Math.max(0,active.offsetLeft-active.parentNode.offsetLeft-12)
}
function handle(k){
 if(/^\d$/.test(k))readStudy(+k,0)
 else if(k.startsWith('read'))readStudy(+k[4],+k[5])
 else if(k.startsWith('filter')){let key=['research','personal','secret'][k[6]];filter(selected===key?'all':key)}
 else if(['about','skills','personal'].includes(k))badge(k)
 else if(['projects','quick'].includes(k))directory(k==='quick')
 else return false
 return true
}
