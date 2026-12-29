import React from 'react'
import { View } from 'react-native'
import {Gallery,ThemeButton,SymbolIcon,CardGrid,Section,Headline} from '../UI'
export default function Page(){return <><dialog id={"enquire"}><form id={"submitplan"}><h2>{"Request a formal quote"}</h2><p id={"formprice"}></p>
<label>{"Your name"}<input name={"name"} maxLength={"90"} required={true}/></label><label>{"Company (optional)"}<input name={"company"} maxLength={"90"}/></label><label>{"Reply via"}<select name={"contact"}><option>{"Email"}</option><option>{"WhatsApp"}</option></select></label><label>{"Email"}<input name={"email"} type={"email"} maxLength={"140"} required={true}/></label><label>{"WhatsApp with country code"}<input type={"tel"} name={"phone"} maxLength={"24"}/></label><label><input name={"consent"} type={"checkbox"} required={true}/>{" Send my selections and contact details to TECHAVEN for follow-up. "}<a href={"privacy.html"}>{"Privacy notice"}</a></label><button className={"btn"} id={"submitbtn"}>{"Submit request"}</button>{" "}<button type={"button"} id={"dismiss"}>{"Close"}</button><p role={"status"} id={"feedback"}></p>
</form></dialog><div id={"planner"} className={"wrap"}><div className={"planhead"}><div className={"tag"}>{"Project calculator"}</div>
<Headline>{"Build your own quote"}</Headline><p>{"Choose a starting point, then tap the features you need. Your estimate updates instantly."}</p>
</div>
<div className={"planlayout"}><div><h2>{"What do you want to do?"}</h2><div className="systemModes"><button type="button" id="generalMode">General projects</button><button type="button" id="systemMode">Business Systems</button><a href="systems.html#demos">Try demos ↗</a></div><label>Choose any package, platform or standalone service<select id="projectBase"></select></label><p id="baseScope" aria-live="polite"></p><div className={"choices"} id={"bases"}></div>
<div id={"extra"}><div>{"Extra website pages"}<br/><small>{"R750 each"}</small></div>
<button id={"minus"} aria-label={"Remove page"}>{"−"}</button><b id={"qty"}></b><button id={"plus"} aria-label={"Add page"}>{"+"}</button></div>
<h2>{"Add features"}</h2><p>{"Optional. Tap again to remove a feature. Choose either an existing booking tool or a custom calendar."}</p>
<div id={"features"}></div>
<h2>{"Anything more complex?"}</h2><p>{"We’ll quote these requirements separately."}</p>
<div id={"bespoke"}></div>
</div>
<aside id={"summary"}><div className={"sumhead"}>{"Your estimate"}<button id={"reset"}>{"Reset"}</button></div>
<small>{"Once-off project · from"}</small><output id={"estimate"} aria-live={"polite"}></output><label>{"Also show in"}<select id={"moneycode"}></select></label><div id={"foreign"}></div>
<div id={"breakdown"}></div>
<p id={"review"}></p>
<button type="button" id="estimatePDF">Download estimate PDF</button><button id={"request"} type={"button"}>{"Request a formal quote"}</button><a id={"send"} target={"_blank"} rel={"noopener"} className={"btn"}>{"Send via WhatsApp"}</a><a id={"brief"}>{"Request a consultation"}</a><button id={"copy"}>{"Copy estimate"}</button><textarea readOnly={true} hidden={true} id={"manual"}></textarea><p>{"Indicative prices in rand. Hosting, subscriptions, ad spend and third-party fees are separate. Final scope and taxes are confirmed in writing."}</p>
</aside></div>
<a className={"btn"} id={"mini"} href={"#summary"}></a></div>
</>}