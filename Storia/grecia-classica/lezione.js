'use strict';
const $=(id)=>document.getElementById(id);
const escapeHTML=(s)=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

function renderGlossary(search=''){
 let needle=search.trim().toLocaleLowerCase('it');
 let filtered=glossary.filter(([a,b])=>(a+' '+b).toLocaleLowerCase('it').includes(needle));
 $('glossary').innerHTML=filtered.map(([a,b])=>`<div><dt>${escapeHTML(a)}</dt><dd>${escapeHTML(b)}</dd></div>`).join('');
 $('gloss-empty').hidden=filtered.length!==0;
}
renderGlossary(); $('gloss-search').addEventListener('input',e=>renderGlossary(e.target.value));

const state={phase:'normal',questions:[],answers:{},orders:{},pos:0,original:null,retry:null};
function shuffle(arr){const a=[...arr];for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function begin(phase='normal'){
 if(phase==='normal'){state.phase='normal';state.questions=QUESTIONS.map((_,i)=>i);state.original=null;state.retry=null}
 else{state.phase='retry';state.questions=state.original.wrong;}
 state.answers={};state.orders={};state.pos=0;
 state.questions.forEach(i=>state.orders[i]=shuffle([0,1,2]));
 $('quiz-app').hidden=false;$('quiz-report').hidden=true;$('quiz-start').hidden=true;
 renderQuestion(); $('quiz-app').scrollIntoView({behavior:'smooth',block:'start'});
}
function renderQuestion(){
 const index=state.questions[state.pos],q=QUESTIONS[index];
 $('quiz-step').textContent=`Domanda ${state.pos+1} di ${state.questions.length}`;
 const done=Object.keys(state.answers).length;
 $('quiz-counter').textContent=`${done} risposte date`;
 $('quiz-bar').style.width=`${Math.round((state.pos+1)/state.questions.length*100)}%`;
 $('question-container').innerHTML=`<div class="question-card"><span class="question-type">${q.type==='K'?'Conoscenze':'Comprensione'} · ${escapeHTML(q.topic)}</span><h3>${escapeHTML(q.text)}</h3><div class="choices" role="radiogroup" aria-label="Scegli una risposta">${state.orders[index].map((j,k)=>`<label><input type="radio" name="answer" value="${j}" ${state.answers[index]===j?'checked':''}><span><b>${String.fromCharCode(65+k)}.</b> ${escapeHTML(q.choices[j])}</span></label>`).join('')}</div></div>`;
 $('question-container').querySelectorAll('input').forEach(el=>el.addEventListener('change',()=>{state.answers[index]=Number(el.value);$('quiz-counter').textContent=`${Object.keys(state.answers).length} risposte date`;if(state.pos===state.questions.length-1){const pending=state.questions.filter(i=>state.answers[i]===undefined).length;$('quiz-submit').textContent=pending?`Consegna (${pending} non risposte)`:'Consegna la verifica';}}));
 $('quiz-back').disabled=state.pos===0;
 const last=state.pos===state.questions.length-1;
 $('quiz-next').hidden=last;$('quiz-submit').hidden=!last;
 const pending=state.questions.filter(i=>state.answers[i]===undefined).length;
 $('quiz-submit').textContent=pending?`Consegna (${pending} non risposte)`:'Consegna la verifica';
}
function assess(indices,answers){
 const wrong=indices.filter(i=>answers[i]!==QUESTIONS[i].correct);
 const correct=indices.length-wrong.length;
 return {wrong,correct,total:indices.length,percent:Math.round(correct/indices.length*100)};
}
function judgement(score){
 if(score>=9)return['Ottimo','Sai ricostruire gli eventi e spiegare i rapporti fra luoghi, scelte e conseguenze.'];
 if(score>=8)return['Molto buono','Hai una conoscenza solida; ripassa soltanto alcuni dettagli.'];
 if(score>=7)return['Buono','Hai capito le idee centrali; consolida i punti segnalati.'];
 if(score>=6)return['Sufficiente','Possiedi le conoscenze essenziali, ma alcune relazioni vanno chiarite.'];
 if(score>=4)return['Parziale','Occorre ripassare con attenzione le differenze e le cause.'];
 return['Da recuperare','Rileggi i saperi irrinunciabili e affronta i piccoli recuperi proposti.'];
}
function finish(){
 const result=assess(state.questions,state.answers);
 if(state.phase==='normal'){state.original={...result,answers:{...state.answers}};state.retry=null;}
 else{state.retry=result;}
 $('quiz-app').hidden=true;renderReport();$('quiz-report').hidden=false;
 $('quiz-report').scrollIntoView({behavior:'smooth',block:'start'});
}
function renderReport(){
 const r=state.original;
 const grade=Math.max(1,Math.round(10*r.correct/r.total*10)/10);
 const [label,comment]=judgement(grade);
 const nametext=$('student-name').value.trim()||'Studente (anonimo)';
 let known=QUESTIONS.map((q,i)=>({q,i})).filter(x=>x.q.type==='K').map(x=>x.i);
 let understood=QUESTIONS.map((q,i)=>({q,i})).filter(x=>x.q.type==='C').map(x=>x.i);
 let k=assess(known,r.answers),c=assess(understood,r.answers);
 let topics=[...new Set(r.wrong.map(i=>QUESTIONS[i].topic))];
 let recoveries=r.wrong.map(i=>{
  const q=QUESTIONS[i],user=r.answers[i];
  return `<article class="recovery-card"><h4>Domanda ${i+1} · ${escapeHTML(q.topic)}</h4><p><b>${escapeHTML(q.text)}</b></p><p>Risposta data: ${user===undefined?'<em>non data</em>':escapeHTML(q.choices[user])}</p><p class="answer">Risposta corretta: ${escapeHTML(q.choices[q.correct])}</p><p>${escapeHTML(q.why)}</p><div class="mini-lesson"><strong>Mini-lezione di recupero</strong><p>${escapeHTML(q.recover)}</p><a href="#${q.link}">Rileggi il paragrafo collegato ↑</a></div></article>`;
 }).join('');
 const retryHTML=state.retry?`<p class="judgement"><strong>Recupero formativo:</strong> ${state.retry.correct} risposte corrette su ${state.retry.total} errori riproposti. Il voto iniziale rimane invariato.</p>`:'';
 const report=$('quiz-report');
 report.innerHTML=`<div class="report-header"><h3>Il tuo report di apprendimento</h3><p>${escapeHTML(nametext)} · ${new Date().toLocaleDateString('it-IT')} · prima verifica ${r.correct}/${r.total}</p></div><div class="report-metrics"><div><b>${grade.toFixed(1).replace('.',',')}/10</b><span>Voto</span></div><div><b>${k.correct}/${k.total}</b><span>Conoscenze</span></div><div><b>${c.correct}/${c.total}</b><span>Comprensione</span></div></div><div class="judgement"><strong>Giudizio: ${label}.</strong> ${comment}${topics.length?`<p><b>Da recuperare:</b> ${topics.map(escapeHTML).join(', ')}.</p>`:'<p>Non risultano errori: padroneggi tutti i nuclei della lezione.</p>'}</div>${retryHTML}<h3>${r.wrong.length?'I tuoi recuperi personalizzati':'Tutte le risposte sono corrette!'}</h3>${r.wrong.length?`<p>Per ogni risposta errata trovi una spiegazione breve e il collegamento al punto della lezione.</p><div class="recovery-list">${recoveries}</div>`:'<p>Ritorna alle fonti e confronta la tua interpretazione con quella di un compagno.</p>'}<div class="report-actions"><button type="button" class="small-btn" id="export-report">Salva report (.txt)</button><button type="button" class="small-btn ghost" id="print-report">Stampa report / PDF</button>${r.wrong.length?'<button type="button" class="small-btn primary" id="retry-errors">Riprova soltanto gli errori</button>':''}<button type="button" class="small-btn ghost" id="restart-quiz">Rifai l’intero test</button></div><p class="report-note">Criterio trasparente: ogni risposta corretta vale un punto; il voto è ${r.correct}/${r.total} × 10 (minimo visualizzato 1), arrotondato a un decimale. Il recupero non modifica il voto della prima prova. I dati non vengono inviati online.</p>`;
 $('export-report').addEventListener('click',()=>downloadReport(nametext,grade,label,k,c,r));
 $('print-report').addEventListener('click',()=>{document.body.classList.add('only-report');const f=()=>document.body.classList.remove('only-report');window.addEventListener('afterprint',f,{once:true});window.print();setTimeout(f,2500)});
 $('restart-quiz').addEventListener('click',()=>begin('normal'));
 if(r.wrong.length)$('retry-errors').addEventListener('click',()=>begin('retry'));
}
function downloadReport(name,grade,label,k,c,r){
 const lines=[`${document.querySelector("h1").firstChild.textContent.toUpperCase()} — REPORT DI APPRENDIMENTO`,`Studente: ${name}`,`Data: ${new Date().toLocaleDateString('it-IT')}`,`Voto: ${grade.toFixed(1).replace('.',',')}/10 · ${label}`,`Conoscenze: ${k.correct}/${k.total} · Comprensione: ${c.correct}/${c.total}`,`Risposte corrette: ${r.correct}/${r.total}`,'','RISPOSTE DA RECUPERARE'];
 r.wrong.forEach(i=>{let q=QUESTIONS[i];lines.push('',`Domanda ${i+1}: ${q.text}`,`Risposta data: ${r.answers[i]===undefined?'[non data]':q.choices[r.answers[i]]}`,`Risposta corretta: ${q.choices[q.correct]}`,`Spiegazione: ${q.why}`,`Mini-lezione: ${q.recover}`)});
 if(!r.wrong.length)lines.push('Nessuna risposta errata.');
 if(state.retry)lines.push('',`Recupero formativo: ${state.retry.correct}/${state.retry.total} (non modifica il voto).`);
 lines.push('','Report prodotto localmente: non sono stati trasmessi dati a un server.');
 const blob=new Blob([lines.join('\n')],{type:'text/plain;charset=utf-8'});
 const u=URL.createObjectURL(blob);const a=document.createElement('a');a.href=u;a.download=`report-${document.body.dataset.slug}-${new Date().toISOString().slice(0,10)}.txt`;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),1000);
}
$('start-quiz').addEventListener('click',()=>begin('normal'));
$('quiz-back').addEventListener('click',()=>{if(state.pos>0){state.pos--;renderQuestion()}});
$('quiz-next').addEventListener('click',()=>{if(state.pos<state.questions.length-1){state.pos++;renderQuestion()}});
$('quiz-submit').addEventListener('click',()=>finish());
const checks=[...document.querySelectorAll('.essential-list input')];checks.forEach(x=>x.addEventListener('change',()=>{$('check-progress').textContent=`${checks.filter(c=>c.checked).length} di ${checks.length} punti ripassati.`}));
const observers=new IntersectionObserver(entries=>{entries.forEach(e=>{if(e.isIntersecting){document.querySelectorAll('.sidebar a').forEach(x=>x.classList.toggle('active',x.hash==='#'+e.target.id))}})},{rootMargin:'-15% 0px -70% 0px'});
document.querySelectorAll('.lesson-body > section[id]').forEach(s=>observers.observe(s));