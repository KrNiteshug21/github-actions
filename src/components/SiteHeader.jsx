import { useEffect, useRef, useState } from 'react'

function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false)
  const menuButtonRef = useRef(null)

  useEffect(() => {
    if (!menuOpen) return

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        setMenuOpen(false)
        menuButtonRef.current?.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [menuOpen])

  function closeMenu() {
    setMenuOpen(false)
  }

  return (
    <header className="relative z-10 mx-auto flex h-[88px] w-[min(1200px,calc(100%-80px))] items-center justify-between max-[850px]:w-[min(100%-48px,680px)] max-[620px]:h-[72px] max-[620px]:w-[calc(100%-40px)]">
      <a
        className="inline-flex items-center gap-[10px] font-display text-[21px] font-extrabold tracking-[-1.2px] text-ink"
        href="#home"
        aria-label="Daylight home"
      >
        <span className="grid size-[30px] place-items-center rounded-full bg-green text-[20px] font-normal italic text-white [font-family:Georgia,serif]">
          d
        </span>
        daylight
      </a>

      <button
        ref={menuButtonRef}
        className="hidden size-[42px] flex-col items-center justify-center gap-[5px] rounded-full border border-line bg-transparent max-[620px]:flex focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#82976e]"
        type="button"
        aria-expanded={menuOpen}
        aria-controls="primary-navigation"
        aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        onClick={() => setMenuOpen((isOpen) => !isOpen)}
      >
        <span
          className={`h-[1.5px] w-[15px] rounded-full bg-ink transition-transform ${menuOpen ? 'translate-y-[3.25px] rotate-45' : ''}`}
        />
        <span
          className={`h-[1.5px] w-[15px] rounded-full bg-ink transition-transform ${menuOpen ? '-translate-y-[3.25px] -rotate-45' : ''}`}
        />
      </button>

      <nav
        className={`flex items-center gap-[38px] text-[13px] font-semibold text-[#45514b] max-[620px]:absolute max-[620px]:left-0 max-[620px]:right-0 max-[620px]:top-[62px] max-[620px]:flex-col max-[620px]:items-stretch max-[620px]:gap-0 max-[620px]:rounded-[14px] max-[620px]:border max-[620px]:border-line max-[620px]:bg-[#fffefa] max-[620px]:p-[9px_16px_16px] max-[620px]:shadow-[0_14px_30px_rgba(44,58,46,0.1)] ${menuOpen ? 'max-[620px]:flex' : 'max-[620px]:hidden'}`}
        id="primary-navigation"
        aria-label="Main navigation"
      >
        <a
          className="transition-colors hover:text-[#829b72] max-[620px]:px-1 max-[620px]:py-[13px]"
          href="#approach"
          onClick={closeMenu}
        >
          Our approach
        </a>
        <a
          className="transition-colors hover:text-[#829b72] max-[620px]:px-1 max-[620px]:py-[13px]"
          href="#benefits"
          onClick={closeMenu}
        >
          Why Daylight
        </a>
        <a
          className="rounded-full border border-[#dfe3d9] px-[18px] py-3 text-ink transition-colors hover:text-[#829b72] max-[620px]:mt-[6px] max-[620px]:px-[14px]"
          href="#get-started"
          onClick={closeMenu}
        >
          Get started <span className="ml-2 text-[#789568]" aria-hidden="true">↗</span>
        </a>
      </nav>
    </header>
  )
}

export default SiteHeader
