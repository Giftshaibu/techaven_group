import React,{useEffect,useRef,useState} from 'react'
import {View,Text,Pressable,StyleSheet} from 'react-native'
import {Phone,Mail,Moon,Sun,ChevronLeft,ChevronRight,ChevronDown,Menu,MessageCircle,ArrowUp,Plus,FlaskConical,CodeXml,PanelsTopLeft,Workflow,ChartNoAxesCombined,BriefcaseBusiness,Globe,ExternalLink,Calculator,ShieldCheck} from 'lucide-react'
const icons={ChevronDown,Menu,MessageCircle,ArrowUp,Plus,FlaskConical,CodeXml,PanelsTopLeft,Workflow,ChartNoAxesCombined,BriefcaseBusiness,Globe,ExternalLink,Calculator,ShieldCheck}
export function SymbolIcon({name,size}){const Icon=icons[name];return <Icon size={size} strokeWidth={1.65} aria-hidden="true"/>}
const styles=StyleSheet.create({round:{width:42,height:42,flexShrink:0,borderRadius:22,alignItems:'center',justifyContent:'center'},counter:{fontSize:13,color:'#fff',minWidth:36,textAlign:'center'},label:{fontFamily:'inherit',fontSize:'inherit',lineHeight:'inherit',letterSpacing:'inherit',fontWeight:'inherit',color:'inherit'}})
export function ThemeButton(){
 const [dark,set]=useState(false)
 useEffect(()=>{const sync=()=>set(document.documentElement.dataset.theme==='dark');sync();window.addEventListener('themechange',sync);return()=>window.removeEventListener('themechange',sync)},[])
 return <Pressable nativeID="themeSwitch" accessibilityRole="button" accessibilityLabel={dark?'Switch to light mode':'Switch to dark mode'} style={styles.round} onPress={()=>window.chooseTheme(dark?'light':'dark')}>{dark?<Sun size={21}/>:<Moon size={21}/>}</Pressable>
}
export function Section({children}){return <View role="region" dataSet={{layout:'wrap'}}>{children}</View>}
export function CardGrid({children}){return <View dataSet={{layout:'grid'}}>{children}</View>}
export function Headline({children}){return <View role="heading"><Text style={styles.label}>{children}</Text></View>}
export function Gallery({slides,label}){
 const [index,set]=useState(0),start=useRef(),timer=useRef()
 const stop=()=>clearTimeout(timer.current)
 const move=n=>{stop();set(i=>(i+n+slides.length)%slides.length)}
 useEffect(()=>stop,[])
 const control=(Icon,n,title)=><Pressable accessibilityRole="button" accessibilityLabel={title} style={styles.round} onPress={()=>move(n)}><Icon size={19} color="white"/></Pressable>
 return <div className="gallery" role="group" aria-label={label} aria-roledescription="carousel" tabIndex={0}
 onMouseEnter={()=>{if(matchMedia('(hover:hover) and (prefers-reduced-motion:no-preference)').matches)timer.current=setTimeout(()=>move(1),550)}} onMouseLeave={stop} onFocus={stop}
 onKeyDown={ev=>{if(['ArrowLeft','ArrowRight'].includes(ev.key)){ev.preventDefault();move(ev.key==='ArrowLeft'?-1:1)}}}
 onTouchStart={ev=>start.current=ev.touches[0].clientX} onTouchEnd={ev=>{const dx=ev.changedTouches[0].clientX-start.current;if(Math.abs(dx)>45)move(dx<0?1:-1)}}>
 {slides.map(([alt,backgroundImage,backgroundPosition],i)=><div key={i} className="slide" aria-hidden={index!==i}><div className="editorial" role="img" aria-label={alt} style={{backgroundImage,backgroundPosition}}/></div>)}
 <div className="controls">{control(ChevronLeft,-1,'Previous image')}<Text style={styles.counter}>{index+1} / {slides.length}</Text>{control(ChevronRight,1,'Next image')}</div></div>
}

const contactEmail='techaven.help@gmail.com'
export function EmailLink(){return <a href={'mailto:'+contactEmail} style={{display:'inline-flex',alignItems:'center',gap:8,fontSize:16,maxWidth:'100%'}}><Mail size={19} strokeWidth={1.65} aria-hidden="true"/><span style={{overflowWrap:'anywhere'}}>{contactEmail}</span></a>}

export function ContactLines(){return <div className="ta-contact"><a href="https://wa.me/27605490381"><Phone size={19} strokeWidth={1.65} aria-hidden="true"/><span>+27 60 549 0381</span></a><EmailLink/></div>}
