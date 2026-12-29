const byId=id=>document.getElementById(id)
document.querySelectorAll('[data-method]').forEach(b=>b.onclick=()=>document.querySelectorAll('[data-method]').forEach(x=>{x.setAttribute('aria-pressed',x===b);byId(x.dataset.method).hidden=x!==b}))
byId('printbill').onclick=()=>window.print()
if(byId('copyref')){
 byId('copyref').onclick=async()=>{let node=document.querySelector('#eft b');try{await navigator.clipboard.writeText(node.textContent);byId('copyref').textContent='Reference copied'}catch{window.getSelection().selectAllChildren(node);byId('copyref').textContent='Selected for copying'}}
 byId('previewpay').onclick=()=>document.querySelector('dialog').showModal()
 byId('closepay').onclick=()=>document.querySelector('dialog').close()
}
