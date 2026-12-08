/**
 * Minimal monospace navigation for both desktop fixed view and mobile sticky bar.
 */
function SectionNav({ sections, activeSection }) {
  return (
    <>
      <nav
        aria-label="Section navigation"
        className="hidden lg:flex fixed top-0 left-0 z-20 gap-6 px-16 py-5 bg-black/80 backdrop-blur-sm text-sm tracking-wide"
      >
        {sections.map((section) => {
          const isActive = activeSection === section.id;
          return (
            <a
              key={section.id}
              href={`#${section.id}`}
              className={`transition-colors duration-200 ${
                isActive
                  ? 'text-white underline underline-offset-4'
                  : 'text-neutral-500 hover:text-white'
              }`}
            >
              {isActive ? `> ${section.label}` : section.label}
            </a>
          );
        })}
      </nav>

      <nav
        aria-label="Mobile section navigation"
        className="flex lg:hidden flex-wrap sticky top-0 z-20 bg-black/90 backdrop-blur-sm border-b border-neutral-800 px-4 py-3 justify-center gap-x-4 gap-y-1.5 text-xs sm:text-sm"
      >
        {sections.map((section) => {
          const isActive = activeSection === section.id;
          return (
            <a
              key={section.id}
              href={`#${section.id}`}
              className={`transition-colors duration-200 ${
                isActive ? 'text-white underline underline-offset-4' : 'text-neutral-400 hover:text-white'
              }`}
            >
              {section.label}
            </a>
          );
        })}
        <a
          href="#contact"
          className="text-neutral-400 hover:text-white transition-colors duration-200"
        >
          {`${String(sections.length + 1).padStart(2, '0')}. contact`}
        </a>
      </nav>
    </>
  );
}

export default SectionNav;
