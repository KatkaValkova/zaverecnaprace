import { CheckIcon } from "lucide-react";
import React from "react";

export const HeroSection = (): JSX.Element => {
  return (
    <section className="flex flex-wrap max-w-[1440px] w-full items-center justify-center gap-6 px-12 py-[88px] mx-auto" id="hero">
      <img
        className="flex-1 min-w-[328px] grow object-cover"
        alt="Images"
        src="/images.svg"
      />

      <div className="flex flex-col min-w-[328px] items-start gap-10 flex-1 grow">
        <div className="flex flex-col min-w-[328px] items-start gap-2 self-stretch w-full">
          <div className="flex flex-col items-start gap-6 self-stretch w-full">
            <div className="flex self-stretch w-full items-center gap-2">
              <h1 className="flex-1 [font-family:'Inter',Helvetica] font-extrabold text-black-k text-[76px] tracking-[0] leading-[83.6px]">
                Prémiový design, který vás odliší
              </h1>
            </div>

            <div className="flex items-center gap-2 self-stretch w-full">
              <p className="flex-1 font-inter-body-20 font-[number:var(--inter-body-20-font-weight)] text-black-k text-[length:var(--inter-body-20-font-size)] tracking-[var(--inter-body-20-letter-spacing)] leading-[var(--inter-body-20-line-height)] [font-style:var(--inter-body-20-font-style)]">
                Když dostanete nápad a dáte mu smysl, tvar, barvy a harmonii,
                začne k vám promlouvat. Grafický design je pro mě prostředek
                vizuální komunikace. Pokud k podstatě a prostředku přidáte emoce
                a cit, tak se z toho stane umění.
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-col min-w-[328px] items-start justify-center gap-6 self-stretch w-full">
          <div className="flex items-start gap-6 self-stretch w-full">
            <div className="inline-flex justify-center items-center gap-2 flex-shrink-0">
              <div className="w-5 h-[29.46px] flex items-start justify-center">
                <div className="relative w-5 h-[29.46px]">
                  <img
                    className="absolute w-full h-[83.33%] top-0 left-0"
                    alt="Vector"
                    src="/vector.svg"
                  />
                </div>              </div>
            </div>

            <div className="flex flex-col items-start gap-4 flex-1 grow">
              <div className="flex flex-col items-start gap-2 self-stretch w-full">
                <p className="self-stretch font-[number:var(--inter-body-20-font-weight)] text-black-k text-[length:var(--inter-body-20-font-size)] tracking-[var(--inter-body-20-letter-spacing)] leading-[var(--inter-body-20-line-height)] font-inter-body-20 [font-style:var(--inter-body-20-font-style)]">
                  Vytvářím vizuální řešení, které působí elegantně, sebevědomě a
                  profesionálně. Moje návrhy, fungují a mají styl.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
