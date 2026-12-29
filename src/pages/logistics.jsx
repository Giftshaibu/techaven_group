import React from 'react'
import { View } from 'react-native'
import {Gallery,ThemeButton,SymbolIcon,CardGrid,Section,Headline} from '../UI'
export default function Page(){return <><div className={"wrap mast"}><div><a className={"crumb"} href={"industries.html"}>{"Industries"}</a><Headline>{"Logistics"}</Headline><p>{"Give dispatchers one view of active deliveries."}</p>
<div className={"actions"}><a className={"btn"} href={"quote.html?p=29"}>{"Discuss a project"}</a><a href={"#rates"} className={"quiet"}>{"View pricing"}</a></div>
</div>
<Gallery label={"Logistics photos"} slides={[["Container terminal at sunset","url(\"editorial2.jpg\")","right bottom"],["Developer reviewing code","url(\"editorial1.jpg\")","left top"],["Colleagues planning a workflow","url(\"editorial0.jpg\")","right bottom"]]}/></div>
<section className={"wrap story"}><div><div className={"tag"}>{"Industry approach"}</div>
<h2>{"Visibility from pickup to delivery"}</h2><p>{"Maintain one job reference across collection, allocation and delivery. Show dispatchers which exceptions need attention."}</p>
</div>
<div><div className={"line"}><h3>{"Example engagement"}</h3><p>{"Record collection details, assign a vehicle and show the latest status to office staff."}</p>
</div>
<div className={"line"}><h3>{"Where to start"}</h3><p>{"Bring an anonymised example of your current process. We’ll use it to scope the Logistics system package and flag any custom work before quoting."}</p>
</div>
<div className={"line"}><h3>{"Measures to review"}</h3><p>{"Compare time spent on status calls and deliveries awaiting confirmation."}</p>
</div>
</div>
</section>
<section className={"wrap rates"} id={"rates"}><h2>{"Suggested starting point"}</h2><CardGrid><article data-cat={"Software"}><small>{"Software"}</small><h3>{"Logistics system"}</h3><strong>{"From R34,900"}</strong><p>{"Manage dispatch, job status and delivery records."}</p>
<a className={"btn"} href={"quote.html?p=29"}>{"Choose package"}</a></article>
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
<Section><h2>{"Logistics FAQs"}</h2><details><summary>{"Can customers check delivery progress?"}<SymbolIcon name="Plus" size={19}/></summary><p>{"A portal can display selected milestones against a job reference. Live tracking depends on access to your dispatch or fleet system."}</p>
</details>
<details><summary>{"How do payments work?"}<SymbolIcon name="Plus" size={19}/></summary><p>{"We ask for 50% to reserve the project, 30% at the agreed demonstration and 20% on acceptance."}</p>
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