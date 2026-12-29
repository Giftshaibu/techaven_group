import catalogue from '../../catalog.json'
import React from 'react'
import { View } from 'react-native'
import {Gallery,ThemeButton,SymbolIcon,CardGrid,Section,Headline} from '../UI'
export default function Page(){return <><div className={"intro wrap"}><div className={"tag"}>{"Project enquiry"}</div>
<Headline>{"Get a free quote"}</Headline><p>{"Select a package to see its starting price. Review your brief before sending it on WhatsApp. This page does not send your details automatically."}</p>
</div>
<Section><h2>{"Project details"}</h2><a className={"btn"} href={"builder.html"}>{"Prefer to choose features? Build a quote"}</a><form><label>{"Package"}<select id={"pack"}><option value={""}>{"Help me choose"}</option>{catalogue.map(([group,name,p],i)=><option key={i} value={i} data-amount={p}>{group} · {name} · R{p.toLocaleString("en-US")}</option>)}</select></label><p id={"scope"}></p>
<label>{"Name or business"}<input required={true} name={"name"} maxLength={"100"}/></label><label>{"Reply email"}<input type={"email"} name={"email"} required={true}/></label><label>{"What do you need? Include your budget, area and preferred date."}<textarea required={true} rows={"5"} name={"brief"}></textarea></label><button className={"btn"}>{"Create my brief"}</button><div id={"result"} aria-live={"polite"}></div>
</form></Section>
</>}