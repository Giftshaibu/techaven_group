import React from 'react'
import { View } from 'react-native'
import {Gallery,ThemeButton,SymbolIcon,CardGrid,Section,Headline} from '../UI'
export default function Page(){return <><Section><h2>{"Live projects"}</h2><div className={"livework"}><a className={"project"} href={"https://www.bibusupply.store/"} target={"_blank"} rel={"noopener noreferrer"}><div className={"brandpanel bibu"}><span className={"project-status published"}><SymbolIcon name="Globe" size={16}/>{"Live website"}</span><img src={"bibu.png"} alt={""}/>{"Bibu Supply"}</div>
<small>{"Digital commerce"}</small><h3>{"Bibu Supply"}</h3><p>{"An online store for digital gift cards and subscriptions with instant delivery."}</p>
<b>{"Visit live website "}<SymbolIcon name="ExternalLink" size={16}/></b></a><a className={"project"} href={"https://www.grandlineautomw.com/"} target={"_blank"} rel={"noopener noreferrer"}><div className={"brandpanel grandline"}><span className={"project-status published"}><SymbolIcon name="Globe" size={16}/>{"Live website"}</span><img src={"grandline.svg"} alt={""}/></div>
<small>{"Automotive marketplace"}</small><h3>{"Grandline Auto"}</h3><p>{"A vehicle showroom in Malawi where buyers can browse cars, pickups and trucks by budget, new arrivals and price drops."}</p>
<b>{"Visit live website "}<SymbolIcon name="ExternalLink" size={16}/></b></a></div>
</Section>
<div className={"intro wrap"}><div className={"tag"}>{"Interactive portfolio"}</div>
<Headline>{"Inside our projects"}</Headline><a className="btn" href="studies.html">Explore live case studies</a><p>{"Explore two live businesses, then try our interactive demos with sample data."}</p>
</div>
<div className={"showcase wrap"}><div className={"house"}><div>{"Cape Build"}<span>{"Renovations"}</span></div>
</div>
<div className={"sample"}><span className={"project-status example"}><SymbolIcon name="FlaskConical" size={16}/>{"Demo"}</span><h2>{"Estimate a renovation"}</h2><p>{"Try a calculator your customers could use before requesting a quote."}</p>
<div className={"inputs"}><label>{"Area (m²)"}<input id={"area"} type={"number"} min={"1"} max={"500"} defaultValue={"12"}/></label><label>{"Finish"}<select id={"finish"}><option value={"3500"}>{"Standard"}</option><option value={"5500"}>{"Premium"}</option></select></label></div>
<div className={"amt"}><b id={"estimate"}></b><a className={""} href={"demo.html"}>{"Full calculator"}</a></div>
</div>
</div>
<Section><h2>{"Interactive demos"}</h2><p><a className="quiet" href="systems.html#demos">Business Systems · Try sales, stock and booking demos ↗</a></p><CardGrid><View role="article"><span className={"project-status example"}><SymbolIcon name="FlaskConical" size={16}/>{"Demo"}</span><h3>Veldray Solar · Website</h3><p>Compare solar packages, estimate battery capacity and preview a quote request for a Johannesburg property.</p><a className="btn" href="veldray.html">Explore Veldray Solar</a></View><View role="article"><span className={"project-status example"}><SymbolIcon name="FlaskConical" size={16}/>{"Demo"}</span><h3>{"Cape Build · Website"}</h3><p>{"Open the renovation estimator on its own page and compare finish options."}</p>
<a className={"btn"} href={"demo.html"}>{"Open estimator"}</a></View>
<View role="article"><span className={"project-status example"}><SymbolIcon name="FlaskConical" size={16}/>{"Demo"}</span><h3>{"Field Desk · Software"}</h3><p>{"Move sample enquiries from new requests to won jobs."}</p>
<a className={"btn"} href={"tracker.html"}>{"Try lead tracker"}</a></View>
<View role="article"><span className={"project-status example"}><SymbolIcon name="FlaskConical" size={16}/>{"Demo"}</span><h3>{"Campaign case study"}</h3><p>{"Explore the effect of qualified leads on advertising costs."}</p>
<a className={"btn"} href={"case.html"}>{"Explore model"}</a></View>
</CardGrid>
</Section>
</>}