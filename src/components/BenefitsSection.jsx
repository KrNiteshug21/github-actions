const benefits = [
  {
    icon: '◷',
    iconClass: 'bg-[#eeebf4] text-[#81799b]',
    title: 'Make time for focus',
    description: 'Give your most meaningful work a little breathing room on the calendar.',
  },
  {
    icon: '✳',
    iconClass: 'bg-[#f7ede4] text-[#b98566]',
    title: 'Keep your day human',
    description: 'Leave space for breaks, small joys, and the things that make you feel good.',
  },
  {
    icon: '↗',
    iconClass: 'bg-[#edf1e6] text-[#71845e]',
    title: 'Notice your progress',
    description: 'Celebrate the steps you take, even when the whole list isn’t finished.',
  },
]

function BenefitCard({ icon, iconClass, title, description }) {
  return (
    <article className="min-h-[185px] rounded-[13px] border border-[#e8eae2] bg-white/50 px-[22px] py-[23px] max-[620px]:min-h-0 max-[620px]:p-5">
      <span
        className={`mb-5 grid size-[34px] place-items-center rounded-[10px] text-[17px] max-[620px]:mb-[15px] ${iconClass}`}
        aria-hidden="true"
      >
        {icon}
      </span>
      <h3 className="mb-2 font-display text-[15px] font-bold tracking-[-0.4px]">
        {title}
      </h3>
      <p className="mb-0 max-w-[280px] text-[11px] leading-[1.7] text-[#68736d]">
        {description}
      </p>
    </article>
  )
}

function BenefitsSection() {
  return (
    <section
      className="mx-auto grid w-[min(1120px,calc(100%-80px))] grid-cols-3 gap-[18px] pb-[86px] pt-[15px] max-[850px]:w-[min(100%-48px,680px)] max-[620px]:w-[calc(100%-40px)] max-[620px]:grid-cols-1 max-[620px]:gap-3 max-[620px]:pb-[58px] max-[620px]:pt-0"
      id="benefits"
    >
      {benefits.map((benefit) => (
        <BenefitCard key={benefit.title} {...benefit} />
      ))}
    </section>
  )
}

export default BenefitsSection
