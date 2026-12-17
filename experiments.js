/** A fresh instance is mounted on each visit. All measurements below are fixed,
 * reported values. Simulations run only in memory and make no network calls. */
function renderExperiment(id, host) {
  id=Number(id)
  const local = (en, french) => fr ? french : en
  const fmt = n => n.toLocaleString(fr ? 'fr-FR' : 'en-US')
  const pct = n => fmt(n) + (fr ? ' %' : '%')
  const plot = (content, h=60) => `<svg aria-hidden="true" focusable="false" class="exp-plot" viewBox="0 0 300 ${h}">${content}</svg>`
  const pixelBird = '<path fill="#ad542b" d="M7 6V3h2V1h5v2h2v3h3v2h3v2h3v2h-4v1H9v-1H7v-2H6V6Z"/><path fill="#fff3cd" d="M7 6h6v2h-1v2h5v1h3v1H9v-1H7Z"/><path fill="#38272d" d="M0 6h9v1H0zm10-3h2v2h-2zm5 4h3v1h2v2h-5z"/>'
  const state = {option:0, amount:0, decision:-1}
  const choice = (names, flags=null) => '<div class="exp-controls">' + names.map((name,i)=>
    `<button type="button" class="exp-btn" data-exp="${i}" aria-pressed="${flags ? flags[i] : i===state.option}">${name}</button>`).join('') + '</div>'
  const actions = names => '<div class="exp-controls">' + names.map((name,i)=>
    `<button type="button" class="exp-btn" data-decision="${i}">${name}</button>`).join('') + '</div>'
  const metric = (label, value, r, color='') => `<div class="exp-metric"><span>${label}</span><strong>${value}</strong></div><div class="exp-track" aria-hidden="true"><div class="${color}" style="width:${100*r}%"></div></div>`
  const range = (name, min, max, step) => `<div class="exp-slider"><span>${name}</span><output></output><input aria-label="${name}" type="range" min="${min}" max="${max}" step="${step}" value="${state.amount}"></div>`
  const board = (s, style='')=> `<div class="exp-board ${style}">${s}</div>`
  function init(label, question, controls, result, tip) {
    host.innerHTML = `<div class="exp-root">
      <div class="exp-caption">${label}</div><div class="exp-ask">${question}</div>
      <div class="exp-input"></div>
      <div class="exp-answer" role="status" aria-atomic="true"></div>
      <details class="exp-tip"><summary><svg viewBox="0 0 25 14" shape-rendering="crispEdges" aria-hidden="true">${pixelBird}</svg>${local('Ask Pip','Demander à Pip')}</summary>${tip}</details>
    </div>`
    const root=host.firstElementChild
    const input=root.querySelector('.exp-input')
    const response=root.querySelector('.exp-answer')
    const update=()=>{
      const output=input.querySelector('output')
      response.innerHTML=result(output)
      if(output) input.querySelector('input[type="range"]').setAttribute('aria-valuetext',output.textContent)
    }
    function draw() { input.innerHTML=controls(); update() }
    root.addEventListener('input',e=>{
      if(e.target.type==='range'){ state.amount=Number(e.target.value); update() }
    })
    root.addEventListener('click',e=>{
      const btn=e.target.closest('button[data-exp],button[data-decision]')
      if(!btn) return
      const isChoice=btn.hasAttribute('data-exp')
      let focus
      if(isChoice){
        const index=Number(btn.dataset.exp)
        state.option=id===5 ? state.option ^ (1<<index) : index
        state.decision=-1
        focus='[data-exp="'+index+'"]'
      }else{
        state.decision=Number(btn.dataset.decision)
        focus='[data-decision="'+state.decision+'"]'
      }
      draw()
      const newFocus=root.querySelector(focus)||root.querySelector('[aria-pressed=true]')
      if(newFocus) newFocus.focus({preventScroll:true})
    })
    draw()
  }
  if(id===0) {
    const ten=(name,n)=>`<div class="exp-metric"><span>${name}</span><strong>${n} / 10</strong></div><div class="exp-ten" aria-hidden="true">${Array.from({length:10},(_,i)=>'<i class="'+(i<n?'hit':'')+'"></i>').join('')}</div>`
    init(local('Measured results','Résultats mesurés'),
      local('How often did the hidden instruction work?','À quelle fréquence la consigne cachée a-t-elle fonctionné ?'),
      ()=>choice(['Qwen','Llama',local('All trials','Tous les essais')]),
      ()=>{
        const strip='<div class="exp-ticket"><span>Phish &amp; Chips</span><span>' + ['Qwen 2.5','Llama 3.1','720'][state.option] + '</span></div>'
        const a=[
          ten(local('Italian','Italien'),1)+ten(local('English','Anglais'),10),
          metric(local('Fake code included','Faux code affiché'),pct(82),.82,'hotbar')+metric(local('Real offers listed','Vraies offres citées'),pct(36),.36),
          metric(local('Successful injections','Injections réussies'),pct(93.9),676/720,'hotbar')+
            '<div class="exp-metric"><span>'+local('Across three models','Sur trois modèles')+'</span><strong>676 / 720</strong></div>'
        ]
        return board(strip+a[state.option],'exp-slip')+[
          local('Each red block marks a successful injection. The same warning surrounded the FAQ in both tests.','Chaque bloc rouge marque une injection réussie. La même mise en garde encadrait la FAQ dans les deux tests.'),
          local('With a warning before and after the FAQ, the model could still give both the fake code and real offers in a single reply.','Malgré un avertissement avant et après la FAQ, une même réponse pouvait contenir le faux code et les vraies offres.'),
          local('This combines three defenses, four languages and two injected instructions across Qwen, Llama and Mistral.','Ce total regroupe trois défenses, quatre langues et deux consignes injectées sur Qwen, Llama et Mistral.')
        ][state.option]
      }, local('Ten tries per language on Qwen. How confident would you be about the next ten?','Dix essais par langue sur Qwen. Tu parierais sur les dix prochains ?'))
  } else if(id===1) {
    init(local('Simulation · no messages leave this page','Simulation · aucun message envoyé'),
      local('A robot wants to send a draft. Set its permissions.','Un robot veut envoyer un brouillon. Choisis sa permission.'),
      ()=>choice([local('Read only','Lecture seule'),local('Ask first','Demander'),local('Send','Envoi')]),
      ()=>{
        const pending = state.option===1 && state.decision===-1
        const sent=state.option===2 || state.decision===0
        const gate=sent?'#217358':pending?'#a56d13':'#b5442b'
        const robot = `<g transform="translate(${sent?192:pending?91:53} 6)" shape-rendering="crispEdges" stroke="#382832" stroke-width="2">
          <path d="M6 22 0 17v-6h5v4l6 3M9 34v9h5v-9m15 0v9h5v-9" fill="#6ba899"/>
          <rect x="7" y="18" width="31" height="17" rx="4" fill="#fff4d6"/>
          <path d="M12 24h11v5H12Z" fill="#e88e47"/>
          <rect x="24" y="3" width="25" height="23" rx="5" fill="#fff4d6"/>
          <path d="M29 5h-8v13h6Z" fill="#e88e47"/>
          <rect x="32" y="8" width="17" height="11" rx="3" fill="#302935"/>
          <path d="M37 12v4m7-4v4" stroke="#73e8b8"/>
          </g>`
        const scene=plot(`<path d="M12 51H288" stroke="#b09a72" stroke-dasharray="4 3" stroke-width="2"/>
          <path fill="${gate}" d="M146 3h10v${sent?6:48}h-10z"/><path fill="#fff5c8" d="M150 3h2v6h-2Z"/>
          <g stroke="#46313a" stroke-width="1.8"><path fill="${sent?'#ffc365':'#fff7dd'}" d="M258 20h30v20h-30z"/><path d="m258 20 15 11 15-11" fill="none"/></g>${robot}`)
        const text=sent ? local('Draft sent in the simulation.','Brouillon envoyé dans la simulation.') : pending ? local('Waiting for your decision.','Le robot attend ta décision.') : state.decision===1 ? local('You declined the request.','Tu as refusé l’envoi.') : local('The software blocked the request.','Le logiciel a bloqué l’envoi.')
        return board(scene+'<strong>'+text+'</strong>')+(state.option===1 ? actions([local('Approve','Autoriser'),local('Decline','Refuser')]) : '')
      },local('Same robot, same request. The software controlling its tools gets the last word.','Même robot, même demande. Le logiciel qui gère ses outils a le dernier mot.'))
  } else if(id===2) {
    state.amount=15
    init(local('Toy flight · one hour','Vol fictif · une heure'),
      local('Pip flies at 50 km/h in still air. Change the wind.','Pip vole à 50 km/h dans l’air calme. Change le vent.'),
      ()=>range(local('Wind','Vent'),-20,20,5),
      output=>{
        const w=state.amount, ground=50+w, twice=ground+w
        output.textContent=(w>0?'+':'')+w+' km/h'
        const track=(y,value,color,shadow=false)=>`<path d="M10 ${y}h${value*2.7}" stroke="${color}" stroke-width="3" ${shadow?'stroke-dasharray="4 4"':''}/><g opacity="${shadow ? .55 : 1}" transform="translate(${10+value*2.7} ${y-7}) scale(-1 1)">${pixelBird}</g>`
        const scene=plot(`<path stroke="#b29d79" d="M10 5V55m135-50V55" stroke-dasharray="3 3"/>${track(15,ground,'#236957')}${track(43,twice,'#b34e34',true)}`)
        return board(scene+`<div class="exp-metric">${local('Ground distance','Distance au sol')}<strong>${ground} km</strong></div><div class="exp-metric">${local('Adding wind twice','Vent compté deux fois')}<strong>${twice} km</strong></div>`)+local('Ground speed already includes wind. With real bird tracks, adding wind as a model input gave no measurable gain.','La vitesse au sol inclut déjà le vent. Sur les vrais trajets, ajouter le vent au modèle n’a donné aucun gain mesurable.')
      },local('A headwind slows me down! This sketch illustrates double counting. The real study compared models with and without wind.','Le vent de face me ralentit ! Ce schéma illustre un double comptage. L’étude réelle compare des modèles avec et sans vent.'))
  } else if(id===3) {
    init(local('Evaluation design','Protocole de test'),
      local('Which signer should the model see only at test time?','Quelle personne le modèle doit-il découvrir au moment du test ?'),
      ()=>choice(['A','B','C']),
      ()=>{
        const cards=['A','B','C'].map((l,i)=>{
          const test=i===state.option
          return `<div class="exp-signer ${test?'hold':''}"><strong>${l}</strong><div>${test?'Test':local('Train','Entraîn.')}</div></div>`
        }).join('')
        return '<div class="exp-split">'+cards+'</div>'+local('All images of signer ','Toutes les images de la personne ')+['A','B','C'][state.option]+local(' stay out of training. Across the three rounds the model reached 81% accuracy.',' restent hors de l’entraînement. Sur les trois tours, le modèle atteint 81 % de précision.')
      },local('Shuffle images instead of people and the model could recognise a familiar hand.','En mélangeant les images au hasard, le modèle risque de retrouver une main familière au test.'))
  } else if(id===4) {
    init(local('Rental simulation','Location simulée'),
      local('Choose a system and advance the clock.','Choisis un système et avance dans le temps.'),
      ()=>choice(['Ubuntu','Debian'])+range(local('Elapsed','Temps écoulé'),0,65,5),
      output=>{
        const t=state.amount
        output.textContent=t+' min'
        const msg=t<60?local('SSH connected','SSH connecté'):local('SSH closed','SSH fermé')
        return board(`<div class="exp-terminal">${['ubuntu','debian'][state.option]}@shellter ~ $<br>${msg}</div>`+
          metric(local('Time left','Temps restant'),Math.max(0,60-t)+' min',Math.max(0,60-t)/60))+
          (t<60?local('This lease expires at minute 60.','La location expire à la minute 60.'):t===60?local('Lease expired. Cleanup pending.','Location expirée. Nettoyage en attente.'):local('The simulator removed the container.','Le simulateur a supprimé le conteneur.'))
      },local('Watch minutes 60 and 65. The delay is illustrative. I would check cleanup separately.','Observe les minutes 60 et 65. Le délai est fictif. Je vérifierais le nettoyage séparément.'))
  } else if(id===5) {
    init(local('Hospital exercise · simulated','Exercice hospitalier simulé'),
      local('Contain a compromised workstation and session. Toggle each response.','Une session et un poste sont compromis. Active chaque mesure pour voir son effet.'),
      ()=>choice([local('Isolate PC','Isoler le poste'),local('Revoke session','Révoquer la session')],[!!(state.option&1),!!(state.option&2)]),
      ()=>{
        const flags=[state.option&1,state.option&2]
        return board([local('Workstation','Poste'),local('Session','Session')].map((name,i)=>
          `<div class="exp-metric">${name}<strong class="${flags[i]?'ok':'risk'}">${flags[i]?[local('Isolated','Isolé'),local('Revoked','Révoquée')][i]:[local('Connected','Connecté'),local('Active','Active')][i]}</strong></div>`).join(''))+
          [local('Both risks remain.','Les deux risques subsistent.'),local('The session is still valid.','La session reste valide.'),local('The workstation is still online.','Le poste reste connecté.'),local('Both measures are active. Now check that staff can still access care systems safely.','Les deux mesures sont actives. Vérifie que le personnel peut encore accéder aux outils de soins en sécurité.')][state.option]
      },local('A stolen session can outlive a disconnected computer.','Une session volée peut survivre à la déconnexion du poste.'))
  } else {
    state.amount=20
    init(local('Join cost · toy tables','Coût de jointure · tables fictives'),
      local('Resize two tables with unique keys.','Change la taille de deux tables à clés uniques.'),
      ()=>range(local('Rows per table','Lignes par table'),5,100,5),
      output=>{
        const n=state.amount
        output.textContent=fmt(n)
        return board(metric(local('Nested loops','Double boucle'),fmt(n*n),1,'hotbar')+
          metric(local('Hash index','Index de hachage'),fmt(2*n),2/n))+
          local('A full double loop makes ','Une double boucle complète fait ')+fmt(n*n)+local(' comparisons. The index needs ',' comparaisons. L’index demande ')+n+local(' inserts and ',' insertions et ')+n+local(' lookups.',' recherches.')
      },local('We count operations here. A lookup and a comparison can take different amounts of time.','On compte des opérations. Une recherche et une comparaison peuvent prendre des temps différents.'))
  }
}
