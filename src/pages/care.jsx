import React from 'react'
import { View } from 'react-native'
import {Gallery,ThemeButton,SymbolIcon,CardGrid,Section,Headline} from '../UI'
export default function Page(){return <><div className={"wrap mast"}><div><a className={"crumb"} href={"solutions.html"}>{"Services"}</a><Headline>{"Website maintenance"}</Headline><p>{"Keep your site updated with backup checks and a plain-language report."}</p>
<div className={"actions"}><a className={"btn"} href={"quote.html?p=14"}>{"Discuss a project"}</a><a href={"#rates"} className={"quiet"}>{"View pricing"}</a></div>
</div>
<Gallery label={"Website maintenance photos"} slides={[["Server cabinets","url(\"editorial1.jpg\")","right top"],["Developer reviewing code","url(\"editorial1.jpg\")","left top"],["Architectural website design review","url(\"editorial0.jpg\")","left top"]]}/></div>
<section className={"wrap story"}><div><div className={"tag"}>{"Project approach"}</div>
<h2>{"A maintenance record you can review"}</h2><p>{"Agree who approves disruptive changes, how backups are checked and which repairs need separate approval."}</p>
</div>
<div><div className={"line"}><h3>{"Delivery"}</h3><p>{"We first review your platform, plugins and backup access. Care is optional and subject to capacity."}</p>
</div>
<div className={"line"}><h3>{"Before kickoff"}</h3><p>{"Content changes, hosting, emergency response and incident recovery require separate agreement."}</p>
</div>
<div className={"line"}><h3>{"How to assess the work"}</h3><p>{"Review the monthly log for updates, backup evidence and open issues."}</p>
</div>
</div>
</section>
<section className={"wrap rates"} id={"rates"}><h2>{"Packages and pricing"}</h2><CardGrid><article data-cat={"Care"}><small>{"Care"}</small><h3>{"Website care"}</h3><strong>{"From R599 / month"}</strong><p>{"Monthly updates, backup checks and a maintenance summary for one compatible site. Subject to technical review and availability."}</p>
<a className={"btn"} href={"quote.html?p=14"}>{"Check availability"}</a></article>
</CardGrid>
<p>{"Launch rates for our first five signed projects. We confirm the scope and applicable taxes in writing. Hosting, subscriptions and media spend are separate."}</p>
<a className={"more"} href={"pricing.html"}>{"Compare all packages"}</a></section>
<Section><h2>{"Related services"}</h2><div className={"pair"}><a className={"entry"} href={"websites.html"}><div className={"editorial"} role={"img"} aria-label={"Architectural website design review"} style={{"backgroundImage":"url(\"editorial0.jpg\")","backgroundPositionX":"left","backgroundPositionY":"top"}}></div>
<div><h3>{"Website development"}</h3><p>{"Turn mobile visits into quote requests with a fast, editable website."}</p>
</div>
</a><a className={"entry"} href={"software.html"}><div className={"editorial"} role={"img"} aria-label={"Developer reviewing code"} style={{"backgroundImage":"url(\"editorial1.jpg\")","backgroundPositionX":"left","backgroundPositionY":"top"}}></div>
<div><h3>{"Custom software"}</h3><p>{"Give staff and customers a shared place to manage jobs, stock and requests."}</p>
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