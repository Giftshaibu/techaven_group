import React from 'react'
import { View } from 'react-native'
import {Gallery,ThemeButton,SymbolIcon,CardGrid,Section,Headline} from '../UI'
export default function Page(){return <><div className={"wrap mast"}><div><a className={"crumb"} href={"industries.html"}>{"Industries"}</a><Headline>{"Tourism & hospitality"}</Headline><p>{"Make direct booking enquiries easier on mobile."}</p>
<div className={"actions"}><a className={"btn"} href={"quote.html?p=26"}>{"Discuss a project"}</a><a href={"#rates"} className={"quiet"}>{"View pricing"}</a></div>
</div>
<Gallery label={"Tourism & hospitality photos"} slides={[["Private safari lodge suite","url(\"editorial3.jpg\")","left top"],["Skincare storefront on a laptop","url(\"editorial0.jpg\")","right top"],["Contemporary coastal residence","url(\"editorial2.jpg\")","right top"]]}/></div>
<section className={"wrap story"}><div><div className={"tag"}>{"Industry approach"}</div>
<h2>{"Make direct stays easy to plan"}</h2><p>{"Pair room photography with occupancy, inclusions and seasonal conditions. Carry dates into the reservations conversation."}</p>
</div>
<div><div className={"line"}><h3>{"Example engagement"}</h3><p>{"Show room options and capture arrival dates, guest numbers and requests in one place."}</p>
</div>
<div className={"line"}><h3>{"Where to start"}</h3><p>{"Bring an anonymised example of your current process. We’ll use it to scope the Booking system package and flag any custom work before quoting."}</p>
</div>
<div className={"line"}><h3>{"Measures to review"}</h3><p>{"Review enquiries by room type, response times and confirmed stays."}</p>
</div>
</div>
</section>
<section className={"wrap rates"} id={"rates"}><h2>{"Suggested starting point"}</h2><CardGrid><article data-cat={"Software"}><small>{"Software"}</small><h3>{"Booking system"}</h3><strong>{"From R12,900"}</strong><p>{"Manage slots and confirmations for a single calendar."}</p>
<a className={"btn"} href={"quote.html?p=26"}>{"Choose package"}</a></article>
</CardGrid>
<p>{"Launch rates for our first five signed projects. We confirm the scope and applicable taxes in writing. Hosting, subscriptions and media spend are separate."}</p>
<a className={"more"} href={"pricing.html"}>{"Compare all packages"}</a></section>
<Section><h2>{"Related services"}</h2><div className={"pair"}><a className={"entry"} href={"websites.html"}><div className={"editorial"} role={"img"} aria-label={"Architectural website design review"} style={{"backgroundImage":"url(\"editorial0.jpg\")","backgroundPositionX":"left","backgroundPositionY":"top"}}></div>
<div><h3>{"Website development"}</h3><p>{"Turn mobile visits into quote requests with a fast, editable website."}</p>
</div>
</a><a className={"entry"} href={"meta.html"}><div className={"editorial"} role={"img"} aria-label={"Fragrance campaign production"} style={{"backgroundImage":"url(\"editorial1.jpg\")","backgroundPositionX":"right","backgroundPositionY":"bottom"}}></div>
<div><h3>{"Facebook & Instagram Ads"}</h3><p>{"Show nearby customers what your team can deliver."}</p>
</div>
</a></div>
</Section>
<Section><h2>{"Tourism & hospitality FAQs"}</h2><details><summary>{"Can guests book directly through our website?"}<SymbolIcon name="Plus" size={19}/></summary><p>{"We can connect an approved booking engine or capture date requests. Live room availability requires a compatible reservation system."}</p>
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