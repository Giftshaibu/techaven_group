import React from 'react'
import { View } from 'react-native'
import {Gallery,ThemeButton,SymbolIcon,CardGrid,Section,Headline} from '../UI'
export default function Page(){return <><div className={"wrap mast"}><div><a className={"crumb"} href={"industries.html"}>{"Industries"}</a><Headline>{"Finance"}</Headline><p>{"Help prospective clients find the right financial service and arrange a consultation."}</p>
<div className={"actions"}><a className={"btn"} href={"quote.html?p=16"}>{"Discuss a project"}</a><a href={"#rates"} className={"quiet"}>{"View pricing"}</a></div>
</div>
<Gallery label={"Finance photos"} slides={[["Financial adviser reviewing reports","url(\"editorial3.jpg\")","left bottom"],["Consultant leading a boardroom meeting","url(\"editorial3.jpg\")","right top"],["Developer reviewing code","url(\"editorial1.jpg\")","left top"]]}/></div>
<section className={"wrap story"}><div><div className={"tag"}>{"Industry approach"}</div>
<h2>{"Keep sensitive records out of lead forms"}</h2><p>{"Collect only callback details and a service preference. Direct document exchange to your approved secure channel."}</p>
</div>
<div><div className={"line"}><h3>{"Example engagement"}</h3><p>{"An accounting practice can show its service fees, let visitors choose bookkeeping or tax support and route each appointment to the appropriate team. Sensitive records stay out of the public enquiry form."}</p>
</div>
<div className={"line"}><h3>{"Where to start"}</h3><p>{"Bring an anonymised example of your current process. We’ll use it to scope the Automated business package and flag any custom work before quoting."}</p>
</div>
<div className={"line"}><h3>{"Measures to review"}</h3><p>{"Test routing with fictional records and review consultations by service."}</p>
</div>
</div>
</section>
<section className={"wrap rates"} id={"rates"}><h2>{"Suggested starting point"}</h2><CardGrid><article data-cat={"Bundles"}><small>{"Bundles"}</small><h3>{"Automated business"}</h3><strong>{"From R17,900"}</strong><p>{"Business website with automated enquiry routing, a tracker and email alerts."}</p>
<a className={"btn"} href={"quote.html?p=16"}>{"Choose package"}</a></article>
</CardGrid>
<p>{"Launch rates for our first five signed projects. We confirm the scope and applicable taxes in writing. Hosting, subscriptions and media spend are separate."}</p>
<a className={"more"} href={"pricing.html"}>{"Compare all packages"}</a></section>
<Section><h2>{"Related services"}</h2><div className={"pair"}><a className={"entry"} href={"automation.html"}><div className={"editorial"} role={"img"} aria-label={"Colleagues planning a workflow"} style={{"backgroundImage":"url(\"editorial0.jpg\")","backgroundPositionX":"right","backgroundPositionY":"bottom"}}></div>
<div><h3>{"Business automation"}</h3><p>{"Route new enquiries, prepare quotes and keep your team informed."}</p>
</div>
</a><a className={"entry"} href={"software.html"}><div className={"editorial"} role={"img"} aria-label={"Developer reviewing code"} style={{"backgroundImage":"url(\"editorial1.jpg\")","backgroundPositionX":"left","backgroundPositionY":"top"}}></div>
<div><h3>{"Custom software"}</h3><p>{"Give staff and customers a shared place to manage jobs, stock and requests."}</p>
</div>
</a></div>
</Section>
<Section><h2>{"Finance FAQs"}</h2><details><summary>{"How do you handle sensitive financial documents?"}<SymbolIcon name="Plus" size={19}/></summary><p>{"Public forms should collect only callback details. We scope document exchange separately through your approved secure channel."}</p>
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