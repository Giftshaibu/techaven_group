import React from 'react'
import { View } from 'react-native'
import {Gallery,ThemeButton,SymbolIcon,CardGrid,Section,Headline} from '../UI'
export default function Page(){return <><div className={"wrap mast"}><div><div className={"tag"}>{"Premium solutions"}</div>
<Headline>{"Digital Transformation"}</Headline><p>{"Connected operations · From R89,900 · 8–12 weeks"}</p>
<div className={"actions"}><a className={"btn"} href={"consultation.html?service=Digital%20Transformation"}>{"Request a proposal"}</a><a className={"quiet"} href={"pricing.html#premium"}>{"Compare packages"}</a></div>
</div>
<div className={"editorial"} role={"img"} aria-label={"Connected operations"} style={{"backgroundImage":"url(\"editorial4.jpg\")","backgroundPositionX":"right","backgroundPositionY":"top"}}></div>
</div>
<Section><h2>{"Included in this project"}</h2><p>{"Corporate website, one internal workflow, client portal, invoicing, gateway integration, dashboard, staff training and 90 days of defect support."}</p>
<p>{"Timing starts after content, account access and scope approval. Hosting, licences, gateway fees and advertising spend are separate."}</p>
</Section>
<Section><h2>{"Payment milestones"}</h2><CardGrid><View role="article"><h3>{"Deposit"}</h3><p>{"40% · R35,960"}</p>
</View>
<View role="article"><h3>{"Design approval"}</h3><p>{"20% · R17,980"}</p>
</View>
<View role="article"><h3>{"Working demonstration"}</h3><p>{"30% · R26,970"}</p>
</View>
<View role="article"><h3>{"Final delivery"}</h3><p>{"10% · R8,990"}</p>
</View>
</CardGrid>
</Section>
<Section><h2>{"How we deliver"}</h2><CardGrid><View role="article"><h3>{"Discovery and scope"}</h3><p>{"We map the customer journey, agree on measures of success and confirm the cost of each milestone."}</p>
</View>
<View role="article"><h3>{"Design and development"}</h3><p>{"Review the layout before we build. Test the working version with your own team and request agreed revisions."}</p>
</View>
<View role="article"><h3>{"Launch and handover"}</h3><p>{"Approve the final checks, take control of your accounts and receive training and post-launch support."}</p>
</View>
</CardGrid>
</Section>
</>}