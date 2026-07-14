import { useState } from "react";

function scrollTo(id: string, closeDrawer?: () => void) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  closeDrawer?.();
}

const NAV_LINKS = [
  { label: "About",      id: "about"      },
  { label: "Projects",   id: "projects"   },
  { label: "Experience", id: "experience" },
  { label: "Contact me", id: "contact"    },
];

export default function NavBar() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-[100] p-2 pointer-events-none">
        <nav className="pointer-events-auto flex items-center justify-between px-[18px] py-[10px] bg-[rgba(17,17,17,0.82)] backdrop-blur-[20px] border border-white/10 rounded-full max-w-[820px] mx-auto gap-4">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#a78bfa] to-[#f0abfc] flex items-center justify-center text-[11px] font-bold text-white shrink-0">MP</div>

          {/* Desktop links */}
          <ul className="hidden sm:flex items-center gap-0.5 flex-1 justify-center">
            {NAV_LINKS.map(({ label, id }) => (
              <li key={id}>
                <a onClick={() => scrollTo(id)} className="block px-[14px] py-1.5 rounded-full text-sm text-white/55 transition-all duration-[180ms] cursor-pointer whitespace-nowrap hover:text-white hover:bg-white/[0.07]">
                  {label}
                </a>
              </li>
            ))}
          </ul>

          {/* Hamburger — mobile only */}
          <button
            className="sm:hidden pointer-events-auto flex flex-col justify-center items-center w-8 gap-[5px] shrink-0"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
          >
            <span className="block w-5 h-[1.5px] bg-white/70 rounded-full" />
            <span className="block w-5 h-[1.5px] bg-white/70 rounded-full" />
            <span className="block w-5 h-[1.5px] bg-white/70 rounded-full" />
          </button>

          <a
            href="/marcelino_pozo_resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:block px-4 py-1.5 rounded-full border border-white/15 text-white/70 font-medium text-xs hover:border-[#a78bfa] hover:text-[#a78bfa] transition-colors duration-200 whitespace-nowrap shrink-0"
          >
            Resume
          </a>
        </nav>
      </header>

      {/* Backdrop */}
      <div
        className={`fixed inset-0 z-[150] bg-black/100 backdrop-blur-sm transition-opacity duration-300 sm:hidden ${open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}
        onClick={() => setOpen(false)}
      />

      {/* Drawer */}
      <aside
        className={`fixed top-0 right-0 z-[200] h-full w-72 bg-[#111111] border-l border-white/10 flex flex-col px-8 py-10 transition-transform duration-300 ease-in-out sm:hidden ${open ? "translate-x-0" : "translate-x-full"}`}
      >
        {/* Close button */}
        <button
          className="self-end mb-10 w-8 h-8 flex items-center justify-center text-white/50 hover:text-white transition-colors"
          onClick={() => setOpen(false)}
          aria-label="Close menu"
        >
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
            <path d="M1 1l16 16M17 1L1 17" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
        </button>

        {/* Links */}
        <nav className="flex flex-col gap-2">
          {NAV_LINKS.map(({ label, id }) => (
            <a
              key={id}
              onClick={() => scrollTo(id, () => setOpen(false))}
              className="text-2xl font-semibold text-white/55 hover:text-white transition-colors duration-150 cursor-pointer py-2"
            >
              {label}
            </a>
          ))}
        </nav>
      </aside>
    </>
  );
}
