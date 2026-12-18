function ApproachSection() {
  return (
    <section
      className="mx-auto w-[min(1120px,calc(100%-80px))] border-t border-line px-6 pb-14.25 pt-16.25 max-[850px]:w-[min(100%-48px,680px)] max-[620px]:w-[calc(100%-40px)] max-[620px]:px-0 max-[620px]:py-12"
      id="approach"
    >
      <p className="mb-0 text-[10px] font-bold tracking-[1.65px] text-[#75816f]">
        LESS NOISE, MORE YOU
      </p>
      <div className="mt-5.5 grid grid-cols-[1.2fr_.7fr] items-end gap-17.5 max-[850px]:grid-cols-[1fr_.8fr] max-[850px]:gap-7.5 max-[620px]:grid-cols-1 max-[620px]:gap-4.25">
        <h2 className="m-0 font-display text-[clamp(29px,3.3vw,42px)] font-medium leading-tight tracking-[-2px] max-[620px]:text-[clamp(29px,8vw,38px)]">
          {"Productivity isn’t about doing more."}
          <br />
          <span className="font-normal italic tracking-[-1.8px] text-[#82976e] [font-family:Georgia,'Times_New_Roman',serif]">
            {"It’s about doing what counts."}
          </span>
        </h2>
        <p className="mb-1 max-w-92.5 text-[13px] leading-[1.85] text-[#68736d]">
          Daylight helps you see the shape of your day, make room for your
          priorities, and remember that a good day is about more than a checked
          box.
        </p>
      </div>
    </section>
  )
}

export default ApproachSection
