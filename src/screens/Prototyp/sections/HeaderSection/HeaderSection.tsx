import React from "react";
import { smoothScrollTo } from "../../../../lib/utils";

const navigationItems = [
  {
    label: "Moje filozofie",
    anchor: '#philosophy',
  },
  {
    label: "Služby",
    anchor: '#services',
  },
  {
    label: "Workflow",
    anchor: '#workflow',
  },
  {
    label: "Ukázka projektů",
    anchor: '#portfolio',
  },
  {
    label: "Spolupráce",
    anchor: '#collaboration',
  },
  {
    label: "Kontakt",
    anchor: '#contact',
  },
];

export const HeaderSection = (): JSX.Element => {
  const [activeAnchor, setActiveAnchor] = React.useState<string | null>(null);

  React.useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (entry.target.id === 'hero') {
              setActiveAnchor(null);
              window.history.replaceState(
                null,
                "",
                window.location.pathname + window.location.search
              );
            } else {
              const hash = `#${entry.target.id}`;
              setActiveAnchor(hash);
              window.history.replaceState(null, "", hash);
            }
          }
        });
      },
      {
        rootMargin: "-50% 0px -50% 0px",
      }
    );

    navigationItems.forEach((item) => {
      const element = document.querySelector(item.anchor);
      if (element) {
        observer.observe(element);
      }
    });

    const heroElement = document.querySelector('#hero');
    if (heroElement) {
      observer.observe(heroElement);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <header className="flex w-full items-center justify-between gap-3 px-12 py-8 max-w-[1440px] mx-auto fixed bg-white-k z-50 top-0 left-0 right-0">
      <div className="flex items-center gap-16">
        <div className="relative w-[251px] h-10">
          <a href="#hero" onClick={(e) => smoothScrollTo(e, '#hero')}>
          <img
            className="absolute w-[28.51%] h-full top-0 left-0"
            alt="Kv logo"
            src="/kv-logo.svg"
          />

          <img
            className="absolute w-[61.17%] top-1.5 left-[38.83%] h-8"
            alt="Main design"
            src="/main-design.svg"
          />
</a>
        </div>
      </div>

      <nav className="flex items-center gap-[35px] bg-white-k max-w-[736px]">
        {navigationItems.map((item, index) => (
          <button key={index} className="inline-flex items-center ">
            <a
              data-text={item.label}
              className={`mt-[-1.00px] flex flex-col items-center after:content-[attr(data-text)] after:h-0 after:invisible after:overflow-hidden after:font-semibold after:pointer-events-none ${activeAnchor === item.anchor
                  ? "font-inter-menu-najet font-[number:var(--inter-menu-najet-font-weight)]"
                  : "font-inter-menu-z-klad font-[number:var(--inter-menu-z-klad-font-weight)] text-black-k"
                } hover:text-[color:var(--bezova-midle2-k)] hover:font-semibold text-[length:var(--inter-menu-z-klad-font-size)] tracking-[var(--inter-menu-z-klad-letter-spacing)] leading-[var(--inter-menu-z-klad-line-height)] whitespace-nowrap [font-style:var(--inter-menu-z-klad-font-style)]`}
              href={item.anchor}
              onClick={(e) => smoothScrollTo(e, item.anchor)}
            >
              {item.label}
            </a>
          </button>
        ))}
      </nav>
    </header>
  );
};
