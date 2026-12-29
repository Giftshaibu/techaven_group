import React from 'react'
import { View } from 'react-native'
import {Gallery,ThemeButton,SymbolIcon,CardGrid,Section,Headline} from '../UI'
export default function Page(){return <><div className={"wrap mast"}><div><div className={"tag"}>{"TECHAVEN GROUP · South Africa"}</div>
<Headline>{"From first click to paid invoice."}</Headline><p>{"We build storefronts, quote tools and business software for South African teams. See how customers can browse, enquire and pay in one journey."}</p>
<div className={"actions"}><a className={"btn"} href={"builder.html"}>{"Build your estimate"}</a><a className={"quiet"} href={"websites.html"}>{"Explore website design"}</a></div>
</div>
<div className={"editorial"} role={"img"} aria-label={"Creative studio"} style={{"backgroundImage":"url(\"editorial4.jpg\")","backgroundPositionX":"right","backgroundPositionY":"top"}}></div>
</div>
<Section><h2>{"One team for your digital operations"}</h2><p>{"We work remotely across South Africa, from the first project brief to staff training and handover."}</p>
<CardGrid><a className={"tile"} href={"engineering.html"}><SymbolIcon name="CodeXml" size={30}/><h3>{"Software engineering"}</h3><p>{"Build a customer portal, staff application or mobile product around one business process."}</p>
</a><a className={"tile"} href={"experiences.html"}><SymbolIcon name="PanelsTopLeft" size={30}/><h3>{"Digital experiences"}</h3><p>{"Give customers an easy way to discover, compare and purchase your services."}</p>
</a><a className={"tile"} href={"intelligence.html"}><SymbolIcon name="Workflow" size={30}/><h3>{"AI & business intelligence"}</h3><p>{"Connect everyday tools and bring decisions into one report."}</p>
</a><a className={"tile"} href={"growth-services.html"}><SymbolIcon name="ChartNoAxesCombined" size={30}/><h3>{"Digital growth"}</h3><p>{"Connect paid traffic to qualified enquiries and completed sales."}</p>
</a><a className={"tile"} href={"advisory.html"}><SymbolIcon name="BriefcaseBusiness" size={30}/><h3>{"Technology advisory"}</h3><p>{"Plan a digital investment, review existing tools or arrange training."}</p>
</a></CardGrid>
</Section>
<div className={"wrap mast"}><div><div className={"tag"}>{"Built at Techaven"}</div>
<span className={"project-status example"}><SymbolIcon name="FlaskConical" size={16}/>{"Demo"}</span><Headline>{"TECHAVEN Billing"}</Headline><p>{"Prepare a quotation, invoice a milestone and track the outstanding balance. Explore the workflow with fictional data."}</p>
<div className={"actions"}><a className={"btn"} href={"billing-demo.html"}>{"Try the demo"}</a><a className={"quiet"} href={"invoices.html"}>{"Sample invoices"}</a></div>
</div>
<div className={"editorial"} role={"img"} aria-label={"Developer reviewing code"} style={{"backgroundImage":"url(\"editorial1.jpg\")","backgroundPositionX":"left","backgroundPositionY":"top"}}></div>
</div>
<Section><h2>{"Industries we serve"}</h2><div className={"sector"}><a className={""} href={"construction.html"}>{"Construction"}</a><a className={""} href={"property.html"}>{"Real estate"}</a><a className={""} href={"solar.html"}>{"Solar & electrical"}</a><a className={""} href={"logistics.html"}>{"Logistics"}</a><a className={""} href={"tourism.html"}>{"Tourism & hospitality"}</a><a className={""} href={"professional.html"}>{"Professional services"}</a><a className={""} href={"finance.html"}>{"Finance"}</a><a className={""} href={"ecommerce.html"}>{"E-commerce"}</a></div>
</Section>
<Section><h2>{"Live projects"}</h2><div className={"livework"}><a className={"project"} href={"https://www.bibusupply.store/"} target={"_blank"} rel={"noopener noreferrer"}><div className={"brandpanel bibu"}><span className={"project-status published"}><SymbolIcon name="Globe" size={16}/>{"Live website"}</span><img src={"bibu.png"} alt={""}/>{"Bibu Supply"}</div>
<small>{"Digital commerce"}</small><h3>{"Bibu Supply"}</h3><p>{"An online store for digital gift cards and subscriptions with instant delivery."}</p>
<b>{"Visit live website "}<SymbolIcon name="ExternalLink" size={16}/></b></a><a className={"project"} href={"https://www.grandlineautomw.com/"} target={"_blank"} rel={"noopener noreferrer"}><div className={"brandpanel grandline"}><span className={"project-status published"}><SymbolIcon name="Globe" size={16}/>{"Live website"}</span><img src={"grandline.svg"} alt={""}/></div>
<small>{"Automotive marketplace"}</small><h3>{"Grandline Auto"}</h3><p>{"A vehicle showroom in Malawi where buyers can browse cars, pickups and trucks by budget, new arrivals and price drops."}</p>
<b>{"Visit live website "}<SymbolIcon name="ExternalLink" size={16}/></b></a></div>
<a className={"more"} href={"work.html"}>{"Explore our work"}</a></Section>
<Section><h2>{"Selected demonstrations"}</h2><CardGrid><View role="article"><span className={"project-status example"}><SymbolIcon name="FlaskConical" size={16}/>{"Demo"}</span><h3>{"Cape Build"}</h3><p>{"Estimate a renovation by size and finish."}</p>
<a className={"btn"} href={"demo.html"}>{"Try estimator"}</a></View>
<View role="article"><span className={"project-status example"}><SymbolIcon name="FlaskConical" size={16}/>{"Demo"}</span><h3>{"Field Desk"}</h3><p>{"Move example jobs from enquiry to sale."}</p>
<a className={"btn"} href={"tracker.html"}>{"Explore tracker"}</a></View>
<View role="article"><span className={"project-status example"}><SymbolIcon name="FlaskConical" size={16}/>{"Demo"}</span><h3>{"Advertising"}</h3><p>{"Calculate the cost of a qualified enquiry."}</p>
<a className={"btn"} href={"case.html"}>{"Explore campaign"}</a></View>
</CardGrid>
</Section>
<Section><h2>{"Why TECHAVEN"}</h2><CardGrid><View role="article"><h3>{"Agreed pricing"}</h3><p>{"Approve deliverables and fees before we start."}</p>
<a className={""} href={"pricing.html"}>{"View pricing"}</a></View>
<View role="article"><h3>{"Control of your assets"}</h3><p>{"Your business retains its domains, advertising accounts and analytics access."}</p>
</View>
<View role="article"><h3>{"A working handover"}</h3><p>{"Test each agreed task and get 30 days of defect support after delivery."}</p>
</View>
</CardGrid>
</Section>
<Section><h2>{"Premium solutions"}</h2><div className={"prestige"}><a className={"entry"} href={"executive.html"}><div className={"editorial"} role={"img"} aria-label={"Corporate presence"} style={{"backgroundImage":"url(\"editorial2.jpg\")","backgroundPositionX":"right","backgroundPositionY":"top"}}></div>
<div><small>{"Corporate presence"}</small><h3>{"Executive"}</h3><b>{"From R24,900"}</b></div>
</a><a className={"entry"} href={"growth.html"}><div className={"editorial"} role={"img"} aria-label={"Customer acquisition"} style={{"backgroundImage":"url(\"editorial0.jpg\")","backgroundPositionX":"left","backgroundPositionY":"bottom"}}></div>
<div><small>{"Customer acquisition"}</small><h3>{"Growth+"}</h3><b>{"From R39,900"}</b></div>
</a><a className={"entry"} href={"commerce-pro.html"}><div className={"editorial"} role={"img"} aria-label={"Online retail"} style={{"backgroundImage":"url(\"editorial3.jpg\")","backgroundPositionX":"right","backgroundPositionY":"bottom"}}></div>
<div><small>{"Online retail"}</small><h3>{"Commerce Pro"}</h3><b>{"From R49,900"}</b></div>
</a><a className={"entry"} href={"transformation.html"}><div className={"editorial"} role={"img"} aria-label={"Connected operations"} style={{"backgroundImage":"url(\"editorial4.jpg\")","backgroundPositionX":"right","backgroundPositionY":"top"}}></div>
<div><small>{"Connected operations"}</small><h3>{"Digital Transformation"}</h3><b>{"From R89,900"}</b></div>
</a></div>
<a className={"more"} href={"pricing.html#premium"}>{"Compare packages and timelines"}</a></Section>
<Section><h2>{"Our delivery process"}</h2><CardGrid><View role="article"><h3>{"Discovery and scope"}</h3><p>{"We map the customer journey, agree on measures of success and confirm the cost of each milestone."}</p>
</View>
<View role="article"><h3>{"Design and development"}</h3><p>{"Review the layout before we build. Test the working version with your own team and request agreed revisions."}</p>
</View>
<View role="article"><h3>{"Launch and handover"}</h3><p>{"Approve the final checks, take control of your accounts and receive training and post-launch support."}</p>
</View>
</CardGrid>
</Section>
<Section><h2>{"Technology we use"}</h2><p>{"React · TypeScript · Node.js · Cloudflare Workers · D1 · Git"}</p>
</Section>
<Section><h2>{"Discuss your project"}</h2><a className={"btn"} href={"consultation.html?service="}>{"Book a consultation"}</a></Section>
</>}