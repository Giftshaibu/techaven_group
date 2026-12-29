import React from 'react'
import { View } from 'react-native'
import {Gallery,ThemeButton,SymbolIcon,CardGrid,Section,Headline} from '../UI'
export default function Page(){return <><div className={"wrap mast"}><div><a className={"crumb"} href={"industries.html"}>{"Industries"}</a><Headline>{"E-commerce"}</Headline><p>{"Take customers from product discovery to a confirmed order."}</p>
<div className={"actions"}><a className={"btn"} href={"quote.html?p=4"}>{"Discuss a project"}</a><a href={"#rates"} className={"quiet"}>{"View pricing"}</a></div>
</div>
<Gallery label={"E-commerce photos"} slides={[["Boutique owner packing an order","url(\"editorial3.jpg\")","right bottom"],["Skincare storefront on a laptop","url(\"editorial0.jpg\")","right top"],["Fragrance campaign production","url(\"editorial1.jpg\")","right bottom"]]}/></div>
<section className={"wrap story"}><div><div className={"tag"}>{"Industry approach"}</div>
<h2>{"Care for the order after checkout"}</h2><p>{"Align stock levels, catalogue details and fulfilment messages. Explain delivery and returns before payment."}</p>
</div>
<div><div className={"line"}><h3>{"Example engagement"}</h3><p>{"A homeware retailer can publish stock levels, collect payment through an approved gateway and send an order confirmation with delivery details."}</p>
</div>
<div className={"line"}><h3>{"Where to start"}</h3><p>{"Bring an anonymised example of your current process. We’ll use it to scope the Online retail package and flag any custom work before quoting."}</p>
</div>
<div className={"line"}><h3>{"Measures to review"}</h3><p>{"Review completed checkouts, processing times and common delivery questions."}</p>
</div>
</div>
</section>
<section className={"wrap rates"} id={"rates"}><h2>{"Suggested starting point"}</h2><CardGrid><article data-cat={"Stores"}><small>{"Stores"}</small><h3>{"Online retail"}</h3><strong>{"From R19,900"}</strong><p>{"Up to ten pages, 20 simple products, one gateway, one delivery rule, inventory, order emails, checkout testing and training."}</p>
<a className={"btn"} href={"quote.html?p=4"}>{"Choose package"}</a></article>
</CardGrid>
<p>{"Launch rates for our first five signed projects. We confirm the scope and applicable taxes in writing. Hosting, subscriptions and media spend are separate."}</p>
<a className={"more"} href={"pricing.html"}>{"Compare all packages"}</a></section>
<Section><h2>{"Related services"}</h2><div className={"pair"}><a className={"entry"} href={"stores.html"}><div className={"editorial"} role={"img"} aria-label={"Skincare storefront on a laptop"} style={{"backgroundImage":"url(\"editorial0.jpg\")","backgroundPositionX":"right","backgroundPositionY":"top"}}></div>
<div><h3>{"E-commerce"}</h3><p>{"Take orders online with a catalogue, secure checkout and stock tracking."}</p>
</div>
</a><a className={"entry"} href={"meta.html"}><div className={"editorial"} role={"img"} aria-label={"Fragrance campaign production"} style={{"backgroundImage":"url(\"editorial1.jpg\")","backgroundPositionX":"right","backgroundPositionY":"bottom"}}></div>
<div><h3>{"Facebook & Instagram Ads"}</h3><p>{"Show nearby customers what your team can deliver."}</p>
</div>
</a></div>
</Section>
<Section><h2>{"E-commerce FAQs"}</h2><details><summary>{"Can our shop sync inventory and online orders?"}<SymbolIcon name="Plus" size={19}/></summary><p>{"We review your stock system and catalogue first. Compatible systems can share availability, orders and fulfilment updates."}</p>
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