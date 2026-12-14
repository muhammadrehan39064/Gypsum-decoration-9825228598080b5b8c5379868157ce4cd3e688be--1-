import { englishGallery } from '@/data/en';
import Gallery from '@/components/gallery';
import { PageHeading, ContactSection } from '@/components/ui/elements';
import { pageMetadata } from '@/lib/metadata';
export const metadata = pageMetadata('Gypsum Board & Interior Gallery', 'Supplied gypsum board, ceiling, and wall installation photos, alongside clearly labelled reference concepts for inspiration.', '/gallery', 'en');
export default function GalleryPage(){return <><PageHeading locale="en" eyebrow="Gallery" title="A closer look. Room for ideas." description="Supplied installation and finishing photos alongside reference concepts for inspiration. Each image is clearly classified; an image alone does not establish project ownership or location."/><section className="container section section-first"><Gallery locale="en" images={englishGallery}/></section><ContactSection locale="en"/></>;}
