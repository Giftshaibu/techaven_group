;(()=>{
const $=id=>document.getElementById(id),zar=n=>'R'+n.toLocaleString('en-US'),price=i=>catalog[i][2],title=i=>catalog[i][1],hint=i=>catalog[i][3]
const bases=[[0,'Promote one offer'],[1,'Introduce my business'],[2,'Get enquiries online'],[3,'Showcase several services'],[4,'Sell products online'],[31,'Redesign my website'],[13,'Build a business system'],[30,'Launch a subscription app']]
const groups=[
['Customers and sales',[[9,'Follow up on enquiries automatically'],[11,'Track customers and sales'],[23,'Generate quotations'],[24,'Connect WhatsApp workflows'],[10,'Answer questions with AI'],[27,'Give clients a private portal']]],
['Bookings and operations',[[35,'Connect my existing booking tool'],[26,'Build a booking calendar'],[12,'Manage stock'],[28,'Manage staff and leave'],[29,'Track deliveries'],[25,'See business reports']]],
['Marketing and support',[[7,'Run Google Search ads'],[8,'Run Facebook and Instagram ads'],[33,'Create a company profile'],[34,'Set up business email'],[38,'Set up a Google Business Profile'],[37,'Move my existing website'],[14,'Maintain my website monthly']]]]
for(const group of ['Strategy','Design','Optimisation','Optimization']){const opts=catalog.flatMap(([g,t],i)=>g===group?[[i,t]]:[]);if(opts.length)groups.push([group,opts])}
groups.push(['Site performance',[[36,title(36)]]])
const custom=['Mobile apps for iOS or Android','Multiple branches or warehouses','Connect to existing business software','Advanced permissions or sensitive data','Multiple languages or currencies','Import existing customer records','Custom payment gateway','More than 20 products','Something else to discuss']
let plan,base=2,extra=0,selected=new Set(),special=new Set(),rates=backup,summary='',total=0
const pick=$('projectBase')
catalog.forEach(([g,t,p],i)=>{if(![14,32].includes(i))pick.add(new Option((systemIds.includes(i)?'Business Systems':g)+' · '+t+' · '+zar(p),i))})
const query=new URLSearchParams(location.search).get('base')
if(query&&[...pick.options].some(o=>o.value===query))base=Number(query)
function changeBase(i){base=i;extra=0;selected.clear();render()}
pick.onchange=()=>changeBase(Number(pick.value))
const system=()=>systemIds.includes(base)
$('systemMode').onclick=()=>{if(!system())changeBase(11)}
$('generalMode').onclick=()=>{if(system())changeBase(2)}
const card=(i,t,on,radio=false)=>'<button type="button" data-id="'+i+'" aria-pressed="'+on+'" class="choice"><b>'+t+'</b><span>'+hint(i)+'</span><strong>'+(radio?'From ':'+ ')+zar(price(i))+(i===14?' / month':'')+'</strong></button>'
function render(){
pick.value=String(base);$('baseScope').textContent=hint(base)

$('systemMode').setAttribute('aria-pressed',system())
$('generalMode').setAttribute('aria-pressed',!system())
$('bases').innerHTML=(system()?systemIds.map(i=>[i,title(i)]):bases).map(([i,t])=>card(i,t,i===base,true)).join('')
$('extra').hidden=system()
$('qty').textContent=extra
$('features').innerHTML=(system()?groups.slice(0,2).concat([['Analysis and design',[44,48,52,54,74].map(i=>[i,title(i)])]]):groups).map(([h,items])=>'<h3>'+h+'</h3><div class="choices">'+items.filter(([i])=>i!==base&& !({15:[7],16:[9],17:[7,9],20:[7],21:[7,8],5:[7],6:[8],18:[25,9],26:[35],35:[26],39:[33,71],40:[7,8,9,33,71],41:[12],42:[25,27],76:[45],77:[33,52,71],78:[7,8,9,33,71],79:[12],80:[25,27]}[base]||[]).includes(i)&&!(base===4&&i===12)&&!(system()&&[14,35,37].includes(i))).map(([i,t])=>card(i,t,selected.has(i))).join('')+'</div>').join('')
$('bespoke').innerHTML=custom.map((t,i)=>'<button type="button" data-special="'+i+'" aria-pressed="'+special.has(i)+'">'+t+'</button>').join('')
let list=[base,...selected].filter(i=>i!==14),lines=[],saving=0
for(const [bundle,ids] of [[17,[3,7,9]],[16,[3,9]],[15,[2,7]],[20,[0,7]],[21,[7,8]]]){
if(ids.every(i=>list.includes(i))&&price(bundle)<ids.reduce((s,i)=>s+price(i),0)){
saving+=ids.reduce((s,i)=>s+price(i),0)-price(bundle);list=list.filter(i=>!ids.includes(i));lines.push([title(bundle)+' bundle',price(bundle)])}}
lines.push(...list.map(i=>[title(i),price(i)]))
if(extra)lines.push([extra+' extra page'+(extra===1?'':'s'),extra*price(32)])
total=lines.reduce((n,x)=>n+x[1],0)
const recurring=selected.has(14)?zar(price(14))+' / month':'None'
$('breakdown').innerHTML=lines.map(([t,p])=>'<div><span>'+t+'</span><b>'+zar(p)+'</b></div>').join('')+(saving?'<p>Bundle saving included · '+zar(saving)+'</p>':'')+'<div>Monthly care<b>'+recurring+'</b></div>'
$('estimate').textContent=zar(total)
$('mini').textContent='From '+zar(total)+(special.size?' + review':'')
$('review').textContent=special.size?'Separate quote needed for '+[...special].map(i=>custom[i]).join(', ')+'.':''
plan={items:lines.map(([desc,p])=>({desc,price:p*100,qty:1})),choices:[base,...selected].map(title),review:[...special].map(i=>custom[i]),monthly:selected.has(14)?price(14)*100:0};summary=['TECHAVEN · Custom project request',...lines.map(([t,p])=>t+' — '+zar(p)),'Estimated once-off cost from '+zar(total),'Monthly care: '+recurring,'Selected: '+[base,...selected].map(title).join(', '),$('review').textContent,'Please confirm the final scope and price.'].filter(Boolean).join('\n')
$('send').href='https://wa.me/27605490381?text='+encodeURIComponent(summary)
$('brief').href='consultation.html?service=Custom%20project&brief='+encodeURIComponent(summary)
$('copy').textContent='Copy estimate';$('manual').hidden=true;convert()
}

const form=$('submitplan'),fields=form.elements
fields.contact.onchange=()=>{fields.phone.required=fields.contact.value==='WhatsApp';fields.email.required=!fields.phone.required}
$('request').onclick=()=>{$('formprice').textContent='Current estimate from '+zar(total)+' · '+plan.choices.join(', ');$('feedback').textContent='';$('submitbtn').disabled=false;$('enquire').showModal()}
$('dismiss').onclick=()=>$('enquire').close()
form.onsubmit=async ev=>{
 ev.preventDefault()
 const body=new URLSearchParams(new FormData(form))
 body.set('service','Custom project estimate');body.set('budget',zar(total));body.set('brief',summary);body.set('plan',JSON.stringify(plan))
 $('submitbtn').disabled=true;$('feedback').textContent='Sending…'
 try{const r=await fetch('https://techaven-billing-za.glacialounce8.chatgpt.site/api/leads',{method:'POST',credentials:'omit',body}),res=await r.json();if(!r.ok||!res.saved)throw Error()
 $('feedback').textContent='Request received. Your reference is '+res.reference+'. TECHAVEN will review the scope and reply via '+fields.contact.value+'.'
 }catch{$('submitbtn').disabled=false;$('feedback').textContent='Delivery could not be confirmed. Check your details or share the estimate via WhatsApp.'}
}
function choose(ev){
let b=ev.target.closest('button');if(!b||b.closest('.systemModes'))return
if(b.dataset.id!==undefined){let i=+b.dataset.id
if(b.closest('#bases')){changeBase(i);return}
else if(selected.has(i))selected.delete(i)
else{if(i===26)selected.delete(35);if(i===35)selected.delete(26);if(selected.size>=24)return alert('Choose up to 24 extras per request.');selected.add(i)}
}else if(b.dataset.special!==undefined){let i=+b.dataset.special;special.has(i)?special.delete(i):special.add(i)}
else if(b.id==='minus'||b.id==='plus')extra=Math.min(100,Math.max(0,extra+(b.id==='plus'?1:-1)))
else if(b.id==='reset'){base=2;extra=0;selected.clear();special.clear()}
else return
const selector=b.id?'#'+b.id:b.dataset.id!==undefined?'[data-id="'+b.dataset.id+'"]':'[data-special="'+b.dataset.special+'"]'
render();document.querySelector(selector)?.focus({preventScroll:true})
}
$('planner').onclick=choose
$('estimatePDF').onclick=()=>window.techavenPDF({...plan,kind:'Project estimate',issued:new Date().toISOString().slice(0,10),notes:'Indicative estimate only. Request a formal quotation for confirmed scope, taxes and timelines. Hosting, subscriptions, advertising spend and third-party fees are separate.'})
$('copy').onclick=async()=>{try{await navigator.clipboard.writeText(summary);$('copy').textContent='Copied'}catch{$('manual').hidden=false;$('manual').value=summary;$('manual').select()}}
const currency=$('moneycode')
for(const c of ['ZAR',...backup.map(r=>r.quote).filter(c=>Intl.supportedValuesOf('currency').includes(c)&&c!=='MWK'&&!c.startsWith('X'))])currency.add(new Option(c,c))
try{const last=localStorage.getItem('techavenCurrency');if([...currency.options].some(o=>o.value===last))currency.value=last}catch{}
function convert(){let r=rates.find(x=>x.quote===currency.value)||backup.find(x=>x.quote===currency.value);$('foreign').textContent=r?'≈ '+new Intl.NumberFormat('en-US',{style:'currency',currency:r.quote,currencyDisplay:'code'}).format(total*r.rate)+' · '+r.date:''}
currency.onchange=convert;render()
fetch('https://api.frankfurter.dev/v2/rates?base=ZAR',{referrerPolicy:'no-referrer'}).then(r=>r.json()).then(rows=>{if(Array.isArray(rows)){rates=rows.filter(x=>x.base==='ZAR'&&x.rate>0);convert()}}).catch(()=>{})
})()
