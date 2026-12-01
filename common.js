const RATES={USD:1,INR:84,EUR:.92,GBP:.79,CAD:1.37,AUD:1.52,JPY:150,CNY:7.2,KRW:1350,SGD:1.34,AED:3.6725,SAR:3.75,QAR:3.64,KWD:.307,BHD:.376,OMR:.385,CHF:.88,SEK:10.5,NOK:10.7,DKK:6.9,NZD:1.65,HKD:7.8,TWD:31.5,THB:35.5,MYR:4.5,IDR:15800,PHP:57,VND:25000,BRL:5,MXN:17.2,ARS:900,CLP:940,COP:3950,PEN:3.75,ZAR:18.5,NGN:1500,KES:129,EGP:49,TRY:33,PLN:4,CZK:23,HUF:360,ILS:3.7,PKR:278,BDT:118,LKR:300,NPR:134};
let cur='USD';
function toast(m){let t=document.getElementById('toast');if(!t){t=document.createElement('div');t.id='toast';document.body.appendChild(t)}t.textContent=m;t.classList.add('show');clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove('show'),2600)}
function fmt(usd){const v=usd*RATES[cur];try{return new Intl.NumberFormat('en-US',{style:'currency',currency:cur,maximumFractionDigits:v<100?2:0}).format(v)}catch(e){return cur+' '+v.toFixed(0)}}
function renderPrices(){document.querySelectorAll('[data-usd]').forEach(e=>e.textContent=fmt(+e.dataset.usd));const r=document.getElementById('rate');if(r)r.textContent='1 USD = '+RATES[cur].toLocaleString('en-US',{maximumFractionDigits:3})+' '+cur}
function setCur(c){cur=c;localStorage&&0;document.querySelectorAll('.cp').forEach(b=>b.classList.toggle('on',b.dataset.c===c));renderPrices();toast('Currency: '+c)}
function initCurrency(){
 fetch('https://open.er-api.com/v6/latest/USD').then(r=>r.json()).then(d=>{if(d&&d.rates)for(const k in RATES)if(d.rates[k])RATES[k]=d.rates[k];renderPrices()}).catch(()=>{});
 const root=document.getElementById('cur-root');
 const quick=[['USD','USD $'],['INR','INR ₹'],['EUR','EUR €'],['GBP','GBP £'],['CAD','CAD C$'],['AUD','AUD A$']];
 root.innerHTML=`<div class="flex flex-wrap items-center gap-2 px-3 py-2 text-sm"><span class="mono text-xs text-pink-300"><i class="fa-solid fa-coins"></i> CURRENCY</span>${quick.map(q=>`<button class="pill cp" data-c="${q[0]}">${q[1]}</button>`).join('')}<span id="rate" class="mono text-xs px-2 py-1 rounded bg-black/40 text-orange-300"></span><div class="relative ml-auto"><button id="ddb" class="pill">All 47 <i class="fa-solid fa-chevron-down"></i></button><div id="ddp" class="hidden absolute right-0 mt-2 w-60 glass p-2 z-50" style="background:#14111b"><input id="dds" placeholder="Search currency…" class="w-full bg-black/40 rounded px-2 py-2 text-sm mb-2 outline-none"><div id="ddl" class="max-h-60 overflow-y-auto"></div></div></div></div>`;
 const list=document.getElementById('ddl'),draw=q=>{list.innerHTML=Object.keys(RATES).filter(k=>k.toLowerCase().includes(q.toLowerCase())).map(k=>`<button class="cp block w-full text-left px-2 py-1 rounded hover:bg-white/10 text-sm" data-c="${k}">${k}</button>`).join('');bind()};
 const bind=()=>root.querySelectorAll('.cp').forEach(b=>b.onclick=()=>{setCur(b.dataset.c);document.getElementById('ddp').classList.add('hidden')});
 document.getElementById('ddb').onclick=()=>document.getElementById('ddp').classList.toggle('hidden');
 document.getElementById('dds').oninput=e=>draw(e.target.value);
 draw('');bind();setCur('USD');
}
function shareMission(){const u=new URL('index.html',location.href).href;(navigator.clipboard?navigator.clipboard.writeText(u):Promise.reject()).then(()=>toast('Mission link copied! Share it 🔥')).catch(()=>prompt('Copy link:',u))}
