import systemIds from '../../systems.json'
import catalogue from '../../catalog.json'
import React from 'react'
import { View } from 'react-native'
import {Gallery,ThemeButton,SymbolIcon,CardGrid,Section,Headline} from '../UI'
export default function Page(){return <><div className={"intro wrap"}><div className={"tag"}>{"TECHAVEN GROUP"}</div>
<Headline>{"Pricing and packages"}</Headline><p>{"Compare complete projects or choose an individual service. All rates are in South African rand. We confirm scope, taxes and total cost before work starts."}</p>
</div>
<div className={"wrap planlink"}><a className={"btn"} href={"builder.html"}>{"Build a custom estimate"}</a></div>
<section className={"wrap fx"} id={"currency"}><div><h2><SymbolIcon name="Calculator" size={24}/>{" Currency calculator"}</h2><label>{"Package"}<select id={"fxpick"} defaultValue={"2"}><option value={""}>{"Custom amount"}</option>{catalogue.map(([group,name,p],i)=><option key={i} value={i} data-amount={p}>{group} · {name} · R{p.toLocaleString("en-US")}</option>)}</select></label><div className={"fxinput"}><label>{"Amount in ZAR"}<input id={"fxamount"} type={"number"} min={"0"} max={"999999999"} step={"0.01"} defaultValue={"6900"}/></label><label>{"Convert to"}<select id={"fxcode"}></select></label></div>
</div>
<div className={"fxout"}><small>{"Estimated cost"}</small><output id={"fxtotal"} aria-live={"polite"}></output><span id={"fxinfo"}></span><p>{"Indicative only. Bank rates and fees may differ. Quotes remain in rand."}</p>
<a href={"https://frankfurter.dev/"} target={"_blank"} rel={"noopener"}>{"Frankfurter rates"}</a></div>
</section>

<div className="wrap studio">
<nav className="switches"><a href="#premium">Compare packages</a><a href="systems.html">Business Systems</a><a href="#services">All services</a><a href="builder.html">Build a quote ↗</a></nav>
<section id="premium"><small>01 / Complete projects</small><h2>How much do you need at launch?</h2>
<p>Choose a starting scope. Advanced includes the standard project. Select either price to tailor your estimate.</p>
{[3,39,40,41,42,75].map((id,j)=><article key={id} className="pair"><h3>{catalogue[id][1]}</h3>{[id,76+j].map((i,k)=><div key={i}><small>{k?'Advanced':'Standard'}</small><p>{catalogue[i][3]}</p><a href={'builder.html?base='+i}>From <strong>R{catalogue[i][2].toLocaleString('en-US')}</strong> ↗</a></div>)}</article>)}</section>
<section id="services"><small>02 / À la carte</small><h2>Choose individual services</h2><div className="switches">{['All','Business Systems',...new Set(catalogue.map(x=>x[0]))].map(x=><button key={x} type="button" data-filter={x} aria-pressed={x==='All'}>{x}</button>)}</div>
{catalogue.map(([g,n,p,d],i)=><article key={i} data-cat={g} data-system={systemIds.includes(i)?"yes":"no"} className="pair"><div><small>{g}</small><h3>{n}</h3></div><p>{d}</p><a href={i===14||i===32?'quote.html?p='+i:'builder.html?base='+i}>From <strong>R{p.toLocaleString('en-US')}</strong>{i===14?' / month':''} ↗</a></article>)}</section>
<a className="btn" href="invoices.html">Explore sample invoices</a></div></>}