import type {NativeRouteProps} from './registry';
import {SiteHeader,SiteFooter} from '../site/SiteChrome';
import {Intro,Contents} from './InnerParts';
import {ReadingSection} from './Reading';
export default function ZhuangziRumenPage({route,config,content}:NativeRouteProps){return <><SiteHeader config={config} currentPath={route.path}/><main id="main-content" className="inner indexed"><Intro content={content}/><div className="wrap article-grid"><Contents content={content}/><article>{content.sections.map(s=><ReadingSection key={s.id} s={s}/>)}</article></div></main><SiteFooter config={config}/></>}
