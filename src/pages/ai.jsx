import React from 'react'
import { View } from 'react-native'
import {Gallery,ThemeButton,SymbolIcon,CardGrid,Section,Headline} from '../UI'
export default function Page(){return <><div className={"wrap mast"}><div><a className={"crumb"} href={"solutions.html"}>{"Services"}</a><Headline>{"AI integration"}</Headline><p>{"Answer frequent questions using your approved business information."}</p>
<div className={"actions"}><a className={"btn"} href={"quote.html?p=10"}>{"Discuss a project"}</a><a href={"#rates"} className={"quiet"}>{"View pricing"}</a></div>
</div>
<Gallery label={"AI integration photos"} slides={[["Support specialist using a digital assistant","url(\"editorial4.jpg\")","left top"],["Colleagues planning a workflow","url(\"editorial0.jpg\")","right bottom"],["Developer reviewing code","url(\"editorial1.jpg\")","left top"]]}/></div>
<section className={"wrap story"}><div><div className={"tag"}>{"Project approach"}</div>
<h2>{"Know when to involve a person"}</h2><p>{"Start with repeat questions about delivery or opening hours. Route account-specific advice and unusual requests to staff."}</p>
</div>
<div><div className={"line"}><h3>{"Delivery"}</h3><p>{"We define the topics the assistant can answer and route uncertain questions to a person."}</p>
</div>
<div className={"line"}><h3>{"Before kickoff"}</h3><p>{"Supply an approved FAQ and escalation process. We test for unsupported answers before launch."}</p>
</div>
<div className={"line"}><h3>{"How to assess the work"}</h3><p>{"Check answers against approved sources and test the handover to a person."}</p>
</div>
</div>
</section>
<section className={"wrap rates"} id={"rates"}><h2>{"Packages and pricing"}</h2><CardGrid><article data-cat={"Automation"}><small>{"Automation"}</small><h3>{"AI support assistant"}</h3><strong>{"From R9,900"}</strong><p>{"A website assistant using approved FAQs, a human fallback and test questions. Usage billed separately."}</p>
<a className={"btn"} href={"quote.html?p=10"}>{"Choose package"}</a></article>
</CardGrid>
<p>{"Launch rates for our first five signed projects. We confirm the scope and applicable taxes in writing. Hosting, subscriptions and media spend are separate."}</p>
<a className={"more"} href={"pricing.html"}>{"Compare all packages"}</a></section>
<Section><h2>{"Related services"}</h2><div className={"pair"}><a className={"entry"} href={"software.html"}><div className={"editorial"} role={"img"} aria-label={"Developer reviewing code"} style={{"backgroundImage":"url(\"editorial1.jpg\")","backgroundPositionX":"left","backgroundPositionY":"top"}}></div>
<div><h3>{"Custom software"}</h3><p>{"Give staff and customers a shared place to manage jobs, stock and requests."}</p>
</div>
</a><a className={"entry"} href={"automation.html"}><div className={"editorial"} role={"img"} aria-label={"Colleagues planning a workflow"} style={{"backgroundImage":"url(\"editorial0.jpg\")","backgroundPositionX":"right","backgroundPositionY":"bottom"}}></div>
<div><h3>{"Business automation"}</h3><p>{"Route new enquiries, prepare quotes and keep your team informed."}</p>
</div>
</a></div>
</Section>
<Section><h2>{"Project details"}</h2><details><summary>{"How do payments work?"}<SymbolIcon name="Plus" size={19}/></summary><p>{"We ask for 50% to reserve the project, 30% at the agreed demonstration and 20% on acceptance."}</p>
</details>
<details><summary>{"Who owns the accounts?"}<SymbolIcon name="Plus" size={19}/></summary><p>{"Domains, advertising accounts and analytics stay under your control. We agree source code rights and third-party licences in writing."}</p>
</details>
<details><summary>{"What costs extra?"}<SymbolIcon name="Plus" size={19}/></summary><p>{"Hosting, domains, subscriptions, media spend and work outside the approved scope are separate. Your written quote confirms applicable taxes."}</p>
</details>
<details><summary>{"What happens after launch?"}<SymbolIcon name="Plus" size={19}/></summary><p>{"We fix defects against the agreed scope for 30 days. Optional maintenance depends on platform and availability."}</p>
</details>
<details><summary>{"Can you work with my current website?"}<SymbolIcon name="Plus" size={19}/></summary><p>{"Yes. Start with an assessment so we can review the platform, access and changes you need."}</p>
</details>
</Section>
</>}