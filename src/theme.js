(()=>{
 const root=document.documentElement,media=matchMedia('(prefers-color-scheme: dark)')
 let saved
 try{saved=localStorage.getItem('techaven-theme')}catch{}
 const apply=()=>{root.dataset.theme=saved||(media.matches?'dark':'light');window.dispatchEvent(new Event('themechange'))}
 window.chooseTheme=t=>{saved=t;try{localStorage.setItem('techaven-theme',t)}catch{}apply()}
 media.addEventListener?.('change',apply)
 window.addEventListener('storage',e=>{if(e.key==='techaven-theme'){saved=e.newValue;apply()}})
 apply()
})()
