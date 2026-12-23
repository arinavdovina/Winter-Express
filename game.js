"use strict";
const $=s=>document.querySelector(s);
const ico=(name,size=22)=>'<svg aria-hidden="true" focusable="false" width="'+size+'" height="'+size+'" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.95" stroke-linecap="round" stroke-linejoin="round" fill="none">'+ICONS[name]+'</svg>';
const NAMES=['Kira','Misha','Sofia'], SKILLS=['Vocabulary','Grammar','Reading'], SIGNS=['BookOpen','PenLine','BookText'];
const SECRET="FIREWORKS", KEY='ft-midnight-express-v1', $main=$('#main'), $cast=$('#cast'), $modal=$('#modal');
const skill=i=>SKILLS[Math.floor(i/3)], code=(i,j)=>8*i+j;
const list=(n,fn)=>Array.from({length:n},(_,k)=>fn(k)).join('');
const safe=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const panelTitle=s=>'<h2 id="dialog-title">'+s+'</h2>';
const isReduced=()=>window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const blank=()=>({bellCase:1,current:0,begun:false,solved:Array(72).fill(''),mistakes:Array(72).fill(0),hints:Array(72).fill(false),audio:false,ru:false,motion:!isReduced()});
function normal(x) {
  return String(x).normalize('NFKC').toLowerCase().replace(/[‘’`´ʼ]/g,"'").replace(/[‑–—‐]/g,'-')
    .replace(/[“”"]/g,'').replace(/[.,!?…;]+$/g,'').trim().replace(/[.,!?…;]+$/g,'').replace(/,/g,' ')
    .replace(/\s+/g,' ').replace(/\s*'s\b/g,"'s").replace(/\s*:\s*/g,':').trim();
}
// Station 6. Each clue set has its own speaker and feedback.
function caseAnswer(raw){
 return normal(raw).replace(/cafe clock/g,'café clock')
   .replace(/\b19\.20$/,'19:20')
   .replace(/\b0?7[.:]20(?:\s*p\.?m\.?)?$/,'19:20')
   .replace(/\b(?:twenty past seven|seven twenty)(?: in the evening|\s*p\.?m\.?)?$/,'19:20');
}
function directionBoard(){
 return '<div class="rail-plan"><span>'+ico('TrainFront',19)+'Engine</span>'+
  list(6,k=>'<b class="'+(k===4?'origin':k===2?'destination':'')+'">'+(k+1)+'</b>')+'</div>';
}
function lockBoard(){
 return '<div class="dial">'+[['Star','Star'],['Moon','Moon'],['TreePine','Tree']].map(([icon,title])=>'<span>'+ico(icon,20)+title+'</span>').join('')+'</div>';
}
function evidence(c,j){
 const cards=c.cards.map(([ic,name,body],k)=>{
  const content=j===4&&k===0?directionBoard():j===7&&k===0?lockBoard():'<span>'+safe(body)+'</span>';
  return '<section class="evidence-card"><h3>'+ico(ic,16)+safe(name)+'</h3>'+content+'</section>';
 }).join('');
 return '<div class="evidence clue-'+j+'">'+cards+'</div>';
}
function caseAdvice(n,raw){
 const j=n-40,s=STOPS[5],v=n===42?caseAnswer(raw):normal(raw);
 const hit=[/\bkira\b/,/\bada\b/,/\b19:20\b/,/\bleo\b/,/\b(3|3rd|three|third)\b/,/\bmax\b/,/\bblue\b/,/\bmoon\b.*\btree\b.*\bstar\b/][j].test(v);
 if(j===2 && hit && !/(doesn't|does not|doesnt|don't|do not|isn't|not|never)/.test(v))return 'Время найдено. Выпиши все удары часов с 19:00 до 19:30. Есть ли среди них это время?';
 if(j===7 && hit)return 'Порядок значков верный. Напиши команду по образцу с Press и названиями всех трёх символов.';
 return hit?s.cases[j].fix:s.items[j][3];
}

function answers(n){return STOPS[n>>3].items[n%8][2].split('|')}
function accepts(n,raw){
  let v=n===42?caseAnswer(raw):normal(raw);
  if(!v) return false;
  if(n>=48) v=v.replace(/^(\d{1,2})[.](\d\d)$/,'$1:$2').replace(/^(\d{1,2}):(\d\d)\s*p\.?m\.?$/,(_,h,m)=>+h<=12&&+h>=1?(+h%12+12)+':'+m:'invalid');
  if(n===71 && /^(?:12(?::00)?\s*a\.?m\.?|12 midnight)$/.test(v))v='midnight';
  return answers(n).some(a=>normal(a)===v);
}
let storageOK=true;
function restore(){
  try{
    const s=JSON.parse(localStorage.getItem(KEY));
    if(s&&s.solved?.length===72 && s.hints?.length===72&&s.mistakes?.length===72&&Number.isInteger(s.current)&&s.current>=0&&s.current<72){
      // Preserve the other eight stations when loading earlier saves.
      if(s.bellCase!==1){
        s.solved.fill('',40,48); s.mistakes.fill(0,40,48); s.hints.fill(false,40,48);
        if(s.current>=40&&s.current<48)s.current=40;
        s.bellCase=1;
      }
      s.solved=s.solved.map((v,k)=>v&&accepts(k,v)?answers(k)[0]:'');return {...blank(),...s};
    }
  }catch(e){storageOK=false}
  return blank();
}
let state=restore(), idx=state.current, screen='home', ctx, stage=-1, speaker=-1, confetti=[], boom=0;
const count=(i)=>state.solved.slice(i*8,i*8+8).filter(Boolean).length;
const total=()=>state.solved.filter(Boolean).length;
const clear=(i)=>count(i)===8;
const lights=()=>STOPS.filter((s,i)=>clear(i)).length;
const clean=n=>!!state.solved[n]&&!state.mistakes[n]&&!state.hints[n];
const first=(i)=>state.solved.slice(i*8,i*8+8).filter((_,j)=>clean(i*8+j)).length;
function save(){try{localStorage.setItem(KEY,JSON.stringify(state))}catch(e){storageOK=false}}
function note(type){
  if(!state.audio)return;
  try{
    ctx=ctx||new (window.AudioContext||window.webkitAudioContext)();
    if(ctx.state==='suspended')ctx.resume();
    const tones={start:[392,523,659,784],yes:[659,988],no:[330,294],tap:[523],win:[523,659,784,1046],final:[523,659,784,1046,988,1175,1046,1568]};
    tones[type].forEach((frequency,i)=>{
      const t=ctx.currentTime+i*(type==='final'?.16:.105);
      const o=ctx.createOscillator(),g=ctx.createGain();
      o.type='sine';o.frequency.value=frequency;
      g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.06,t+.016);
      g.gain.exponentialRampToValueAtTime(.0001,t+(type==='no'?.21:.64));
      o.connect(g);g.connect(ctx.destination);o.start(t);o.stop(t+.7);
    });
  }catch(e){state.audio=false;header()}
}
const round=(action,icon,label)=>'<button type="button" class="round" data-do="'+action+'" aria-label="'+label+'" title="'+label+'">'+ico(icon)+'</button>';
const mainBtn=(action,label,icon="ArrowRight")=>'<button class="primary" type="button" data-do="'+action+'">'+label+ico(icon)+'</button>';
function header(){
 const playing=screen!=='home', full=!!document.fullscreenElement;
 $('#top').innerHTML=`
  <button class="brand" data-do="${playing?'home':'help'}" aria-label="${playing?'Home':'How to play'}">
    <span class="seal">${ico(playing?'House':'Snowflake',29)}</span><span>Spotlight 6<small>Modules 1–4</small></span>
  </button>
  <div class="tools">
    ${playing?'<button class="mapBtn" data-do="route" aria-label="Route map">'+ico('Map',19)+'<span>Route map</span></button>':''}
    ${screen==='quiz'?'<button class="round lang" data-do="language" aria-label="Switch instructions to '+(state.ru?'English':'Russian')+'" title="Язык инструкций">'+(state.ru?'EN':'RU')+'</button>':''}
    ${round('sound',state.audio?'Volume2':'VolumeX',state.audio?'Mute sounds':'Turn on sounds')}
    ${round('help','CircleHelp','How to play · Помощь')}
    ${document.fullscreenEnabled?round('full',full?'Minimize':'Maximize',full?'Exit full screen':'Full screen'):''}
  </div>`;
}
const heroes=['kira','misha','sofia'];
function cast(){
 const faces=[
 '<path fill="#ffc080" d="M309 214 Q323 196 342 202 Q356 206 358 228 L349 235 L318 226 Z M389 237 Q401 217 416 227 L419 247 L410 257 L390 246Z"/><path d="M312 214Q331 229 353 221 M393 237Q404 249 416 242"/>',
 '<path fill="#efac73" d="M730 301Q751 287 775 300L778 315Q748 330 731 312ZM816 302Q829 288 851 299L849 316L816 320Z"/><path d="M731 306Q751 316 774 304M818 307Q833 315 849 302"/>',
 '<path fill="#ffba7e" d="M1128 257Q1136 235 1154 239L1165 258 L1150 279L1138 270ZM1197 225Q1206 197 1231 205L1246 220L1231 240L1206 237Z"/><path d="M1132 257Q1149 265 1159 248M1201 224Q1221 235 1241 214"/>'
 ];
 $cast.innerHTML=heroes.map((nm,i)=>`<div class="actor ${nm}" aria-hidden="true"><div class="pose">
 <div class="idle"><img src="assets/friends.webp" alt=""><svg viewBox="0 0 1536 1024" class="blink" fill="none" stroke="#2c1712" stroke-width="5" stroke-linecap="round">${faces[i].replace('fill=','stroke="none" fill=')}</svg></div>
 <img class="joy" src="assets/cheer.webp" alt=""></div></div>`).join('')+'<i class="shine"></i>';
}
function react(who,yes=true){
 const actor=$cast.querySelectorAll('.actor')[who];
 if(!state.motion||!actor?.animate)return;
 actor.animate(yes?[{translate:'0 0'},{translate:'0 -4.3%',offset:.38},{translate:'0 .5%',offset:.8},{translate:'0 0'}]:
  [{translate:'0 0'},{translate:'-.6% 0'},{translate:'.6% 0'},{translate:'0 0'}],{duration:yes?510:310,easing:'ease-out'});
}
function go(name,inside=false,reading=false){
 if($modal.open)$modal.close();
 screen=name;
 document.body.className=name+(inside?' inside':'')+(reading?' reading':'')+(!state.motion?' still':'');
 header();
 $('#track').innerHTML='';
 if(name==='home'||name==='finish')stage=-1;
 window.scrollTo(0,0);
}
function home(){
 go('home');
 $main.innerHTML=`<section class="cover">
  <div class="eyebrow"><i></i>A New Year’s Quest<i></i></div>
  <h1><img class="logo" src="assets/title.webp" alt="Midnight Express"></h1>
  <p>Light up all nine stations<br>before the clock strikes midnight!</p>
  <button class="departure" data-do="start">${ico('Ticket',29)}<span>${total()===72?'See results':state.begun?'Continue':'Start quest'}</span>${ico("ArrowRight",27)}</button>
  <button class="summary" data-do="route">${ico('Route',18)}${state.begun?lights()+' / 9 stations':'9 stations'} <b>✦</b> ${state.begun?total()+' / 72':'72 challenges'}</button>
 </section>`;
}
function line(i){
 $('#track').innerHTML=`<button data-do="route" class="track-title">${ico('TrainFront',21)}<b>${lights()} / 9</b><span>stations</span></button>
 <div class="stops">${list(9,k=>`<button aria-label="Station ${k+1}, ${STOPS[k].title}, ${count(k)} of 8" title="${STOPS[k].title} · ${count(k)}/8" data-do="jump" data-to="${k}" class="${clear(k)?'lit ':''}${k===i?'here':''}"><span>${clear(k)?SECRET[k]:k+1}</span></button>`)}</div>
 <div class="numeral">${ico("TicketCheck",21)}${total()} / 72</div>`;
}
function nextOpen(from){
 for(let n=0;n<72;n++){let k=(from+n)%72;if(!state.solved[k])return k}
 return -1;
}
function jump(i){
 let k=state.solved.findIndex((v,n)=>!v&&(n>>3)===i);
 quiz(k<0?i*8:k);
}
function speech(who,txt){
 return `<aside class="talk s${who}"><b>${NAMES[who]}</b><span>${safe(txt)}</span></aside>`;
}
function quiz(n){
 const i=n>>3, j=n%8, task=STOPS[i], item=task.items[j], reading=!!task.text;
 const changed=stage!==i;
 idx=n;state.begun=true;stage=i;
 if(!state.solved[n])state.current=n;
 save();go('quiz',i>=3,reading);
 const scene=task.cases?.[j];
 speaker=scene?scene.who:task.voice;
 const guide=state.ru?(scene||task).ru:(scene||task).story;
 let passage=reading?`<article class="letter"><h3>${ico('FileText',21)}${task.doc}</h3>${task.text.map(p=>'<p>'+p+'</p>').join('')}</article>`:'';
 $main.innerHTML=`<section class="ticket${scene?' detective':''}${changed?' enter':''}">
  <div class="paperhead">
   <div class="kicker">${ico(SIGNS[Math.floor(i/3)],18)}${skill(i)} <em>•</em> Module${task.module.length>1?'s':''} ${task.module}</div>
   <span>STATION ${String(i+1).padStart(2,'0')} / 09</span>
  </div>
  <div class="paperbody">
   <div class="titleline"><h1>${task.title}</h1><span>${j+1} / 8</span></div>
   <div class="segments">${list(8,k=>`<button data-do="item" data-to="${k}" title="Question ${k+1}" aria-label="Question ${k+1}${state.solved[i*8+k]?', solved':''}" class="${state.solved[i*8+k]?'done ':''}${k===j?'now':''}"><i></i></button>`)}</div>
   <div class="rule">${state.ru?task.tip:task.rule}</div>
   <div class="workarea">${passage}
    <form id="question" novalidate autocomplete="off">
     ${scene?evidence(scene,j):''}
     <div class="clue">${safe(item[0])}</div>
     <h2 class="prompt">${scene?ico('PenLine',17):''}${safe(item[1]).replace('___','<span class="space" aria-label="blank"></span>')}</h2>
     <div class="write"><input id="ans" type="text" placeholder="${state.ru?'Ответ по-английски':'Type your answer…'}" aria-label="Your answer in English" spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off" maxlength="140" enterkeyhint="go"></div>
     <div class="msg" id="feedback" role="status" aria-live="polite"></div>
     <div class="actionrow"><button type="button" class="hint" data-do="hint">${ico('Lightbulb',20)}${state.ru?'Подсказка':'Hint'}</button>
     <button class="primary" id="check" type="submit">${state.ru?'Проверить':'Check'} ${ico('Check',21)}</button></div>
    </form>
   </div>
  </div>
 </section>${speech(speaker,guide)}`;
 line(i);
 $('#question').onsubmit=check;
 if(scene&&changed)react(speaker);
 if(state.solved[n])correct(false);
 else{
   if(state.hints[n])showHint();
   if(matchMedia('(pointer:fine)').matches)$('#ans').focus({preventScroll:true});
 }
}
function say(t,kind='hinted'){
 const box=$('#feedback');
 box.className='msg '+kind;
 box.innerHTML=ico(kind==='ok'?'CircleCheck':kind==='miss'?'CircleAlert':'Lightbulb',19)+'<span>'+safe(t)+'</span>';
}
function showHint(){
 if(state.solved[idx])return;
 state.hints[idx]=true;save();
 say(STOPS[idx>>3].items[idx%8][3]);
}
function check(e){
 e.preventDefault();if(state.solved[idx])return;
 const input=$('#ans'),raw=input.value.trim();
 if(!normal(raw)){say('Впиши ответ по-английски.','miss');input.focus();return}
 if(/[а-яё]/i.test(raw)){say('Проверь раскладку клавиатуры. Нужен английский алфавит.','miss');input.focus();return}
 if(accepts(idx,raw)){
   state.solved[idx]=answers(idx)[0];
   const n=nextOpen(idx+1);if(n>=0)state.current=n;
   save();correct(true);
 }else{
   state.mistakes[idx]++;save();note('no');
   const hint=idx>=40&&idx<48?caseAdvice(idx,raw):STOPS[idx>>3].items[idx%8][3];
   const close=answers(idx).some(a=>normal(a).replaceAll("'","")===normal(raw).replaceAll("'",""));
   const msg=close?'Проверь апостроф. Важно, где именно он стоит.':hint;
   say('Попробуй ещё. '+msg,'miss');
   input.setAttribute('aria-invalid','true');input.oninput=()=>input.removeAttribute('aria-invalid');
   input.focus({preventScroll:true});react(speaker,false);
 }
}
function correct(fresh){
 const input=$('#ans'),i=idx>>3;
 input.value=state.solved[idx];input.scrollLeft=0;input.readOnly=true;input.removeAttribute('aria-invalid');input.classList.add('success');
 $('#question').classList.add('solved');
 say(STOPS[i].items[idx%8][4],'ok');
 const last=clear(i)&&(fresh||idx%8===7);
 $('.actionrow').innerHTML='<b class="positive">'+ico('CheckCheck',20)+(fresh?(state.ru?'Верно!':'Correct!'):(state.ru?'Решено':'Solved'))+'</b>'+mainBtn(last?'win':'next',last?(state.ru?'Огонь станции':'Station light'):(state.ru?'Дальше':'Next'));
 $('.segments').children[idx%8].classList.add('done');
 line(i);
 if(fresh){
  note(idx===47?'win':'yes');react(speaker);burst(input);
  $('.actionrow .primary').focus({preventScroll:true});
 }
}
function progress(){
 const i=idx>>3;
 if(clear(i)&&idx%8<7)quiz(idx+1);
 else if(clear(i))won(i);
 else{let k=idx;do{k=i*8+(k+1)%8}while(state.solved[k]);quiz(k)}
}

function word(){
 return '<div class="secret" aria-label="Station letters">'+list(9,i=>'<b class="'+(clear(i)?'gold':'')+'">'+(clear(i)?SECRET[i]:'·')+'</b>')+'</div>';
}
function won(i){
 go('reward',i>=3);stage=i;
 $main.innerHTML=`<section class="result enter">
  <div class="eyebrow"><i></i>Station ${i+1} complete<i></i></div>
  <div class="coin">${SECRET[i]}</div>
  <h1>Light ${i+1} is on!</h1>
  <p>${STOPS[i].win}</p>
  ${word()}
  <div class="scoreline">8 / 8 solved <b>✦</b> ${first(i)} on your own</div>
  ${mainBtn('forward',total()===72?'See the finale':'Next station')}
 </section>`;
 line(i);note('win');boom=3;$('.result .primary').focus({preventScroll:true});
}
function finish(){
 go('finish');note('final');boom=7;
 $main.innerHTML=`<section class="result enter">
 <div class="eyebrow"><i></i>All 9 lights are on<i></i></div>
 <h1>Happy New Year!</h1>${word()}
 <p>The secret word lights up the sky.<br>You saved the Midnight Express!</p>
 <div class="scores"><b>72 / 72 solved</b><span>On your own</span>
 ${SKILLS.map((name,q)=>`<span>${ico(SIGNS[q],18)}${name}</span><b>${[0,1,2].reduce((v,j)=>v+first(3*q+j),0)} / 24</b>`).join('')}</div>
 <div class="results-buttons">${mainBtn('report','My results','ListChecks')}<button class="quiet" data-do="reset">${ico('RotateCcw',18)} Play again</button></div>
 </section>`;
 $('.result .primary').focus({preventScroll:true});
}
function modal(title,content,wide=false){
 $modal.className=wide?'wide':'';
 $modal.innerHTML='<div class="dialog-head">'+panelTitle(title)+round('close','X','Close')+'</div><div class="dialog-body">'+content+'</div>';
 if(!$modal.open)$modal.showModal();
 $modal.scrollTop=0;
}
function help(){
 modal('How to play',`<div class="guide" lang="ru">
 <p>Кира, Миша и София спешат на новогодний поезд. Зажги девять огней и собери секретное слово до полуночи по сюжету. Реального таймера нет.</p>
 <p><strong>Как ответить</strong> Введи слово, фразу или предложение по инструкции и нажми <b>Check</b> или Enter. Время пиши цифрами, например 21:05.</p>
 <p><strong>Если трудно</strong> Нажми <b>Hint</b> для подсказки. Кнопка RU переводит инструкции и реплики. Попыток сколько угодно.</p>
 <p><strong>Как пройти</strong> Каждая станция даёт букву за 8 верных ответов. Выбирай станции на карте, а вопросы по полоскам над заданием. <b>On your own</b> показывает ответы с первой попытки без подсказок.</p>
 <p class="muted">${storageOK?'Прогресс сохраняется на этом устройстве в текущем браузере.':'Браузер запретил сохранение. Прогресс доступен до перезагрузки страницы.'}</p>
 </div><div class="actions"><button data-do="motion" class="soft">${ico(state.motion?'Pause':'Play',17)}${state.motion?'Остановить анимацию':'Включить анимацию'}</button>
 ${state.begun?'<button class="soft" data-do="reset">'+ico('RotateCcw',17)+' Начать заново</button>':''}</div>`);
}
function route(){
 modal('Route map',`<div class="mapguide">Light up each station to reveal a letter. <b>${total()} / 72</b></div>${word()}
 <div class="stationlist">${list(9,i=>`<button class="stageBtn ${clear(i)?'complete':''}" data-do="jump" data-to="${i}">
 <span class="node">${clear(i)?ico('Check',17):i+1}</span><span><small>${skill(i)} · M${STOPS[i].module}</small><b>${STOPS[i].title}</b></span><span>${count(i)}/8</span></button>`)}</div>
 <div class="actions"><button class="soft" data-do="report">${ico('ListChecks',18)} My results</button>${total()===72?mainBtn('final','Finale'):mainBtn('start',state.begun?'Continue':'Start quest')}</div>`,true);
}
function report(){
 const retry=state.solved.map((v,n)=>v&&!clean(n)?n:-1).filter(n=>n>=0);
 modal('My results',`<p class="mapguide"><b>${total()} / 72 solved</b> ${state.solved.filter((_,n)=>clean(n)).length} on your own</p>
 <table><thead><tr><th>Station</th><th>Solved</th><th>On your own</th></tr></thead>
 <tbody>${list(9,i=>'<tr><td>'+(i+1)+'. '+STOPS[i].title+'</td><td>'+count(i)+'/8</td><td>'+first(i)+'/8</td></tr>')}</tbody></table>
 <p class="muted">On your own = correct on your first try, without a hint.</p>
 ${retry.length?'<h3>Review with your teacher</h3><div class="review">'+retry.map(n=>'<button class="soft" data-do="review" data-to="'+n+'">'+((n>>3)+1)+'.'+(n%8+1)+'</button>').join('')+'</div>':''}
 <div class="actions"><button class="soft" data-do="route">${ico('Map',18)} Route map</button>${mainBtn('close','Done','Check')}</div>`);
}
function reset(){
 modal('Начать заново?',`<p>Все ответы и огни этого прохождения будут сброшены. Сохранить их после сброса не получится.</p>
 <div class="actions"><button class="soft" data-do="close">Отмена</button>${mainBtn('erase','Начать заново','RotateCcw')}</div>`);
}
function start(){
 if(total()===72){finish();return}
 note('start');quiz(nextOpen(state.current));
}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-do]');
 if(!b)return;
 const n=Number(b.dataset.to);
 switch(b.dataset.do){
  case 'home':home();break;
  case 'start':start();break;
  case 'full':if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});else document.documentElement.requestFullscreen?.().catch(()=>{});break;
  case 'sound':state.audio=!state.audio;note('tap');save();header();break;
  case 'motion':state.motion=!state.motion;save();document.body.classList.toggle('still',!state.motion);help();break;
  case 'help':help();break;
  case 'language':{
    state.ru=!state.ru;save();header();
    const q=STOPS[stage];
    $('.rule').textContent=state.ru?q.tip:q.rule;
    const dialogLine=q.cases?.[idx%8]||q;
    $('.talk span').textContent=state.ru?dialogLine.ru:dialogLine.story;
    if(!state.solved[idx]){
     $('#ans').placeholder=state.ru?'Ответ по-английски':'Type your answer…';
     $('.hint').innerHTML=ico('Lightbulb',20)+(state.ru?'Подсказка':'Hint');
     $('#check').innerHTML=(state.ru?'Проверить':'Check')+ico('Check',21);
    }else correct(false);
    break;
  }
  case 'hint':showHint();break;
  case 'close':$modal.close();break;
  case 'jump':jump(n);break;
  case 'item':quiz(stage*8+n);break;
  case 'review':quiz(n);break;
  case 'route':route();break;
  case 'report':report();break;
  case 'next':progress();break;
  case 'win':if(clear(stage))won(stage);break;
  case 'forward':{const id=nextOpen((stage+1)*8);if(id<0)finish();else quiz(id);break}
  case 'final':if(total()===72)finish();break;
  case 'reset':reset();break;
  case 'erase':state={...blank(),audio:state.audio,ru:state.ru,motion:state.motion};save();home();break;
 }
});
$modal.addEventListener('click',e=>{if(e.target===$modal){
 const r=$modal.getBoundingClientRect();
 if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)$modal.close();
}});
document.addEventListener('fullscreenchange',header);
document.addEventListener('keydown',e=>{
 if(e.repeat&&e.key==='Enter'){e.preventDefault();return}
 if(e.key==='Escape'&&!$modal.open&&screen!=='home'&&!document.fullscreenElement)route();
 if(e.key==='Enter'&&!$modal.open&&document.activeElement===document.body){
  if(screen==='home')start();
  else if(screen==='quiz'&&state.solved[idx])$('.actionrow .primary')?.click();
  else if(screen==='reward')$('.result .primary')?.click();
 }
});
const sky=$('#sky'), paint=sky.getContext('2d');
let width=0,height=0,flakes=[],lastTick=0,elapsed=0,previousBurst=0;
function fit(){
 width=innerWidth;height=innerHeight;
 const dpi=Math.min(2,window.devicePixelRatio||1);
 sky.width=width*dpi;sky.height=height*dpi;paint.setTransform(dpi,0,0,dpi,0,0);
 flakes=Array.from({length:Math.min(190,Math.ceil(width*height/7500))},()=>{
 const z=.24+Math.random()*.9;
 return {x:Math.random()*width,y:Math.random()*height,z,phase:Math.random()*6.29};
 });
}
function sparks(x,y,n,force) {
 const colour=['#ffcf63','#fff4c0','#ef8671','#99edfa'][Math.floor(Math.random()*4)];
 for(let i=0;i<n;i++){
  const a=Math.PI*2*i/n+Math.random()*.16,sp=force*(.4+Math.random()*.64);
  confetti.push({x,y,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp-14,c:colour,life:1,d:.55+Math.random()*.58});
 }
}
function burst(el){
 const r=el.getBoundingClientRect();
 if(state.motion)sparks(r.right+5,r.top+10,22,99);
}
function animate(t){
 requestAnimationFrame(animate);
 if(t-lastTick<30)return;
 const dt=Math.min(.07,(t-lastTick)/1000);lastTick=t;
 paint.clearRect(0,0,width,height);
 if(!state.motion||document.hidden){confetti.length=0;return}
 elapsed+=dt;
 const inside=document.body.classList.contains('inside');
 if(!inside){
  for(const p of flakes){
   p.y+=dt*(16+40*p.z);p.x+=dt*(10+Math.sin(elapsed*.64+p.phase)*13)*p.z;
   if(p.y>height+5){p.y=-4;p.x=Math.random()*width}
   if(p.x>width+5)p.x=-5;
   paint.fillStyle='rgba(245,250,255,'+(.25+.23*p.z+.12*Math.sin(elapsed+p.phase))+')';
   paint.beginPath();paint.arc(p.x,p.y,p.z*1.65,0,6.284);paint.fill();
  }
 }
 if((screen==='finish'||screen==='reward')&&t-previousBurst>680&&(boom>0||screen==='finish')){
  sparks(width*(.47+Math.random()*.46),height*(.14+Math.random()*.28),54,Math.min(165,width*.23));boom--;previousBurst=t;
 }
 confetti=confetti.filter(p=>p.life>0);
 paint.lineWidth=2;paint.lineCap='round';
 for(const p of confetti){
   p.life-=dt*p.d;p.vy+=dt*94;p.vx*=.986;
   paint.globalAlpha=Math.max(p.life,0);paint.strokeStyle=p.c;paint.beginPath();paint.moveTo(p.x,p.y);
   p.x+=p.vx*dt;p.y+=p.vy*dt;paint.lineTo(p.x,p.y);paint.stroke();
 }
 paint.globalAlpha=1;
}
window.addEventListener('resize',fit);
cast();home();fit();requestAnimationFrame(animate);

