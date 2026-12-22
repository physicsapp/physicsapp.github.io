/* What every toy shares. The drawings themselves are in the chapter files next to this one.
   renderGame = the minigame page around the animation; runGame = plays it; partPopup = the "New part" popup;
   arrow and number helpers used by more than one toy. */
"use strict";

/* Each chapter's toy gets one part per bloomed section. A chapter without a toy yet just has its garden. */
const TOYS={}; /* filled in by the chapter files: TOYS.ferris and so on */
const toy=()=>TOYS[chx().toy]||null;
/* ---------- new toy part popup ---------- */
/* shows the toy with the newly earned parts dropping into place; the new parts are found by
   comparing the toy drawn before and after, so it works for every toy without per toy code */
function partPopup(T,idx,haveIn){
  const have=haveIn||bloomed(),before=have.map((h,i)=>h&&!idx.includes(i)),nHave=have.filter(Boolean).length,nAll=have.length,done=nHave===nAll;
  const names=idx.map(i=>T.parts[i]),list=names.length<3?names.join(" and "):names.slice(0,-1).join(", ")+", and "+names[names.length-1];
  const Thing=T.thing[0].toUpperCase()+T.thing.slice(1);
  const mk=h=>{const t=document.createElement("template");t.innerHTML=T.svg(h,"").trim();return t.content.firstElementChild;};
  const a=mk(have),b=mk(before),bs=new Set([...b.children].map(e=>e.outerHTML));
  let changed=0;[...a.children].forEach(e=>{if(bs.has(e.outerHTML))e.setAttribute("visibility","hidden");else changed++;});
  a.removeAttribute("role");a.setAttribute("aria-hidden","true");
  b.setAttribute("aria-label",`${Thing} with ${nHave} of ${nAll} parts`);
  const d=document.createElement("dialog");d.className="partpop";d.setAttribute("aria-labelledby","pp-h");
  d.innerHTML=`<p class="small muted" style="margin:0">${idx.length>1?"Sections":"Section"} ${idx.map(i=>SECS[i]).join(" and ")} bloomed</p>
    <div class="toyart">${changed?b.outerHTML+`<div class="newpart">${a.outerHTML}</div>`:T.svg(have,`${Thing} with ${nHave} of ${nAll} parts`)}</div>
    <h2 id="pp-h">${done?esc(T.ready):`${idx.length>1?"New parts":"New part"}: ${esc(list)}`}</h2>
    <p class="small muted" style="margin:0">${done?T.readyText:esc(T.count(nHave,nAll))}</p>
    <div class="pips" aria-hidden="true">${have.map((h,i)=>`<span class="${h?"on":""}${idx.includes(i)?" new":""}"></span>`).join("")}</div>
    ${done?`<a class="btn" href="${H(T.route)}" id="pp-go">${esc(T.go)}</a><button class="linkbtn" id="pp-x">Later</button>`
      :`<button class="btn" id="pp-x">Continue</button><button class="linkbtn" id="pp-g">See my garden</button>`}`;
  if(!changed&&d.querySelector(".toyart svg"))d.querySelector(".toyart svg").removeAttribute("aria-hidden");
  document.body.appendChild(d);
  d.addEventListener("close",()=>d.remove());
  d.querySelector("#pp-x").onclick=()=>d.close();
  const g=d.querySelector("#pp-g");if(g)g.onclick=()=>{d.close();const bk=document.getElementById("back");if(bk)bk.click();};
  const go=d.querySelector("#pp-go");if(go)go.onclick=()=>{SESS=null;d.close();};
  d.addEventListener("click",e=>{if(e.target!==d)return;const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close();});
  window.addEventListener("hashchange",()=>{if(d.open)d.close();},{once:true});
  if(d.showModal)d.showModal();else d.setAttribute("open","");
  (d.querySelector("#pp-go")||d.querySelector("#pp-x")).focus();
}
const pickOne=a=>a[Math.floor(Math.random()*a.length)];
function dedupe(cs){const seen=new Set();return shuffle(cs.filter(c=>{if(seen.has(c.t))return false;seen.add(c.t);return true;}));}
let LP={k:0,m:null,pick:null,state:"pick",raf:0};
/* Every toy's minigame works the same way: pick a mission, pick a prediction or a command, run it, see the result.
   Each toy gives a game object: title, names, make(k), sim(m) returning {tEnd,...}, draw(t,F,m), outcome(F,m), and button words. */
function renderGame(){
  const T=toy(),G=T.game;
  crumb.textContent=T.eyebrow;
  cancelAnimationFrame(LP.raf);
  if(LP.state==="flying"&&LP.m)recordFlight();
  const have=bloomed();
  if(!have.every(Boolean)){
    main.innerHTML=`<header class="stack"><div class="eyebrow">${T.eyebrow}</div><h1>${G.notReadyTitle}</h1></header>
    <section class="card rocketcard">${T.svg(have,`${T.thing[0].toUpperCase()+T.thing.slice(1)} parts collected`)}<div class="stack"><p>${G.notReady}</p><a class="btn" href="${H("review")}" style="width:max-content">Back to your garden</a></div></section>`;return;}
  const M=PROG.missions||{};
  if(!LP.m)LP.m=G.make(LP.k);
  const m=LP.m,flown=LP.state!=="pick";
  main.innerHTML=`
  <header class="stack"><div class="eyebrow">${T.eyebrow}</div><h1>${G.title}</h1>${G.intro?`<p class="muted">${G.intro}</p>`:""}</header>
  <div class="chips" role="group" aria-label="Missions">
    ${G.names.map((n,k)=>{const open=k===0||(M[k-1]&&M[k-1].flown);return `<button class="chip" data-k="${k}" aria-pressed="${LP.k===k}" ${open?"":"disabled"}>${k+1}. ${n}${M[k]&&M[k].star?" ★":""}</button>`;}).join("")}
  </div>
  <section class="card stack">
    <p class="qtext">${m.q}</p>
    <div class="opts">${m.choices.map((c,j)=>`<button class="opt${flown?(c.ok?" right":LP.pick===j?" wrong":""):(LP.pick===j?" chosen":"")}" data-j="${j}" ${flown?"disabled":""} aria-pressed="${LP.pick===j}">${esc(c.t)}</button>`).join("")}</div>
    ${LP.state==="pick"?`<button class="btn big" id="launch" ${LP.pick==null?"disabled":""}>${LP.pick==null?G.pickFirst:G.go}</button>`:""}
  </section>
  <div class="flightwrap paper"><canvas id="cv" aria-label="${G.cvLabel}" role="img"></canvas></div>
  <div id="lres" aria-live="polite">${LP.state==="done"?gameResult():""}</div>
  <a class="btn quiet" href="${H("review")}" style="width:max-content">Back to your garden</a>`;
  main.querySelectorAll("[data-k]").forEach(b=>b.onclick=()=>{LP={k:+b.dataset.k,m:null,pick:null,state:"pick",raf:0};renderGame();typeset(main);});
  main.querySelectorAll(".opt").forEach(b=>b.onclick=()=>{LP.pick=+b.dataset.j;renderGame();typeset(main);});
  const lb=document.getElementById("launch");if(lb)lb.onclick=()=>runGame();
  const nb=document.getElementById("again");if(nb)nb.onclick=()=>{LP={k:LP.k,m:null,pick:null,state:"pick",raf:0};renderGame();typeset(main);};
  const nx=document.getElementById("nextm");if(nx)nx.onclick=()=>{LP={k:LP.k+1,m:null,pick:null,state:"pick",raf:0};renderGame();typeset(main);};
  const F=G.sim(m);
  G.draw(LP.state==="done"?F.tEnd:0,F,m);
}
function recordFlight(){const m=LP.m;LP.state="done";const k=LP.k;PROG.missions=PROG.missions||{};const prev=PROG.missions[k]||{};PROG.missions[k]={flown:true,star:prev.star||!!m.choices[LP.pick].ok};saveProg();}
function gameResult(){
  const G=toy().game,m=LP.m,c=m.choices[LP.pick],F=G.sim(m);
  return `<div class="fb ${c.ok?"good":"bad"}"><b>${c.ok?G.right:"Not this time."} ${G.outcome(F,m)}</b>${c.ok?"":`<p>${esc(c.fb||"")}</p>`}<div class="eqbox">\\[${m.work}\\]</div>${m.after?`<p>${m.after}</p>`:""}</div>
  <div class="row" style="margin-top:10px"><button class="btn quiet" id="again">${G.again}</button>${LP.k<G.names.length-1?`<button class="btn" id="nextm">Next mission</button>`:""}</div>`;
}
function runGame(){
  const G=toy().game,m=LP.m,F=G.sim(m);LP.state="flying";
  main.querySelectorAll(".opt").forEach(b=>b.disabled=true);
  const lb=document.getElementById("launch");if(lb)lb.remove();
  const cvEl=document.getElementById("cv");if(cvEl&&cvEl.scrollIntoView)cvEl.scrollIntoView({block:"center",behavior:"smooth"});
  const done=()=>{if(LP.m!==m||LP.state!=="flying")return;recordFlight();if(!document.getElementById("cv"))return;renderGame();typeset(main);const lr=document.getElementById("lres");if(lr&&lr.scrollIntoView)lr.scrollIntoView({block:"nearest"});};
  if(matchMedia("(prefers-reduced-motion: reduce)").matches){done();return;}
  const real=(typeof G.ms==="function"?G.ms(m):G.ms)||3600,t0=performance.now();
  const step=now=>{const k=Math.min(1,(now-t0)/real);G.draw(k*F.tEnd,F,m);if(k<1)LP.raf=requestAnimationFrame(step);else setTimeout(done,500);};
  LP.raf=requestAnimationFrame(step);
}
const big=x=>Number(x.toPrecision(3)).toLocaleString("en-US"), bigT=x=>big(x).replace(/,/g,"{,}");
/* numbers for the bigger toys: 3 significant figures, commas in large values (plain text, then TeX) */
const ferR=x=>Number(x.toPrecision(3));
const ferN=x=>{const r=ferR(x);return Math.abs(r)>=1e4?Math.round(r).toLocaleString("en-US"):fmtNum(r);};
const ferTx=x=>ferN(x).replace(/,/g,"{,}").replace("−","-");
