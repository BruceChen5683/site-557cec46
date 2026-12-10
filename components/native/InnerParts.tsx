import type {PageContent} from '@/lib/content';
import {Text} from './Reading';
export function Intro({content:c}:{content:PageContent}){return <section className="inner-intro"><div className="wrap"><h1>{c.h1}</h1><p><Text text={c.heroText}/></p>{!!c.ctas?.length&&<div className="links">{c.ctas.map(a=><a href={a.href} key={a.href} className={a.primary?'primary':undefined} data-cta={a.primary?'primary':'secondary'}>{a.label}</a>)}</div>}</div></section>}
export function Contents({content:c}:{content:PageContent}){return <aside className="contents"><ol>{c.sections.map(s=><li key={s.id}><a href={'#'+s.id}>{s.title}</a></li>)}</ol></aside>}
