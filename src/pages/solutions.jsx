import React from 'react'
import { View } from 'react-native'
import {Gallery,ThemeButton,SymbolIcon,CardGrid,Section,Headline} from '../UI'
export default function Page(){return <><div className={"wrap mast"}><div><div className={"tag"}>{"Capabilities"}</div>
<Headline>{"Our solutions"}</Headline><p>{"Choose a discipline or combine specialist services in a premium package."}</p>
<div className={"actions"}><a className={"btn"} href={"pricing.html#premium"}>{"Premium solutions"}</a><a className="quiet" href="systems.html">Business Systems</a></div>
</div>
<div className={"editorial"} role={"img"} aria-label={"Creative studio"} style={{"backgroundImage":"url(\"editorial4.jpg\")","backgroundPositionX":"right","backgroundPositionY":"top"}}></div>
</div>
<div className={"wrap directory"}><div className={"entry portfolio"}><a className={""} href={"engineering.html"}><h3>{"Software engineering"}</h3></a><Gallery label={"Software engineering photos"} slides={[["Developer reviewing code","url(\"editorial1.jpg\")","left top"],["Server cabinets","url(\"editorial1.jpg\")","right top"],["Colleagues planning a workflow","url(\"editorial0.jpg\")","right bottom"]]}/><a className={""} href={"engineering.html"}><p>{"Build a customer portal, staff application or mobile product around one business process."}</p>
</a></div>
<div className={"entry portfolio"}><a className={""} href={"experiences.html"}><h3>{"Digital experiences"}</h3></a><Gallery label={"Digital experiences photos"} slides={[["Architectural website design review","url(\"editorial0.jpg\")","left top"],["Skincare storefront on a laptop","url(\"editorial0.jpg\")","right top"],["Fragrance campaign production","url(\"editorial1.jpg\")","right bottom"]]}/><a className={""} href={"experiences.html"}><p>{"Give customers an easy way to discover, compare and purchase your services."}</p>
</a></div>
<div className={"entry portfolio"}><a className={""} href={"intelligence.html"}><h3>{"AI & business intelligence"}</h3></a><Gallery label={"AI & business intelligence photos"} slides={[["Support specialist using a digital assistant","url(\"editorial4.jpg\")","left top"],["Campaign performance review","url(\"editorial1.jpg\")","left bottom"],["Support specialist using a digital assistant","url(\"editorial4.jpg\")","left top"]]}/><a className={""} href={"intelligence.html"}><p>{"Connect everyday tools and bring decisions into one report."}</p>
</a></div>
<div className={"entry portfolio"}><a className={""} href={"growth-services.html"}><h3>{"Digital growth"}</h3></a><Gallery label={"Digital growth photos"} slides={[["Leather handbag campaign shoot","url(\"editorial0.jpg\")","left bottom"],["Fragrance campaign production","url(\"editorial1.jpg\")","right bottom"],["Campaign performance review","url(\"editorial1.jpg\")","left bottom"]]}/><a className={""} href={"growth-services.html"}><p>{"Connect paid traffic to qualified enquiries and completed sales."}</p>
</a></div>
<div className={"entry portfolio"}><a className={""} href={"advisory.html"}><h3>{"Technology advisory"}</h3></a><Gallery label={"Technology advisory photos"} slides={[["Technology consulting","url(\"editorial3.jpg\")","right top"],["Creative studio","url(\"editorial4.jpg\")","right top"],["Financial adviser reviewing reports","url(\"editorial3.jpg\")","left bottom"]]}/><a className={""} href={"advisory.html"}><p>{"Plan a digital investment, review existing tools or arrange training."}</p>
</a></div>
</div>
<Section><h2>{"Individual services"}</h2><CardGrid><a className={"tile"} href={"websites.html"}><SymbolIcon name="CodeXml" size={30}/><h3>{"Website development"}</h3><p>{"Turn mobile visits into quote requests with a fast, editable website."}</p>
</a><a className={"tile"} href={"stores.html"}><SymbolIcon name="PanelsTopLeft" size={30}/><h3>{"E-commerce"}</h3><p>{"Take orders online with a catalogue, secure checkout and stock tracking."}</p>
</a><a className={"tile"} href={"advertising.html"}><SymbolIcon name="Workflow" size={30}/><h3>{"Digital advertising"}</h3><p>{"Reach buyers on Google, Facebook and Instagram and track qualified enquiries."}</p>
</a><a className={"tile"} href={"automation.html"}><SymbolIcon name="ChartNoAxesCombined" size={30}/><h3>{"Business automation"}</h3><p>{"Route new enquiries, prepare quotes and keep your team informed."}</p>
</a><a className={"tile"} href={"software.html"}><SymbolIcon name="BriefcaseBusiness" size={30}/><h3>{"Custom software"}</h3><p>{"Give staff and customers a shared place to manage jobs, stock and requests."}</p>
</a><a className={"tile"} href={"care.html"}><SymbolIcon name="ShieldCheck" size={30}/><h3>{"Website maintenance"}</h3><p>{"Keep your site updated with backup checks and a plain-language report."}</p>
</a><a className={"tile"} href={"google.html"}><SymbolIcon name="CodeXml" size={30}/><h3>{"Google Ads"}</h3><p>{"Reach people searching for your service in the areas you cover."}</p>
</a><a className={"tile"} href={"meta.html"}><SymbolIcon name="PanelsTopLeft" size={30}/><h3>{"Facebook & Instagram Ads"}</h3><p>{"Show nearby customers what your team can deliver."}</p>
</a><a className={"tile"} href={"ai.html"}><SymbolIcon name="Workflow" size={30}/><h3>{"AI integration"}</h3><p>{"Answer frequent questions using your approved business information."}</p>
</a><a className={"tile"} href={"mobile.html"}><SymbolIcon name="ChartNoAxesCombined" size={30}/><h3>{"Mobile app development"}</h3><p>{"Map your core user journey and evaluate a browser-based app against native Android and iOS options."}</p>
</a><a className={"tile"} href={"analytics.html"}><SymbolIcon name="BriefcaseBusiness" size={30}/><h3>{"Business intelligence"}</h3><p>{"Identify the numbers that matter for bookings, sales and operations."}</p>
</a><a className={"tile"} href={"consulting.html"}><SymbolIcon name="ShieldCheck" size={30}/><h3>{"Technology consulting"}</h3><p>{"Decide which systems to keep, replace or connect."}</p>
</a><a className={"tile"} href={"training.html"}><SymbolIcon name="CodeXml" size={30}/><h3>{"Team training"}</h3><p>{"Plan a practical workshop for the people using your new tools."}</p>
</a></CardGrid>
</Section>
</>}