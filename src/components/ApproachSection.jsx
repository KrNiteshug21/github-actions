function ApproachSection() {
  return (
    <section
      className="mx-auto w-[min(1120px,calc(100%-80px))] border-t border-line px-6 pb-[57px] pt-[65px] max-[850px]:w-[min(100%-48px,680px)] max-[620px]:w-[calc(100%-40px)] max-[620px]:px-0 max-[620px]:py-12"
      id="approach"
    >
      <p className="mb-0 text-[10px] font-bold tracking-[1.65px] text-[#75816f]">
        LESS NOISE, MORE YOU
      </p>
      <div className="mt-[22px] grid grid-cols-[1.2fr_.7fr] items-end gap-[70px] max-[850px]:grid-cols-[1fr_.8fr] max-[850px]:gap-[30px] max-[620px]:grid-cols-1 max-[620px]:gap-[17px]">
        <h2 className="m-0 font-display text-[clamp(29px,3.3vw,42px)] font-medium leading-[1.25] tracking-[-2px] max-[620px]:text-[clamp(29px,8vw,38px)]">
          Productivity isn’t about doing more.
          <br />
          <span className="font-normal italic tracking-[-1.8px] text-[#82976e] [font-family:Georgia,'Times_New_Roman',serif]">
            It’s about doing what counts.
          </span>
        </h2>
        <p className="mb-1 max-w-[370px] text-[13px] leading-[1.85] text-[#68736d]">
          Daylight helps you see the shape of your day, make room for your
          priorities, and remember that a good day is about more than a checked
          box.
        </p>
      </div>
    </section>
  )
}

export default ApproachSection
