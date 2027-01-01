import { pageMetadata, SITE_ORIGIN } from '@/lib/seo';
import { calculators } from '@/lib/calculators';
import MeasurePage from '../MeasurePage';

export const dynamic = 'force-dynamic';
const { name, summary, path, image } = calculators.protein;
const img = { url: `${SITE_ORIGIN}${image}`, width: 1200, height: 675, alt: `${name} — US RDA and PROT-AGE 65+ bands` };
export const metadata = pageMetadata(name, summary, path, {
  openGraph: { images: [img] },
  twitter: { card: 'summary_large_image', images: [img] },
});

export default function Page() {
  return <MeasurePage kind="protein"/>;
}
