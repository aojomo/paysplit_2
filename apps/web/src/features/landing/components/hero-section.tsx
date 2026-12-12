import Image from 'next/image';

export function HeroSection() {
  return (
    <section
      aria-labelledby="landing-title"
      className="relative flex min-h-[calc(100svh-56px)] flex-1 items-start overflow-hidden bg-[image:var(--landing-hero-background)] px-6 pb-8 pt-1 min-[500px]:min-h-[calc(100svh-36px)] min-[500px]:px-8 min-[768px]:min-h-[calc(100svh-64px)] min-[768px]:px-10 min-[900px]:min-h-0 min-[900px]:px-[clamp(32px,4.3vw,64px)]"
      id="home"
    >
      <Image
        alt="Laptop displaying the PaySplit salary allocation dashboard"
        className="pointer-events-none absolute bottom-[-5%] right-[-6%] z-0 h-auto w-[104%] max-w-none object-contain motion-safe:animate-landing-enter max-[499px]:bottom-[12%] max-[499px]:right-[-18vw] max-[499px]:w-[min(142vw,620px)] min-[500px]:max-[899px]:bottom-[5%] min-[500px]:max-[899px]:right-[-13%] min-[500px]:max-[899px]:w-[116%]"
        height={801}
        priority
        sizes="(max-width: 499px) 142vw, (max-width: 899px) 116vw, 1000px"
        src="/images/bg-hero-macbook.svg"
        width={1360}
      />

      <div className="relative z-10 mt-[clamp(72px,13vh,112px)] w-full max-w-[420px] motion-safe:animate-landing-enter [animation-delay:100ms] max-[499px]:mt-[clamp(72px,12vh,104px)] min-[500px]:max-[899px]:mt-[clamp(64px,12vh,110px)] min-[500px]:max-[899px]:w-[58%] min-[900px]:mt-[clamp(48px,19vh,170px)] min-[900px]:w-[48%] min-[900px]:max-w-[560px]">
        <h1
          className="font-arimo text-[clamp(2rem,8.6vw,3rem)] font-normal leading-[0.98] tracking-[-0.04em] text-white min-[500px]:max-[899px]:text-[clamp(2.5rem,6vw,3.5rem)] min-[900px]:text-[clamp(3.25rem,4.8vw,4.5rem)] min-[900px]:leading-[0.91] min-[900px]:tracking-[-0.035em]"
          id="landing-title"
        >
          We automate
          <br />
          salary partitions
          <br />
          that ignite
          <br />
          financial clarity.
        </h1>

        <Image
          alt=""
          aria-hidden="true"
          className="mt-5 h-auto w-[min(100%,280px)] motion-safe:animate-landing-enter [animation-delay:220ms] min-[500px]:max-[899px]:mt-6 min-[500px]:max-[899px]:w-[240px] min-[900px]:mt-8 min-[900px]:w-[clamp(200px,26vw,360px)]"
          height={59}
          src="/images/mobile-app-download.svg"
          width={360}
        />
      </div>
    </section>
  );
}
