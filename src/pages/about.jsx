import React from 'react'
import { View } from 'react-native'
import {Gallery,ThemeButton,SymbolIcon,CardGrid,Section,Headline} from '../UI'
export default function Page(){return <><div className={"intro wrap"}><div className={"tag"}>{"About Techaven Group"}</div>
<Headline>{"A South African digital agency"}</Headline><p>{"We help growing businesses attract customers and manage the work that follows. Our remote team brings website development, advertising and software into one project plan."}</p>
</div>
<Section><h2>{"Company profile"}</h2><CardGrid><View role="article"><h3>{"Our mission"}</h3><p>{"Make professional technology accessible through clear prices, practical advice and dependable delivery."}</p>
</View>
<View role="article"><h3>{"Our vision"}</h3><p>{"Help African businesses grow with tools they can understand, own and improve."}</p>
</View>
<View role="article"><h3>{"Our values"}</h3><p>{"We explain costs up front, protect client access and measure results against agreed goals."}</p>
</View>
</CardGrid>
<p><a className={"btn"} href={"profile.html"}>{"Open printable company profile"}</a></p>
</Section>
<Section><h2>{"Your project team"}</h2><p>{"Our commercial lead handles scope, feedback and campaign reporting. Our technical lead handles design, development, testing and handover. We confirm your contacts at kickoff."}</p>
</Section>
<Section><h2>{"Our process"}</h2><CardGrid><View role="article"><h3>{"Agree the scope"}</h3><p>{"We confirm deliverables, milestones, costs and the test that shows each feature works."}</p>
</View>
<View role="article"><h3>{"Review the build"}</h3><p>{"See a working version, give feedback and test the tasks that matter to your team."}</p>
</View>
<View role="article"><h3>{"Take control"}</h3><p>{"Receive your account access, a walkthrough and 30 days of defect support."}</p>
</View>
</CardGrid>
</Section>
<Section><h2>{"Selected projects"}</h2><a className={"btn"} href={"work.html"}>{"Explore our demonstrations"}</a></Section>
<Section><h2>{"Insights"}</h2><a className={"btn"} href={"resources.html"}>{"Read our guides"}</a></Section>
</>}