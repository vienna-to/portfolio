import SectionHeading from '@/components/layout/SectionHeading';
import Reveal from '@/components/layout/Reveal';
import CampaignCard from '@/components/cards/CampaignCard';
import { campaigns } from '@/data/campaigns';

const SIZES: Array<'sm' | 'md' | 'lg'> = ['md', 'sm', 'lg', 'md'];

export default function CampaignsSection() {
  return (
    <section
      id="campaigns"
      className="relative bg-cream py-24 lg:py-32 px-6 border-t border-ink/10"
    >
      <div className="mx-auto max-w-[1400px]">
        <Reveal>
          <SectionHeading kicker="02 / Marketing" backdrop="CAMPAIGNS">
            Campaigns &amp; Content
          </SectionHeading>
        </Reveal>

        <div className="columns-1 md:columns-2 lg:columns-3 gap-6 lg:gap-8 [column-fill:_balance]">
          {campaigns.map((campaign, i) => (
            <div key={i} className="break-inside-avoid mb-6 lg:mb-8">
              <Reveal delay={i * 0.06}>
                <CampaignCard campaign={campaign} size={SIZES[i % SIZES.length]} />
              </Reveal>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
