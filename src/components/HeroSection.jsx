function DayPlanCard() {
  return (
    <div className="relative z-[1] w-[min(370px,78%)] rotate-[-2deg] rounded-2xl border border-white/80 bg-[#fffffc]/95 px-[26px] pb-5 pt-[26px] shadow-[0_18px_55px_rgba(53,69,53,0.12)] max-[850px]:w-[84%] max-[850px]:px-[17px] max-[850px]:py-5 max-[620px]:w-[min(370px,82%)] max-[620px]:px-[22px] max-[620px]:pb-[19px]">
      <div className="mb-[25px] flex items-start justify-between">
        <div>
          <p className="mb-[9px] text-[8px] font-bold tracking-[1.3px] text-[#96a092]">
            YOUR DAY, AT A GLANCE
          </p>
          <h2 className="m-0 font-display text-xl font-semibold tracking-[-0.8px]">
            Start with one thing.
          </h2>
        </div>
        <span className="text-[23px] text-[#a6b981]" aria-hidden="true">✳</span>
      </div>

      <div className="flex items-center gap-[11px]">
        <span
          className="grid size-[22px] shrink-0 place-items-center rounded-[7px] bg-[#83966d] text-xs text-white"
          aria-hidden="true"
        >
          ✓
        </span>
        <div>
          <strong className="mb-[5px] block text-[11px] font-bold">Make space to think</strong>
          <small className="block text-[9px] text-[#919990]">Focus time · 9:00 – 10:30</small>
        </div>
        <span className="ml-auto rounded-[5px] bg-[#f0f3e8] px-[7px] py-1.5 text-[7px] font-bold tracking-[0.6px] text-[#758268]">
          JUST YOU
        </span>
      </div>

      <div className="my-[18px] h-px bg-[#edf0e9]" />

      <div className="flex items-center gap-[11px]">
        <span className="size-2 shrink-0 rounded-full bg-[#e9b78c]" />
        <div>
          <strong className="mb-[5px] block text-[11px] font-bold">A proper lunch break</strong>
          <small className="block text-[9px] text-[#919990]">Step away from your desk</small>
        </div>
      </div>

      <div className="mt-[21px] rounded-lg bg-[#f4f5ee] px-3 py-[11px] text-[9px] text-[#6b795f]">
        <span className="mr-[7px] text-[#9bab7d]" aria-hidden="true">✦</span>
        You don&apos;t have to do it all today.
      </div>
    </div>
  )
}

function DayIllustration() {
  return (
    <div
      className="relative grid min-h-[425px] place-items-center overflow-hidden rounded-[48%] bg-[#e9eddf] max-[850px]:min-h-[370px] max-[620px]:min-h-[390px]"
      aria-label="Illustration of a thoughtfully planned day"
    >
      <div className="absolute size-[430px] rounded-full border border-[rgba(112,132,98,0.16)]" />
      <div className="absolute size-[350px] rounded-full border border-[rgba(112,132,98,0.16)]" />
      <div className="absolute size-[250px] rounded-full border border-[rgba(112,132,98,0.18)]" />
      <div className="absolute size-[170px] rounded-full border border-[rgba(112,132,98,0.12)]" />
      <div className="absolute right-[72px] top-[54px] size-[76px] rounded-full bg-[#f2c983] shadow-[0_0_50px_rgba(238,197,126,0.55)]" />

      <div className="absolute left-[12%] top-10 z-[1] flex w-[76%] justify-between text-[8px] font-bold tracking-[1.3px] text-[#7d8b77]">
        <span>MONDAY, MAY 20</span>
        <span className="text-[15px] text-[#d3a75f]" aria-hidden="true">☀</span>
      </div>

      <DayPlanCard />

      <div className="absolute bottom-9 left-[12%] z-[1] flex w-[76%] justify-between text-[8px] font-bold tracking-[1.3px] text-[#7d8b77]">
        A DAY THAT FEELS LIKE YOURS <span aria-hidden="true">↗</span>
      </div>

      <div className="absolute bottom-[105px] right-[2%] z-[2] rotate-[4deg] rounded-[9px] border border-white/85 bg-white px-[14px] py-[11px] text-[10px] font-semibold text-[#526454] shadow-[0_8px_20px_rgba(53,69,53,0.1)] max-[850px]:right-0 max-[620px]:right-[2%]">
        <span className="mr-[5px] text-[#9bab7d]" aria-hidden="true">☁</span>
        Take a breath
      </div>
    </div>
  )
}

function HeroSection() {
  return (
    <section
      className="mx-auto grid min-h-[570px] w-[min(1200px,calc(100%-80px))] grid-cols-[1fr_.94fr] items-center gap-12 pb-[74px] pt-12 max-[850px]:w-[min(100%-48px,680px)] max-[850px]:grid-cols-[1fr_.9fr] max-[850px]:gap-5 max-[620px]:w-[calc(100%-40px)] max-[620px]:grid-cols-1 max-[620px]:gap-[43px] max-[620px]:pb-[60px] max-[620px]:pt-[46px]"
      id="home"
    >
      <div className="pl-6 pt-1.5 max-[850px]:pl-0 max-[620px]:p-0">
        <p className="mb-0 flex items-center gap-[9px] text-[10px] font-bold tracking-[1.65px] text-[#75816f]">
          <span className="size-[7px] shrink-0 rounded-full bg-[#a4b67d]" />
          A little more breathing room
        </p>
        <h1 className="mb-5 mt-[23px] max-w-[600px] font-display text-[clamp(48px,5.5vw,72px)] font-medium leading-[1.08] tracking-[-5px] max-[850px]:text-[clamp(46px,7vw,62px)] max-[850px]:tracking-[-3.5px] max-[620px]:max-w-[480px] max-[620px]:text-[clamp(49px,12vw,66px)] max-[620px]:tracking-[-3.9px]">
          Make room for{' '}
          <span className="font-normal italic tracking-[-3.8px] text-[#82976e] [font-family:Georgia,'Times_New_Roman',serif]">
            what matters.
          </span>
        </h1>
        <p className="mb-7 max-w-[430px] text-[15px] leading-[1.8] text-[#68736d] max-[620px]:text-sm">
          A calmer way to plan your day, focus on the good stuff, and leave work
          feeling like you got somewhere.
        </p>
        <div className="flex items-center gap-[25px]">
          <a
            className="inline-flex min-h-[49px] items-center justify-center gap-[22px] rounded-full bg-green px-[21px] text-xs font-bold text-white transition duration-150 hover:-translate-y-0.5 hover:bg-[#23392f] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#82976e]"
            href="#get-started"
          >
            Find your focus <span className="text-base" aria-hidden="true">→</span>
          </a>
          <a
            className="text-xs font-semibold text-[#526057] transition-colors hover:text-[#829b72] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#82976e]"
            href="#approach"
          >
            See how it works
          </a>
        </div>
        <div className="mt-[43px] flex items-center gap-[14px] max-[620px]:mt-[31px]">
          <div className="flex pl-1" aria-hidden="true">
            <span className="-ml-1 grid size-[29px] place-items-center rounded-full border-2 border-paper bg-[#bd8b71] text-[9px] font-bold text-white">J</span>
            <span className="-ml-1 grid size-[29px] place-items-center rounded-full border-2 border-paper bg-[#758b78] text-[9px] font-bold text-white">M</span>
            <span className="-ml-1 grid size-[29px] place-items-center rounded-full border-2 border-paper bg-[#a8a16c] text-[9px] font-bold text-white">A</span>
          </div>
          <p className="mb-0 text-[10px] leading-[1.7] text-[#879089]">
            <strong className="text-[11px] text-[#4a574f]">A gentler kind of productive.</strong>
            <br />
            Made for real life, not just your to-do list.
          </p>
        </div>
      </div>

      <DayIllustration />
    </section>
  )
}

export default HeroSection
