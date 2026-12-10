'use client';
import {usePathname} from 'next/navigation';
import type {SiteConfig} from '@/lib/site-config';
import {uiStringsFor} from '@/lib/ui-strings';
import {Header,Footer} from '../Layout';
export function SiteHeader({config,currentPath}:{config:SiteConfig,currentPath?:string}){const t=uiStringsFor(config.language);const pathname=usePathname() || currentPath;const nav=[...config.nav,...(config.footerGroups ?? []).flatMap(g=>g.links).filter(l=>['/daojia-sixiang/','/daojia-yu-ruijia/','/yanjiu-mulu/'].includes(l.href)&&!config.nav.some(n=>n.href===l.href))];return <><a className="skip-link" href="#main-content">{t.skip}</a><Header menuLabel={t.menu} brand={<a className="wordmark" href="/"><img src={config.brandLogo||'/brand/logo.svg'} alt="" width="38" height="38"/>{t.brand}</a>} links={nav.map(l=><a key={l.href} href={l.href} aria-current={pathname?.replace(/\/$/,'')===l.href.replace(/\/$/,'')?'page':undefined}>{l.label}</a>)}/></>}
export function SiteFooter({config}:{config:SiteConfig}){const t=uiStringsFor(config.language);return <Footer smallprint={<><span>© 2026 {t.brand}　{config.footerNote}</span><a href="https://shipsite.ai">{t.credit}</a></>}>{(config.footerGroups ?? []).map(g=><div key={g.title}><h2>{g.title}</h2>{g.links.map(l=><a key={l.href} href={l.href}>{l.label}</a>)}</div>)}</Footer>}
