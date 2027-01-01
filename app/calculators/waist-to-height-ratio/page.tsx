import { pageMetadata } from '@/lib/seo';
import { calculators } from '@/lib/calculators';
import MeasurePage from '../MeasurePage';

export const dynamic = 'force-dynamic';
const { name, summary, path } = calculators.waist;
export const metadata = pageMetadata(name, summary, path);

export default function Page() {
  return <MeasurePage kind="waist"/>;
}
