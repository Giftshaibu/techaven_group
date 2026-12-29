const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)],rand=n=>'R'+n.toLocaleString('en-ZA',{maximumFractionDigits:0})
$('#menu').onclick=e=>e.currentTarget.setAttribute('aria-expanded',$('nav').classList.toggle('open'))
all('[data-filter]').forEach(b=>b.onclick=()=>{all('[data-filter]').forEach(x=>x.setAttribute('aria-pressed',x===b));all('[data-cat]').forEach(c=>c.hidden=b.dataset.filter==='Business Systems'?c.dataset.system!=='yes':b.dataset.filter!=='All'&&c.dataset.cat!==b.dataset.filter)})
function update(){
if($('#area'))$('#estimate').textContent=$('#area').value&&$('#area').checkValidity()?rand($('#area').value*$('#finish').value):'Use 1–500 m²'
if($('#won'))$('#won').textContent='Won jobs · '+rand(all('.stage').reduce((n,x)=>n+(x.value==='Won'?+x.dataset.val:0),0))
if($('#leads'))$('#cost').textContent=$('#leads').value+' qualified · '+rand(3000/$('#leads').value)+' each'
if($('#score'))$('#score').textContent=all(':checked').length+' of 5 complete · '+(all(':checked').length===5?'Review monthly':'Start with the first unchecked task')
}
document.addEventListener('input',update);update()
if($('#pack')){
const p=$('#pack'),r=$('#result'),f=$('form')
p.value=new URLSearchParams(location.search).get('p')||'';if(p.selectedIndex<0)p.selectedIndex=0
const display=()=>$('#scope').textContent=p.value?'Starting rate · '+p.selectedOptions[0].text+(p.value==='14'?' monthly':''):'We will scope the work first.'
display();f.oninput=()=>{display();r.replaceChildren()}
f.onsubmit=e=>{e.preventDefault();const d=new FormData(f),text=['TECHAVEN GROUP — Quote request',$('#scope').textContent,d.get('name'),d.get('email'),d.get('brief')].join('\n')
r.innerHTML='<pre></pre><button type="button" class="btn" id="requestPDF">Download request PDF</button> <a download="Techaven-request.txt">Download text brief</a> <button type="button" class="outline">Open WhatsApp</button><p>Prepared on this device. Review your message in WhatsApp and tap Send to reach +27 60 549 0381.</p>'
r.querySelector('pre').textContent=text;r.querySelector('a').href='data:text/plain;charset=utf-8,'+encodeURIComponent(text);r.querySelector('#requestPDF').onclick=()=>window.techavenPDF({kind:'Quote request',issued:new Date().toISOString().slice(0,10),name:[d.get('name'),d.get('email')].join(' • '),notes:[$('#scope').textContent,d.get('brief'),'This request is not an issued quotation.'].join('\n')})
r.querySelector('.outline').onclick=()=>window.open('https://wa.me/27605490381?text='+encodeURIComponent(text),'_blank','noopener');r.scrollIntoView({block:'nearest'})}}
if($('#lead')){
 const f=$('#lead'),x=f.elements
 x.service.value=new URLSearchParams(location.search).get('service')||''
 x.industry.add(new Option('Choose industry',''),0);x.industry.selectedIndex=0
 x.contact.onchange=()=>x.phone.required=['Phone','WhatsApp'].includes(x.contact.value)
 f.onsubmit=async ev=>{ev.preventDefault();let b=f.querySelector('button'),r=$('#response');b.disabled=true;r.textContent='Sending…'
 try{let res=await fetch('https://techaven-billing-za.glacialounce8.chatgpt.site/api/leads',{method:'POST',body:new URLSearchParams(new FormData(f)),credentials:'omit'});if(!res.ok||!(await res.json()).saved)throw Error();f.innerHTML='<h3>Request received</h3><p>We’ll contact you to confirm a time.</p>'}catch{b.disabled=false;r.textContent='Unable to confirm delivery. Please check the fields or contact us on WhatsApp at +27 60 549 0381.'}}
}
if($('#trial')){
 let n=0;function draw(){let d=$('#trial');d.innerHTML='<h3>'+['Quotation prepared','Deposit invoice','Deposit paid'][n]+'</h3><p>Project value R24,900 · 40% deposit R9,960</p><p>'+['Review the agreed corporate website scope before billing.','Balance due R9,960','Balance due R0 · R14,940 remains for later stages.'][n]+'</p><button class="btn">'+['Create deposit invoice','Simulate payment','Reset demo'][n]+'</button>';d.querySelector('button').onclick=()=>{n=(n+1)%3;draw()}}draw()
}
$('#top').onclick=()=>{window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});document.querySelector('header a').focus({preventScroll:true})}
all('.flyout').forEach(f=>{
 const pics=f.querySelectorAll('figure')
 f.querySelectorAll('[data-preview]').forEach(a=>{a.onmouseenter=a.onfocus=()=>pics.forEach((pic,n)=>pic.hidden=n!==+a.dataset.preview)})
})
if($('#lead'))$('#lead').elements.brief.value=new URLSearchParams(location.search).get('brief')||''
