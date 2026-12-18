function SiteFooter() {
  return (
    <footer className="mx-auto flex min-h-[110px] w-[min(1200px,calc(100%-80px))] items-center justify-between text-[10px] text-[#78827a] max-[850px]:w-[min(100%-48px,680px)] max-[620px]:w-[calc(100%-40px)] max-[620px]:min-h-[125px] max-[620px]:flex-wrap max-[620px]:gap-2 max-[620px]:py-[23px]">
      <a
        className="inline-flex items-center gap-[10px] font-display text-[17px] font-extrabold tracking-[-1.2px] text-ink"
        href="#home"
      >
        <span className="grid size-[25px] place-items-center rounded-full bg-green text-[17px] font-normal italic text-white [font-family:Georgia,serif]">
          d
        </span>
        daylight
      </a>
      <p className="mb-0 max-[620px]:order-1 max-[620px]:w-full">
        Make room for what matters.
      </p>
      <span className="text-[#8b948d]">© {new Date().getFullYear()} Daylight</span>
    </footer>
  )
}

export default SiteFooter
