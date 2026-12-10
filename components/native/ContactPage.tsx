import type {NativeRouteProps} from './registry';
import {SiteHeader,SiteFooter} from '../site/SiteChrome';
import {Intro,Contents} from './InnerParts';
import {ReadingSection,Questions} from './Reading';
import {uiStringsFor} from '@/lib/ui-strings';
import {ContactForm} from './ContactForm';
export default function ContactPage({route,config,content}:NativeRouteProps){const t=uiStringsFor(config.language);return <><SiteHeader config={config} currentPath={route.path}/><main id="main-content" className="inner contact"><Intro content={content}/><div className="wrap article-grid"><ContactForm t={t}/><article>{content.sections.map(s=><ReadingSection key={s.id} s={s}/>)}<Questions content={content} label={t.questions}/></article></div></main><SiteFooter config={config}/></>}
