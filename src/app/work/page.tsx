import type { Metadata } from 'next';
import { ProjectShowcase } from '@/components/sections/ProjectShowcase';
import { CtaSection } from '@/components/sections/CtaSection';
import { Container } from '@/components/common/Container';
import { TextBlurReveal } from '@/components/animations/TextBlurReveal';

export const metadata: Metadata = {
  title: 'Work',
  description: 'Selected brand, product, and platform work from the Fyrnetic studio.',
};

export default function WorkPage() {
  return (
    <>
      <section className="relative flex h-screen flex-col justify-end overflow-hidden pb-12 sm:pb-16">
        <div className='fixed top-0 left-0 h-full w-full overflow-hidden'>
          <div className='absolute h-screen w-full top-0 left-0'>
            <figure>
              <video
                className="absolute inset-0 h-full w-full object-cover"
                autoPlay
                muted
                loop
                playsInline
                src="/videos/work-hero.mp4"
                aria-hidden="true"
              />
            </figure>
          </div>
        </div>

        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-5 h-24 sm:h-32 " />

        <Container className="relative z-10 flex flex-col gap-8 ">
          <TextBlurReveal
            as="span"
            immediate
            text="Work"
            className="text-xs font-bold uppercase lg:text-9xl"
          />
          <TextBlurReveal
            as="h1"
            immediate
            text={'Real Solutions.\nReal Impact.'}
            className="font-display max-w-5xl text-5xl leading-[1.05] font-medium sm:text-7xl lg:text-8xl text-bold"
          />
          <TextBlurReveal
            as="p"
            immediate
            delay={0.4}
            text="A look at the brands, products, and platforms we've helped shape."
            className="max-w-xxl text-xl leading-relaxed"
          />
        </Container>
      </section>

      <ProjectShowcase />
      <CtaSection />
    </>
  );
}
