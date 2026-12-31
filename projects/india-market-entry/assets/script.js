'use strict';
{
const $=i=>document.getElementById(i),all=(s,r=document)=>[...r.querySelectorAll(s)],root=document.documentElement;
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const inr=v=>Math.round(v).toLocaleString('en-US'),sg=v=>v<0?'−':'',cr=v=>`${sg(v)}₹${Math.abs(v).toFixed(1)} crore`,rs=v=>`${sg(v)}₹${inr(Math.abs(v))}`;
root.classList.add('js');

const last=new WeakMap();
const tween=(el,to,fmt,ms=600)=>{
  const from=last.get(el)?.v??to,run={v:from};last.set(el,run);
  if(calm||from===to){run.v=to;el.textContent=fmt(to);return}
  const t0=performance.now(),step=t=>{if(last.get(el)!==run)return;const k=Math.min(1,Math.max(0,(t-t0)/ms));run.v=k<1?from+(to-from)*(1-(1-k)**3):to;el.textContent=fmt(run.v);if(k<1)requestAnimationFrame(step)};
  requestAnimationFrame(step);
};
const press=(btns,i)=>btns.forEach((b,j)=>b.setAttribute('aria-pressed',i===j));
/* Orange part of each slider track */
const fill=e=>e.style.setProperty('--v',(e.value-e.min)/(e.max-e.min)*100+'%');
const onRange=(id,f)=>$(id).addEventListener('input',e=>{fill(e.target);f()});

/* 3 Market: 1,000 dots, one dot = 44,500 smokers */
const M=[
{n:'44.5 million',t:'Adult cigarette smokers (TAM)',v:44.5e6,k:'pub',x:'4.0%',c:'4.0% of 1,112.6 million adults.'},
{n:'6.7 million',t:'Premium brand buyers',v:6.675e6,k:'asm',x:'15%',c:'15% of smokers. They already pay more for a brand.'},
{n:'3.7 million',t:'Daily smokers',v:3.67e6,k:'pub',x:'55%',c:'55% of smokers smoke every day.'},
{n:'0.83 million',t:'10 or more a day',v:.826e6,k:'pub',x:'22.5%',c:'22.5% of daily smokers. They would use the most refills.'},
{n:'0.25 million',t:'In eight metros (SAM)',v:247841,k:'asm',x:'30%',c:'30% of the group, 247,841 in the model. This is the target segment.'},
{n:'5,077',t:'Active paying customers at Month 36',v:5077,k:'fc',x:'2.0%',c:'About 2.0% of the SAM, or a tenth of one dot. Assumes 1.5% buy each year at first and 65% stay for a year.'}];
const KD={pub:'Published data',asm:'Team assumption',fc:'Forecast'};
const TAM=1464e6*.76*.04,SAM0=TAM*.15*.55*.225*.3,mil=v=>`${(v/1e6).toFixed(v<1e6?2:1)} million`;let pr=15,mt=30;
$('rows').innerHTML=M.map(m=>`<li><button class="${m.k}"><span>${m.t}<em>${KD[m.k]}</em></span><u>${m.x}</u><b>${m.n}</b><small><q>${m.c}</q></small></button></li>`).join('');
const cv=$('dots'),cx=cv.getContext('2d'),N=1000,al=new Float32Array(N).fill(1),rb=all('#rows button');let zoom=0,at=0,raf=0,auto=0;
const draw=()=>{
  const w=cv.clientWidth,h=cv.clientHeight,d=Math.min(2,devicePixelRatio||1);if(!w||!h)return;
  if(cv.width!==Math.round(w*d)||cv.height!==Math.round(h*d)){cv.width=Math.round(w*d);cv.height=Math.round(h*d)}
  cx.setTransform(d,0,0,d,0,0);cx.clearRect(0,0,w,h);
  const rows=Math.max(1,Math.round(Math.sqrt(N*h/w))),cols=Math.ceil(N/rows),g=Math.min(w/cols,h/rows),r=g*.33;
  for(let i=0;i<N;i++){const a=al[i],x=(Math.floor(i/rows)+.5)*g,y=(i%rows+.5)*g;cx.fillStyle='#EAE5E0';cx.beginPath();cx.arc(x,y,r,0,7);cx.fill();if(a>.02){cx.globalAlpha=a;cx.fillStyle='#D95F24';cx.beginPath();cx.arc(x,y,r,0,7);cx.fill();cx.globalAlpha=1}}
  if(zoom>.01){const R=Math.min(cols*g,rows*g)*.31*zoom,x=cols*g/2,y=rows*g/2;cx.fillStyle='#fff';cx.beginPath();cx.arc(x,y,R*1.14,0,7);cx.fill();cx.fillStyle='#FFF4EC';cx.strokeStyle='#E98550';cx.lineWidth=1.5;cx.beginPath();cx.arc(x,y,R,0,7);cx.fill();cx.stroke();
    cx.fillStyle='#D95F24';cx.beginPath();cx.moveTo(x,y);cx.arc(x,y,R,-Math.PI/2,-Math.PI/2+Math.PI*2*M[5].v/44500);cx.fill();
    if(zoom>.95){cx.fillStyle='#252525';cx.textAlign='center';cx.font="600 15px 'Albert Sans',Arial";cx.fillText('One dot, enlarged',x,y+R*.4);cx.font="400 15px 'Albert Sans',Arial";cx.fillText('44,500 people',x,y+R*.4+21)}}
};
const move=()=>{raf=0;const keep=Math.round(M[at].v/44500);let busy=false;
  for(let i=0;i<N;i++){const t=at<5&&i<keep?1:0,q=t-al[i];if(Math.abs(q)>.01){al[i]+=calm?q:q*(.07+.09*((i*37%100)/100));busy=true}else al[i]=t}
  const q=(at===5?1:0)-zoom;if(Math.abs(q)>.004){zoom+=calm?q:q*.13;busy=true}else zoom=at===5?1:0;draw();if(busy)raf=requestAnimationFrame(move)};
const setStep=i=>{at=i;press(rb,i);if(!raf)raf=requestAnimationFrame(move)};
rb.forEach((b,i)=>b.addEventListener('click',()=>{clearInterval(auto);auto=-1;setStep(i)}));
/* Plays once down to the target segment, unless the reader takes over */
const playDots=()=>{if(auto)return;if(calm){auto=-1;setStep(4);return}auto=setInterval(()=>{setStep(at+1);if(at>=4){clearInterval(auto);auto=-1}},1050)};
setStep(0);new ResizeObserver(draw).observe(cv);

/* Same formula as the workbook: smokers x premium x daily x heavy x metros.
   Customers move in proportion, which is how the workbook behaves when these two inputs change. */
const rn=all('#rows b'),ru=all('#rows u'),rq=all('#rows q');rn.forEach((e,i)=>last.set(e,{v:M[i].v}));
const sam=()=>{
  pr=+$('a1').value;mt=+$('a2').value;const own=pr===15&&mt===30;
  M[1].v=TAM*pr/100;M[2].v=M[1].v*.55;M[3].v=M[2].v*.225;M[4].v=M[3].v*mt/100;M[5].v=5077.17*M[4].v/SAM0;
  [1,2,3,4].forEach(i=>tween(rn[i],M[i].v,mil,300));tween(rn[5],M[5].v,inr,300);
  ru[1].textContent=$('o1').textContent=pr+'%';ru[4].textContent=$('o2').textContent=mt+'%';
  rq[1].textContent=`${pr}% of smokers. They already pay more for a brand.`;
  rq[4].textContent=`${mt}% of the group, ${inr(M[4].v)} in the model. This is the target segment.`;
  rq[5].textContent=`About 2.0% of the SAM, or ${Math.round(M[5].v/445)}% of one dot. Assumes 1.5% buy each year at first and 65% stay for a year.`;
  const d=Math.round((M[4].v/SAM0-1)*100);tween($('sam'),M[4].v,inr,300);tween($('cuN'),M[5].v,inr,300);
  $('samNote').textContent=own?'people in the serviceable market':`people in the serviceable market, ${d<0?'−':'+'}${Math.abs(d)}% against the base case`;
  $('cuT').textContent=own?'forecast active paying customers at Month 36':'forecast active paying customers at Month 36. The rest of this page keeps the base case of 5,077.';
  $('aReset').hidden=own;if(!raf)raf=requestAnimationFrame(move)};
onRange('a1',sam);onRange('a2',sam);$('aReset').addEventListener('click',()=>{$('a1').value=15;$('a2').value=30;fill($('a1'));fill($('a2'));sam();$('a1').focus()});sam();

/* 4 Entry routes: scores 1 to 5 from the workbook. Order: low investment, control, then the other six criteria */
const RW=[.1,.15,.1,.1,.1,.1],RT=[{t:'Lean hybrid',d:'Small own team plus a distributor',s:[4,4,4,4,3,4,4,3]},{t:'Distributor-only',d:'A local partner buys and resells',s:[5,2,5,4,5,3,3,4]},{t:'Joint venture',d:'A company shared with a local partner',s:[3,3,2,4,2,3,4,3]},{t:'Licensing',d:'A local firm sells the brand for a royalty',s:[5,1,3,3,4,2,3,2]},{t:'Own subsidiary',d:'The client builds everything itself',s:[1,5,1,2,2,2,4,3]}];
$('rt').innerHTML=RT.map((r,i)=>`<li${i?'':' class="on"'}><span><b>${r.t}</b>${r.d}</span><em></em><i></i></li>`).join('');const re=all('#rt em'),ri=all('#rt i');
const routes=()=>{const c=+$('cw').value,v=RT.map(r=>r.s[0]*(.35-c/100)+r.s[1]*c/100+RW.reduce((a,w,k)=>a+w*r.s[k+2],0)),g=v[0]-v[1];
  v.forEach((x,i)=>{re[i].textContent=(Math.round(x*100+1e-6)/100).toFixed(2);ri[i].style.setProperty('--w',x/5*100+'%')});$('cwO').textContent=c+'%';$('cwR').hidden=c===20;
  $('cwT').textContent=c===20?'The hybrid leads by only 0.05, so the score did not settle it. Control of age checks and refill data did.':g<0?'Below about 18%, distributor-only moves ahead. The choice depends on how much control is worth to the client.':`The hybrid leads distributor-only by ${g.toFixed(2)}. The more control matters, the clearer the choice.`};
onRange('cw',routes);$('cwR').addEventListener('click',()=>{$('cw').value=20;fill($('cw'));routes();$('cw').focus()});routes();

/* 4 Entry model: Year 3 net profit from the workbook, primary model */
const E=[4.65797,3.46162],rt=all('#cmpr thead button');
const about=v=>`about ₹${v.toFixed(1)} crore`,gap=about(E[0]-E[1]);
const model=i=>{press(rt,i);$('cmpr').dataset.on=i;$('why').textContent=i?`Control costs ${gap} of projected Year 3 profit, leaving ${about(E[1])}. It is worth paying, because the client’s trouble began with underage use and the business depends on repeat purchases it must be able to see.`:`Distributor-only would earn ${gap} more in Year 3, or ${about(E[0])}. In return, the client would give up control of age checks and would not see who comes back for refills.`};
rt.forEach((b,i)=>b.addEventListener('click',()=>model(i)));model(1);

/* 5 Balance per customer after n refill packs */
$('packs').innerHTML='<div><i></i></div>'.repeat(13)+'<u></u><em></em>';const pc=all('#packs div'),zl=$('packs').querySelector('u'),be0=$('packs').querySelector('em');
const packs=()=>{const n=+$('pk').value,m=$('mk').checked,f=k=>(m?-4145.07:-1145.07)+682.373*k,hi=f(12)*1.01,lo=f(0)*1.01,H=hi-lo,z=hi/H*100;
  pc.forEach((c,k)=>{const b=c.firstChild,v=f(k),h=Math.abs(v)/H*100;b.className=v<0?'n':'';b.style.top=(v<0?z:z-h)+'%';b.style.height=h+'%';c.className=k>n?'off':''});zl.style.top=z+'%';
  const be=m?7:2;be0.style.left=be/13*100+'%';be0.style.bottom=100-z+f(be)/H*100+'%';be0.textContent=`Paid back at pack ${be}`;be0.style.height='';{const W=$('packs').clientWidth/13,k=Math.min(12,be+Math.ceil(be0.offsetWidth/W));be0.style.height=`calc(${(f(k)-f(be))/H*100}% + 30px)`}$('pkO').textContent=n;$('balN').classList.toggle('neg',f(n)<0);tween($('balN'),f(n),rs,350);$('balT').textContent=n===0?`after the starter bundle${m?' and marketing':''}`:n<be?`after ${n} pack${n>1?'s':''}, not yet paid back`:n===be?`paid back by pack ${be}`:`after ${n} packs, paid back at pack ${be}`};
onRange('pk',packs);$('mk').addEventListener('change',packs);packs();new ResizeObserver(packs).observe($('packs'));

/* 6 Primary model and optional growth case, rupees crore: y = net profit in Years 1 to 3, b = Year 3 break-even customers */
const S=[
{t:'Primary financial model',r:19.2789,e:6.42,p:32.8211,f:38,u:27.9876,c:5077,b:3620,y:[-14.3946,-7.2383,3.4616],x:'The forecast used for planning, at a provisional 18% GST.',n:'Break-even is the average number of active paying customers needed during Year 3. The forecast average is 4,529, which leaves about 20% of room.'},
{t:'Optional growth case',r:26.8922,e:10.1379,p:36.3944,f:40,u:28.7220,c:8451,y:[-14.3946,-8.1509,6.5129],x:'An untested target, not the forecast. It needs more outlets to bring 22.5% more buyers, and 0.5% of premium smokers of 5 to 9 a day to buy each year.',n:'Break-even customers are worked out for the primary model only.'}];
$('yrs').innerHTML=[1,2,3].map(y=>`<div><i></i><b></b><span>Year ${y}</span></div>`).join('');const yd=all('#yrs div');
const scen=i=>{const s=S[i];$('pmT').textContent=s.t;$('fn').textContent=s.n;$('f7').textContent=s.b?inr(s.b):'–';[['f1',s.r],['f2',s.e],['f0',s.y[2]],['f3',s.p],['f4',s.f],['f6',s.u]].forEach(a=>tween($(a[0]),a[1],cr));tween($('f5'),s.c,inr);$('ft').textContent=s.x;[['b1',s.r],['b2',s.e],['b0',s.y[2]]].forEach(a=>$(a[0]).style.width=a[1]/26.89*100+'%');
  yd.forEach((d,k)=>{const v=s.y[k],h=Math.abs(v)*3.9,b=d.children;b[0].style.cssText=`top:${v<0?32:32-h}%;height:${h}%;background:${v<0?'var(--ink)':'var(--o)'}`;b[1].style.top=v<0?`calc(${32+h}% + 6px)`:`calc(${32-h}% - 1.25em)`;tween(b[1],v,x=>sg(x)+Math.abs(x).toFixed(1))})};
$('gr').addEventListener('change',e=>scen(+e.target.checked));$('gr').checked=false;scen(0);

/* Stress test: Year 3 net profit from the primary model. Key = 60% stay, 10% fewer buyers, 10% less use */
const T={"000":3.4616,"001":1.7152,"010":1.8999,"011":.3281,"100":2.3871,"101":.7495,"110":.9328,"111":-.541};
const sx=all('[data-s]').sort((a,b)=>a.dataset.s-b.dataset.s);
const stress=()=>{const v=T[sx.map(b=>+b.checked).join('')],c=sx.filter(b=>b.checked).length,z=46.15,w=Math.abs(v)/6.5*100;$('stN').classList.toggle('neg',v<0);tween($('stN'),v,cr,450);
  $('stB').style.cssText=`width:${w}%;left:${v<0?z-w:z}%;background:${v<0?'var(--ink)':'var(--o)'}`;$('stT').textContent=!c?'Year 3 net profit in the primary model. No changes applied.':`Primary model with ${c} change${c>1?'s':''}. `+(v<0?'Year 3 makes a loss.':v<1?'Still profitable in Year 3, with almost no room left.':'Still profitable in Year 3.')};
sx.forEach(b=>b.addEventListener('change',stress));stress();

/* 7 Roadmap: active paying customers at each month end, base forecast. Pilot sales start in Month 4, commercial sales in Month 10 */
const C=[0,0,0,76,149,220,289,355,418,556,764,1042,1309,1567,1816,2057,2289,2512,2728,2936,3137,3331,3518,3698,3872,4040,4201,4332,4459,4580,4698,4811,4920,5001,5052,5077];
/* Net cash used by each month end, ₹ crore, from the workbook */
const U=[1.5444,2.5889,3.6333,9.7801,10.404,11.0057,11.586,12.1458,12.6856,20.3484,23.512,26.6717,28.6201,29.9877,31.2773,31.5752,31.8006,31.956,32.0439,32.0667,32.2156,32.3155,32.3498,32.321,32.8211,32.6622,32.4447,32.1407,31.7855,31.3863,30.9447,30.462,29.9397,29.3492,28.6952,27.9876];
const G=[{a:1,b:3,t:'Research',d:'Customer research, retailer and distributor interviews, and a written tax opinion.'},{a:4,b:9,t:'Two-metro pilot',d:'Paid sales in two metros test buying, refills, distribution and age checks. They follow the Month 3 decision. Commercial launch starts in Month 10, if the pilot succeeds.'},{a:10,b:12,t:'Launch',f:'Commercial launch',d:'Open all eight metros by Month 12.'},{a:13,b:24,t:'Consolidation',d:'Follow retention, check whether more outlets bring more buyers, and test prices.'},{a:25,b:36,t:'Profitability',d:'Target 5,077 active paying customers and ₹3.5 crore of Year 3 net profit in the primary model.'}];
$('stg').innerHTML=G.map(g=>`<button><span><q>Months </q>${g.a}–${g.b}</span><b>${g.t}</b></button>`).join('');$('bars').innerHTML=C.map(c=>`<i style="--h:${Math.max(.7,c/50.77)}%"></i>`).join('');
const gb=all('#stg button'),bi=all('#bars i'),gl=all('#gates li'),mon=$('mon');let timer=0;
const month=m=>{mon.value=m;fill(mon);mon.setAttribute('aria-valuetext','Month '+m);const s=G.findIndex(g=>m<=g.b);bi.forEach((b,i)=>b.classList.toggle('on',i<m));press(gb,s);gl.forEach(l=>l.classList.toggle('on',+l.firstElementChild.dataset.m===m));
  $('rM').textContent=m;tween($('rC'),C[m-1],inr,300);tween($('rF'),m<10?14:38,v=>`₹${Math.round(v)} crore`,400);tween($('rU'),U[m-1],cr,300);$('rK').style.width=U[m-1]/40*100+'%';$('rA').classList.toggle('on',m>9);$('rA').closest('.fund').classList.toggle('two',m>9);$('rS').textContent=G[s].f||G[s].t;$('rL').textContent=G[s].d};
const stop=()=>{clearInterval(timer);timer=0;$('play').textContent='Play'};
$('play').addEventListener('click',()=>{if(timer)return stop();if(+mon.value===36)month(1);$('play').textContent='Pause';timer=setInterval(()=>{const m=+mon.value+1;month(m);if(m>=36)stop()},240)});
mon.addEventListener('input',()=>{stop();month(+mon.value)});gb.forEach((b,i)=>b.addEventListener('click',()=>{stop();month(G[i].a)}));bi.forEach((b,i)=>b.addEventListener('click',()=>{stop();month(i+1)}));gl.forEach(l=>l.firstElementChild.addEventListener('click',e=>{stop();month(+e.currentTarget.dataset.m)}));month(4);

/* 8 Decision rules: scale at the plan level, stop below the break-even level */
const D=[{l:'Target smokers buying, a year',mn:.8,mx:2,s:.1,v:1.5,lo:1.2,hi:1.5,f:v=>v.toFixed(1)+'%'},{l:'Still buying after three months',mn:75,mx:98,s:1,v:87,lo:84,hi:90,f:v=>v+'%'},{l:'Cartridges used a day',mn:.36,mx:.8,s:.02,v:.6,lo:.48,hi:.6,f:v=>v.toFixed(2)}];
$('sims').innerHTML=D.map((d,i)=>{const p=x=>(x-d.mn)/(d.mx-d.mn);return `<label><span>${d.l}</span><output id="so${i}"></output><input type="range" id="si${i}" min="${d.mn}" max="${d.mx}" step="${d.s}" value="${d.v}"></label><div class="zn"><span style="flex:${p(d.lo)}">Stop</span><span style="flex:${p(d.hi)-p(d.lo)}">Retest</span><span style="flex:${1-p(d.hi)}">Scale, ${d.f(d.hi)}+</span></div>`}).join('');
const sim=()=>{const st=D.map((d,i)=>{const v=+$('si'+i).value;$('so'+i).textContent=d.f(v);return v<d.lo-1e-6?0:v<d.hi-1e-6?1:2});
  const [c,h,t]=!$('k1').checked?['no','Stop','No launch while age checks are failing, whatever the sales result.']:st.includes(0)?['no','Stop','One result is below the level where the primary model makes a Year 3 profit. The ₹24 crore is not released.']:!$('k2').checked?['','Wait','No commercial money is released until the GST classification is confirmed in writing.']:st.includes(1)?['','Retest','The result is in between. Run one more three-month test, then decide.']:['go2','Scale','Every result meets the plan. Release ₹24 crore and launch in eight metros.'];
  $('out').className='verdict '+c;$('out').firstElementChild.textContent=h;$('out').lastElementChild.textContent=t};
D.forEach((d,i)=>onRange('si'+i,sim));['k1','k2'].forEach(k=>$(k).addEventListener('change',sim));sim();all('input[type=range]').forEach(fill);

/* Navigation: appears after the cover */
const nav=$('nav'),mb=$('menu'),bar=$('bar'),menu=o=>{nav.classList.toggle('open',o);mb.setAttribute('aria-expanded',o);mb.textContent=o?'Close':'Menu'};
mb.addEventListener('click',()=>menu(!nav.classList.contains('open')));nav.addEventListener('click',e=>e.target.closest('a')&&menu(false));addEventListener('keydown',e=>e.key==='Escape'&&menu(false));
const secs=all('main>section'),links=all('nav a[href^="#"]');let cur=0,tick=false;
const go=d=>secs[cur+d]?.scrollIntoView({behavior:calm?'auto':'smooth'});$('prev').addEventListener('click',()=>go(-1));$('next').addEventListener('click',()=>go(1));
const spy=()=>{tick=false;cur=0;secs.forEach((s,i)=>{if(s.getBoundingClientRect().top<innerHeight*.42)cur=i});const show=secs[1].getBoundingClientRect().top<innerHeight*.42;bar.classList.toggle('show',show);bar.inert=!show;if(!show)menu(false);
  links.forEach(l=>{const on=l.hash==='#'+secs[cur].id;l.classList.toggle('on',on);on?l.setAttribute('aria-current','true'):l.removeAttribute('aria-current')});$('next').disabled=cur===secs.length-1};
addEventListener('scroll',()=>{if(!tick){tick=true;requestAnimationFrame(spy)}},{passive:true});addEventListener('resize',spy);spy();

const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;io.unobserve(e.target);e.target===cv?playDots():e.target.classList.add('on')}),{rootMargin:'0px 0px -12% 0px'});all('.rv').forEach(e=>io.observe(e));io.observe(cv);
document.fonts?.ready.then(()=>{draw();spy()});
}
