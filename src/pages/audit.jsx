import React from 'react'
import { View } from 'react-native'
import {Gallery,ThemeButton,SymbolIcon,CardGrid,Section,Headline} from '../UI'
export default function Page(){return <><div className={"intro wrap"}><div className={"tag"}>{"Free self-assessment"}</div>
<Headline>{"Check your website"}</Headline><p>{"Tick each task you can complete. This checklist runs in your browser."}</p>
</div>
<Section><h2>{"Mobile website check"}</h2><label><input type={"checkbox"}/>{" Read the homepage without zooming"}</label><label><input type={"checkbox"}/>{" Find the service area and prices"}</label><label><input type={"checkbox"}/>{" Send a test enquiry successfully"}</label><label><input type={"checkbox"}/>{" Receive a notification in the right inbox"}</label><label><input type={"checkbox"}/>{" Identify the source of an enquiry"}</label><h3 id={"score"}></h3><a className={"btn"} href={"quote.html?p=2"}>{"Plan improvements"}</a></Section>
</>}