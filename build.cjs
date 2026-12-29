const fs=require('fs'),es=require('esbuild'),routes=require('./src/routes.json')
const dir='dist/'
fs.mkdirSync('.cache',{recursive:true});fs.mkdirSync(dir,{recursive:true})
fs.cpSync('assets',dir,{recursive:true})
for(const name of ['style','billing']){
 const css=fs.readFileSync('assets/'+name+'.css','utf8').replace(/\.grid\b/g,':is(.grid,[data-layout="grid"])').replace(/\.wrap\b/g,':is(.wrap,[data-layout="wrap"])')
 fs.writeFileSync(dir+name+'.css',css)
}
const keys=Object.keys(routes),imports=keys.map((k,i)=>'import P'+i+' from "../src/pages/'+k+'.jsx"').join('\n')
const app='import React from "react";import Shell from "../src/Shell.jsx";'+imports+'\nexport function Site({page}){const P=['+keys.map((_,i)=>'P'+i).join(',')+'][Object.keys('+JSON.stringify(routes)+').indexOf(page)];return page==="profile"?<P/>:<Shell><P/></Shell>}'
fs.writeFileSync('.cache/App.jsx',app)
const settings={bundle:true,alias:{'react-native':'react-native-web'},define:{'process.env.NODE_ENV':'"production"'},jsx:'automatic'}
es.buildSync({...settings,entryPoints:['.cache/App.jsx'],platform:'node',packages:'external',outfile:'.cache/server.cjs'})
const client=app+'\nimport {hydrateRoot} from "react-dom/client";const page=document.body.dataset.page;function Client(){React.useEffect(()=>{for(const file of '+JSON.stringify(routes)+'[page].scripts){let s=document.createElement("script");s.src=file.split("?")[0]+"?v=22";s.async=false;document.body.append(s)}},[]);return <Site page={page}/>};hydrateRoot(document.getElementById("root"),<Client/>)'
fs.writeFileSync('.cache/client.jsx',client)
es.buildSync({...settings,entryPoints:['.cache/client.jsx'],platform:'browser',minify:true,outfile:dir+'techaven.js'})
const {Site}=require('./.cache/server.cjs'),R=require('react'),{renderToString}=require('react-dom/server'),{StyleSheet}=require('react-native-web')
const html=keys.map(page=>renderToString(R.createElement(Site,{page})))
const sheet=StyleSheet.getSheet(),theme=fs.readFileSync('src/theme.js','utf8')
keys.forEach((k,i)=>{
 let {title,desc,css}=routes[k]
 fs.writeFileSync(dir+k+'.html','<!doctype html><html lang="en-ZA"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>'+title.replaceAll('&','&amp;')+'</title><meta name="description" content="'+desc.replaceAll('"','&quot;')+'"><script>'+theme+'</script><style id="'+sheet.id+'">'+sheet.textContent+'</style>'+[...css,'theme.css'].map(f=>'<link rel="stylesheet" href="'+f+'">').join('')+''+(['builder','quote'].includes(k)?'<script defer src="quote-pdf.js?v=brand1"></script>':'')+'<script src="techaven.js?v=22" defer></script></head><body data-page="'+k+'"><div id="root">'+html[i]+'</div></body></html>')
})
fs.copyFileSync('src/interactions.js',dir+'app.js')
fs.copyFileSync('src/billing.js',dir+'billing.js')
fs.writeFileSync(dir+'estimate.js','const systemIds='+JSON.stringify(require('./systems.json'))+',catalog='+JSON.stringify(require('./catalog.json'))+',backup='+JSON.stringify(require('./rates.json'))+';\n'+fs.readFileSync('builder.js','utf8'))
fs.writeFileSync(dir+'fx.js','const backupRates='+JSON.stringify(require('./rates.json'))+';\n'+fs.readFileSync('currency.js','utf8'))
fs.writeFileSync(dir+'premium.html','<!doctype html><meta http-equiv="refresh" content="0;url=pricing.html#premium"><a href="pricing.html#premium">Pricing</a>')
console.log(keys.length+' React pages rendered')
