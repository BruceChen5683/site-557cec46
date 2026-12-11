import type {NativeRouteProps} from './registry';
import {SiteHeader,SiteFooter} from '../site/SiteChrome';
import {Intro,Contents} from './InnerParts';
import {ReadingSection,Questions} from './Reading';
import {uiStringsFor} from '@/lib/ui-strings';
export default function DaojiaSixiangPage({route,config,content}:NativeRouteProps){const t=uiStringsFor(config.language);return <><SiteHeader config={config} currentPath={route.path}/><main id="main-content" className="inner indexed"><Intro content={content}/><div className="wrap article-grid"><Contents content={content}/><article>{content.sections.map(s=><ReadingSection key={s.id} s={s}/>)}<Questions content={content} label={t.questions}/></article></div></main><SiteFooter config={config}/></>}
