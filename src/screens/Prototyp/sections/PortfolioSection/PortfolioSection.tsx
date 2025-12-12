import React from "react";

export const PortfolioSection = (): JSX.Element => {
  const portfolioImages = [
    { src: "/gallery-04.png", alt: "Portfolio project 1" },
  ];

  return (
    <section className="flex flex-col w-full items-center gap-16 px-12 py-20 relative max-w-[1440px] mx-auto" id="portfolio">
      <header className="min-w-[328px] max-w-[598px] items-center flex-[0_0_auto] flex flex-col gap-2 relative w-full">
        <div className="flex justify-center self-stretch w-full items-center gap-2 relative flex-[0_0_auto]">
          <p className="relative w-fit mt-[-1.00px] font-inter-sekce-16 font-[number:var(--inter-sekce-16-font-weight)] text-bezova-midle2-k text-[length:var(--inter-sekce-16-font-size)] tracking-[var(--inter-sekce-16-letter-spacing)] leading-[var(--inter-sekce-16-line-height)] whitespace-nowrap [font-style:var(--inter-sekce-16-font-style)]">
            UKÁZKA PROJEKTŮ
          </p>
        </div>

        <div className="flex-col w-full max-w-[445px] items-center gap-6 flex-[0_0_auto] flex relative">
          <div className="w-full items-center justify-center gap-2 flex-[0_0_auto] flex relative">
            <h2 className="relative flex-1 mt-[-1.00px] font-inter-h2-40 font-[number:var(--inter-h2-40-font-weight)] text-gray-01 text-[length:var(--inter-h2-40-font-size)] text-center tracking-[var(--inter-h2-40-letter-spacing)] leading-[var(--inter-h2-40-line-height)] [font-style:var(--inter-h2-40-font-style)]">
              Portfolio
            </h2>
          </div>

          <div className="w-full items-center justify-center gap-2 flex-[0_0_auto] flex relative">
            <p className="w-full mt-[-1.00px] font-[number:var(--inter-samll-14-font-weight)] text-gray-01 text-[length:var(--inter-samll-14-font-size)] text-center tracking-[var(--inter-samll-14-letter-spacing)] leading-[var(--inter-samll-14-line-height)] relative font-inter-samll-14 [font-style:var(--inter-samll-14-font-style)]">
              Ukázka projektů, ve kterých se potkává elegance, funkčnost a
              dlouholeté zkušenosti. Každý design má svůj účel, styl a jasně
              definovaný výsledek.
            </p>
          </div>
        </div>
      </header>

      <div className=" w-full mb-[60px]">
        {portfolioImages.map((image, index) => (
          <div
            key={index}
            className="relative w-full aspect-[4/3] overflow-hidden"
          >
            <img
              className="w-full h-full object-cover"
              alt={image.alt}
              src={image.src}
            />
          </div>
        ))}
      </div>
    </section>
  );
};
