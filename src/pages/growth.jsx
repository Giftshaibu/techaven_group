import React from 'react'
import { View } from 'react-native'
import {Gallery,ThemeButton,SymbolIcon,CardGrid,Section,Headline} from '../UI'
export default function Page(){return <><div className={"wrap mast"}><div><div className={"tag"}>{"Premium solutions"}</div>
<Headline>{"Growth+"}</Headline><p>{"Customer acquisition · From R39,900 · 4–6 weeks"}</p>
<div className={"actions"}><a className={"btn"} href={"consultation.html?service=Growth%2B"}>{"Request a proposal"}</a><a className={"quiet"} href={"pricing.html#premium"}>{"Compare packages"}</a></div>
</div>
<div className={"editorial"} role={"img"} aria-label={"Customer acquisition"} style={{"backgroundImage":"url(\"editorial0.jpg\")","backgroundPositionX":"left","backgroundPositionY":"bottom"}}></div>
</div>
<Section><h2>{"Included in this project"}</h2><p>{"Executive website, campaign landing page, Google and Meta launch, lead tracking, email follow-up and 30 days of campaign management."}</p>
<p>{"Timing starts after content, account access and scope approval. Hosting, licences, gateway fees and advertising spend are separate."}</p>
</Section>
<Section><h2>{"Payment milestones"}</h2><CardGrid><View role="article"><h3>{"Deposit"}</h3><p>{"40% · R15,960"}</p>
</View>
<View role="article"><h3>{"Design approval"}</h3><p>{"20% · R7,980"}</p>
</View>
<View role="article"><h3>{"Working demonstration"}</h3><p>{"30% · R11,970"}</p>
</View>
<View role="article"><h3>{"Final delivery"}</h3><p>{"10% · R3,990"}</p>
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