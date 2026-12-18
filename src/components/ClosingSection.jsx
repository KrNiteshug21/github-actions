function ClosingSection() {
  return (
    <section
      className="relative mx-auto flex min-h-61.25 w-[min(1120px,calc(100%-80px))] items-center justify-between overflow-hidden rounded-[18px] bg-green px-14.5 py-10.75 text-white max-[850px]:w-[min(100%-48px,680px)] max-[620px]:w-[calc(100%-40px)] max-[620px]:min-h-67.5 max-[620px]:flex-col max-[620px]:items-start max-[620px]:justify-center max-[620px]:gap-5.5 max-[620px]:px-7 max-[620px]:py-8.5"
      id="get-started"
    >
      <div>
        <p className="mb-4 text-[10px] font-bold tracking-[1.65px] text-[#c5d0b1]">
          YOUR DAY IS YOURS
        </p>
        <h2 className="relative z-1 m-0 font-display text-[34px] font-medium leading-tight tracking-[-2px] max-[620px]:text-[31px]">
          A little more daylight
          <br />
          goes a long way.
        </h2>
      </div>
      <a
        className="relative z-1 inline-flex min-h-12.25 items-center justify-center gap-5.5 rounded-full bg-[#f5f5ec] px-5.25 text-xs font-bold text-green transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
        href="#home"
      >
        Start with today <span aria-hidden="true">→</span>
      </a>
      <span
        className="absolute -bottom-20.5 right-[27%] text-[300px] leading-none text-[rgba(230,235,213,0.08)] max-[620px]:-bottom-21.25 max-[620px]:-right-10"
        aria-hidden="true"
      >
        ✳
      </span>
    </section>
  )
}

export default ClosingSection
