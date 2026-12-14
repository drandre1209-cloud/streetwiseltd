import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import './globals.css';

export const metadata: Metadata = {
  title: { default: 'Streetwise Limited | GIS, Mapping & Visual Production', template: '%s | Streetwise Limited' },
  description: 'Streetwise Limited connects GIS, mapping, geospatial data, printing, branding and display solutions from Lusaka, Zambia.',
  keywords: ['GIS services Zambia','mapping services Lusaka','geospatial data capture','large-format printing Lusaka','custom map printing Zambia'],
  openGraph: { title:'Streetwise Limited', description:'From geographic information to finished visual products.', type:'website', siteName:'Streetwise Limited' },
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
 return <html lang="en"><body><header className="site-header"><Link href="/" className="brand"><Image src="/assets/images/streetwise-logo.jpg" alt="Streetwise Limited logo" width={82} height={78}/><span><b>STREETWISE</b><small>GIS · MAPPING · PRODUCTION</small></span></Link><nav><Link href="/">Home</Link><Link href="/solutions">Solutions</Link><Link href="/projects">Projects & contact</Link></nav><Link className="header-cta" href="/solutions#builder">Discuss a project <span>↗</span></Link></header>{children}<footer className="footer"><div><div className="eyebrow">STREETWISE LIMITED / LUSAKA, ZAMBIA</div><h2>Make information<br/><em>land.</em></h2></div><div className="footer-links"><Link href="/solutions">Explore solutions</Link><Link href="/projects">View projects</Link><span className="muted">Contact details to be confirmed by Streetwise.</span></div><div className="footer-bottom"><span>© Streetwise Limited</span><span>CAPTURE → ANALYSE → DESIGN → PRODUCE → DISPLAY</span></div></footer></body></html>;
}
