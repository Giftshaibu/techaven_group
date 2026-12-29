;(()=>{
const get=id=>document.getElementById('fx'+id),amount=get('amount'),pick=get('pick'),code=get('code')
const names=new Intl.DisplayNames(['en'],{type:'currency'})
const available=['ZAR','USD','GBP','EUR','AED','AUD','CAD','MWK']
for(const c of available)code.add(new Option(c+' · '+names.of(c),c))
try{const last=localStorage.getItem('techavenCurrency');if(available.includes(last))code.value=last}catch{}
const labels=[...document.querySelectorAll('#premium strong,#services [data-cat] strong')].map(el=>{
const price=Number(el.textContent.match(/R([\d,]+)/)[1].replaceAll(',','')),label=document.createElement('span')
label.className='fxlabel';el.append(label);return {label,price}
})
let latest=[],loading=true
function draw(){
const mwk=code.value==='MWK',source=mwk?'USD':code.value
const fallback=backupRates.find(r=>r.quote===source),live=latest.find(r=>r.quote===source&&r.base==='ZAR'&&r.rate>0&&Number.isFinite(r.rate)&&r.date>=fallback.date),row=code.value==='ZAR'?{rate:1}:live||fallback
const fmt=new Intl.NumberFormat('en-US',{style:'currency',currency:code.value,currencyDisplay:'code'}),rate=row.rate*(mwk?3000:1),convert=n=>fmt.format(n*rate)
get('total').textContent=amount.value!==''&&amount.validity.valid?convert(amount.valueAsNumber):'Enter a valid amount'
get('info').textContent=code.value==='ZAR'?'Prices are already in South African rand.':(mwk?'Custom rate · 1 USD = 3,000 MWK · ':'')+'1 ZAR = '+Number(rate.toFixed(6))+' '+code.value+' · '+row.date+(live?'':loading?' · Checking rates…':' · Saved rate')
for(const {label,price} of labels)label.textContent=code.value==='ZAR'?'':'≈ '+convert(price)
}
pick.onchange=()=>{if(pick.value)amount.value=pick.selectedOptions[0].dataset.amount;else amount.focus();draw()}
amount.oninput=()=>{pick.value='';draw()}
code.onchange=()=>{try{localStorage.setItem('techavenCurrency',code.value)}catch{}draw()}
draw()
fetch('https://api.frankfurter.dev/v2/rates?base=ZAR',{signal:AbortSignal.timeout(9000),credentials:'omit',referrerPolicy:'no-referrer'}).then(r=>r.json()).then(rows=>{if(Array.isArray(rows))latest=rows}).catch(()=>{}).finally(()=>{loading=false;draw()})
})()
